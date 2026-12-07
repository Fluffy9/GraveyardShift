// The ranked DailyService for Reddit (spec section 09): same six operations as src/ot/service.js, but identity, scope, time, the
// definition and the board all come from the server. ctx is built by the server layer from the authenticated Devvit context
// ({ userId, userName, scope, postId }); nothing in a request body is ever read as an identity.
import { utcDate, fnv, OT_VERSION } from '../../src/ot/config.js';
import { compare } from '../../src/ot/score.js';
import { K, boardId } from './keys.js';
import { AppError, fail, safe } from './errors.js';
import { memberFor, sortKey, userOf } from './sortkey.js';
import { makeVerifier } from './verify.js';
import { getPublished } from './publish.js';

export const POLICY = Object.freeze({ runWallMs: 15 * 60 * 1000, graceMs: 10 * 60 * 1000, page: 25, startsPerMin: 20, submitsPerMin: 20, claimStaleMs: 30 * 1000,
  logTtlMs: 7 * 86400000, heldLogTtlMs: 30 * 86400000, heldMax: 200, userRunsMax: 50, auditMax: 500 });
const J = s => (s == null ? null : JSON.parse(s));
const rolloverMs = date => Date.parse(`${date}T00:00:00Z`) + 86400000;
const REQ_ID = /^[A-Za-z0-9_.:-]{8,80}$/;
const sleep = ms => new Promise(r => setTimeout(r, ms));

export function createService(env) {
  const { store, scope, now } = env, verifier = env.verifier || makeVerifier(), simVersion = env.simVersion || `ot${OT_VERSION}`;
  const wrap = fn => async (...a) => { try { return await fn(...a); } catch (e) { throw safe(e); } };
  const needUser = ctx => { if (!ctx || !ctx.userId) fail('AUTH_REQUIRED', 'Sign in to Reddit to play ranked'); if (ctx.scope !== scope) fail('AUTH_REQUIRED', 'Wrong community'); };
  const rate = async (ctx, what, limit) => {
    const key = K.rate(scope, ctx.userId, what, Math.floor(now() / 60000));
    const n = Number(await store.update(key, cur => String((Number(cur) || 0) + 1)));
    if (n > limit) fail('RATE_LIMITED', 'Too many requests, try again in a moment');
  };
  const bindingFor = async ctx => {
    if (ctx.postId) { const b = J(await store.get(K.post(scope, ctx.postId))); if (!b) fail('BOARD_CLOSED', 'This post is not a challenge post'); return b; }
    const p = await getPublished(env); if (!p || p.state !== 'published') fail('BOARD_CLOSED', 'Today\'s challenge is not published yet');
    return J(await store.get(K.post(scope, p.postId)));
  };
  const definitionOf = async b => { const d = J(await store.get(K.daily(scope, b.date, b.version))); if (!d || d.hash !== b.hash) fail('TEMPORARY_FAILURE', 'Definition unavailable'); return d; };

  const getDaily = wrap(async ctx => {
    if (!ctx || ctx.scope !== scope) fail('AUTH_REQUIRED', 'Wrong community');
    const b = await bindingFor(ctx), definition = await definitionOf(b), t = now(), open = b.date === utcDate(t);
    const pub = await getPublished(env);
    let postStats = null;                                                            // cosmetic only (kill effects scale with real votes and comments); never blocks the daily
    try { if (env.platform.postStats && ctx.postId) postStats = await env.platform.postStats(ctx.postId); } catch (e) { /* skip */ }
    return { postStats, definition, date: b.date, version: definition.version, hash: definition.hash, seed: definition.seed, boardId: boardId(definition), open, practiceOnly: !open || !ctx.userId,
      practiceReason: !ctx.userId ? 'identity' : !open ? 'closed' : null, serverTime: t, currentPostId: pub?.postId || null, verification: verifier.mode, integrity: verifier.mode === 'replay' ? 'verified' : 'plausibility-checked' };
  });

  const startRun = wrap(async (ctx, req) => {
    needUser(ctx);
    if (!req || typeof req.requestId !== 'string' || !REQ_ID.test(req.requestId)) fail('INVALID_INPUT', 'Bad request id');
    if (typeof req.definitionId !== 'string' || typeof req.hash !== 'string' || !Number.isInteger(req.version)) fail('INVALID_INPUT', 'Bad definition reference');
    await rate(ctx, 'start', POLICY.startsPerMin);
    const b = await bindingFor(ctx), def = await definitionOf(b);
    if (req.definitionId !== def.id || req.version !== def.version || req.hash !== def.hash) fail('VERSION_MISMATCH', 'This challenge was updated, reload to play');
    const t = now();
    if (b.date !== utcDate(t)) fail('BOARD_CLOSED', 'This board is closed; play practice or open today\'s post');
    const runId = 'r' + fnv(`${scope}|${ctx.userId}|${req.requestId}`).toString(16).padStart(8, '0') + fnv(`${req.requestId}|${scope}`).toString(16).padStart(8, '0');
    const run = { runId, userId: ctx.userId, userName: ctx.userName || null, scope, boardId: boardId(def), definition: def, seed: def.seed, defHash: def.hash, simVersion, startedAt: t, expiresAt: Math.min(t + POLICY.runWallMs, rolloverMs(b.date) + POLICY.graceMs), status: 'started' };
    const fresh = await store.set(K.run(scope, runId), JSON.stringify(run), { nx: true });
    const stored = fresh ? run : J(await store.get(K.run(scope, runId)));
    return { runId, definition: stored.definition, startedAt: stored.startedAt, expiresAt: stored.expiresAt, boardId: stored.boardId };
  });

  const loadRun = async (ctx, runId) => {
    if (typeof runId !== 'string' || runId.length > 64) fail('INVALID_INPUT', 'Unknown run');
    const run = J(await store.get(K.run(scope, runId)));
    if (!run || run.userId !== ctx.userId) fail('INVALID_INPUT', 'Unknown run');            // other people's runs look the same as missing ones
    return run;
  };
  const claim = (run, token) => store.update(K.run(scope, run.runId), cur => {
    const r = J(cur); if (!r) return undefined;
    if (r.status === 'started' || (r.status === 'submitting' && now() - r.claimedAt > POLICY.claimStaleMs)) return JSON.stringify({ ...r, status: 'submitting', claimedAt: now(), token });
    return undefined;
  }).then(s => J(s));
  const placeOnBoard = async (def, userId, userName, row) => {
    const bkey = K.best(scope, boardId(def), userId); let improved = false, prior = null;
    await store.update(bkey, cur => {
      prior = J(cur); improved = !prior || compare(row.result, prior.result) < 0;
      return improved ? JSON.stringify({ ...row, userId, userName }) : undefined;     // a worse or equal retry never replaces the best
    });
    const best = J(await store.get(bkey)), index = K.board(scope, boardId(def));
    if (improved && prior) await store.lexRem(index, memberFor(prior.result, userId));
    await store.lexAdd(index, memberFor(best.result, userId));                          // idempotent; reconcileBoard repairs a crash between the steps
    return { best, improved };
  };
  // Community tally (best effort, never blocks a score): runs finished and ghosts banished on this board today.
  const tally = (bid, events) => {
    const kills = Math.min(5000, Array.isArray(events) ? events.reduce((n, e) => n + (Array.isArray(e) && e[0] === 'k' ? 1 : 0), 0) : 0);
    return store.update(K.town(scope, bid), cur => { const t = J(cur) || { runs: 0, kills: 0 }; return JSON.stringify({ runs: t.runs + 1, kills: t.kills + kills }); }).catch(() => {});
  };
  // Overtime flair (best effort): the app sets "Overtime: N shifts cleared" the first time a player clears each day's board. Needs the app to hold flair rights.
  const flair = async (bid, userId, name) => {
    if (!env.platform.setFlair || !name) return;
    try {
      if (!(await store.set(K.clearedDay(scope, bid, userId), '1', { nx: true, ttlMs: 400 * 86400000 }))) return;
      const n = Number(await store.update(K.cleared(scope, userId), cur => String((Number(cur) || 0) + 1)));
      await env.platform.setFlair({ username: name, text: `Overtime: ${n} ${n === 1 ? 'shift' : 'shifts'} cleared` });
    } catch (e) { /* flair is decoration: never fail a score over it */ }
  };
  // Avatar URLs for the board (best effort, cached a day): a missing one just leaves the row without a picture.
  const avatars = async names => {
    if (!env.platform.avatarUrl) return {};
    const out = {};
    await Promise.all([...new Set(names)].map(async n => {
      try {
        const k = K.avatar(scope, n), hit = await store.get(k);
        if (hit != null) { if (hit) out[n] = hit; return; }
        const url = (await env.platform.avatarUrl(n)) || '';
        await store.set(k, url, { ttlMs: url ? 86400000 : 3600000 });
        if (url) out[n] = url;
      } catch (e) { /* skip */ }
    }));
    return out;
  };
  const rankOf = async (index, result) => 1 + (await store.lexCountBelow(index, sortKey(result)));

  const pushList = (key, id, max) => store.update(key, cur => { const a = J(cur) || []; if (a.includes(id)) return undefined; a.push(id); return JSON.stringify(a.slice(-max)); });
  const dropList = (key, id) => store.update(key, cur => { const a = J(cur); return a && a.includes(id) ? JSON.stringify(a.filter(x => x !== id)) : undefined; });
  const patchRun = (runId, fn) => store.update(K.run(scope, runId), cur => { const r = J(cur); return r ? JSON.stringify(fn(r)) : undefined; }).then(J);

  const submitRun = wrap(async (ctx, req) => {
    needUser(ctx);
    if (!req || typeof req !== 'object') fail('INVALID_INPUT', 'Bad request');
    await rate(ctx, 'submit', POLICY.submitsPerMin);
    let run = await loadRun(ctx, req.runId);
    if (run.response) return run.response;                                          // single use: a second submission returns the first answer and scores nothing new
    if (run.status === 'rejected') throw new AppError('INVALID_INPUT', run.rejection || 'Run was rejected');
    if (now() > run.expiresAt) { await patchRun(run.runId, r => (r.status === 'started' ? { ...r, status: 'expired' } : r)); fail('RUN_EXPIRED', 'This run expired before it was submitted'); }
    const token = `${now()}:${Math.random().toString(36).slice(2)}`, got = await claim(run, token);
    if (!got || got.token !== token) {                                              // a duplicate is in flight: wait for its answer, never double count
      for (let i = 0; i < 60; i++) { await sleep(10); const r = J(await store.get(K.run(scope, run.runId))); if (r?.response) return r.response; if (r?.status === 'rejected') fail('INVALID_INPUT', r.rejection || 'Run was rejected'); }
      fail('TEMPORARY_FAILURE', 'Submission in progress, retry');
    }
    run = got;
    try {
      let v;
      try { v = await verifier.verify(run.definition, { log: req.inputLog, events: req.events, end: req.end }); }          // NOTE: no client score is read anywhere
      catch (e) {
        if (e instanceof AppError && e.code === 'INVALID_INPUT') await patchRun(run.runId, r => ({ ...r, status: 'rejected', rejection: e.message }));
        throw e;
      }
      const held = v.status === 'quarantined';
      // retained for future deterministic validation: inputs, events, seed, definition hash and simulation version, bounded by TTL (longer when held for review)
      await store.set(K.log(scope, run.runId), JSON.stringify({ log: req.inputLog, events: req.events, end: req.end, seed: run.seed, defHash: run.defHash, simVersion: run.simVersion }), { ttlMs: held ? POLICY.heldLogTtlMs : POLICY.logTtlMs });
      const row = { runId: run.runId, result: v.result, verification: v.status, at: now() };
      await pushList(K.urun(scope, run.boardId, ctx.userId), run.runId, POLICY.userRunsMax);
      const index = K.board(scope, run.boardId);
      let response;
      if (held) {
        await pushList(K.held(scope), run.runId, POLICY.heldMax);
        response = { runId: run.runId, status: 'quarantined', verified: false, held: true, done: v.result.done, ticks: v.result.ticks, tuple: v.result.tuple, newBest: false, rank: null, boardId: run.boardId };
      } else {
        const { best, improved } = await placeOnBoard(run.definition, ctx.userId, ctx.userName || run.userName, row);
        await tally(run.boardId, req.events);
        if (v.result.done) await flair(run.boardId, ctx.userId, ctx.userName || run.userName);
        response = { runId: run.runId, status: v.status, verified: v.status === 'verified', corrected: v.corrected, done: v.result.done, ticks: v.result.ticks, tuple: v.result.tuple,
          newBest: improved, personalBest: { result: best.result, verification: best.verification }, rank: await rankOf(index, best.result), of: await store.lexCount(index), boardId: run.boardId };
      }
      await patchRun(run.runId, r => ({ ...r, status: v.status, flags: v.flags, response, result: v.result, userName: ctx.userName || r.userName }));
      return response;
    } catch (e) {
      if (!(e instanceof AppError) || e.retryable) await store.update(K.run(scope, run.runId), cur => { const r = J(cur); return r && r.status === 'submitting' && r.token === token ? JSON.stringify({ ...r, status: 'started' }) : undefined; }).catch(() => {});
      throw e;
    }
  });

  const getLeaderboard = wrap(async (ctx, req) => {
    if (!ctx || ctx.scope !== scope) fail('AUTH_REQUIRED', 'Wrong community');
    if (!req || typeof req.boardId !== 'string' || req.boardId.length > 120) fail('INVALID_INPUT', 'Bad board');
    const limit = Math.max(1, Math.min(POLICY.page, Number.isInteger(req.limit) ? req.limit : POLICY.page));
    if (req.cursor != null && (typeof req.cursor !== 'string' || req.cursor.length > 400)) fail('INVALID_INPUT', 'Bad cursor');
    const index = K.board(scope, req.boardId), members = await store.lexPage(index, req.cursor ?? null, limit + 1), more = members.length > limit, page = members.slice(0, limit);
    const rows = []; let lastKey = null, lastRank = 0;
    for (const m of page) {
      const best = J(await store.get(K.best(scope, req.boardId, userOf(m)))); if (!best) continue;
      const k = sortKey(best.result); if (k !== lastKey) { lastRank = await rankOf(index, best.result); lastKey = k; }   // equal tuples share a rank
      rows.push({ rank: lastRank, userName: best.userName || 'anonymous', result: best.result, verification: best.verification });
    }
    const av = await avatars(rows.map(r => r.userName).filter(n => n !== 'anonymous'));
    for (const r of rows) if (av[r.userName]) r.avatar = av[r.userName];
    const mine = ctx.userId ? J(await store.get(K.best(scope, req.boardId, ctx.userId))) : null, town = J(await store.get(K.town(scope, req.boardId)).catch(() => null));
    return { community: town ? { runs: town.runs, kills: town.kills } : null, rows, next: more ? page[page.length - 1] : null, total: await store.lexCount(index), allVerified: rows.every(r => r.verification === 'verified'),
      viewerBest: mine ? { result: mine.result, verification: mine.verification, rank: await rankOf(index, mine.result) } : null };
  });
  // The app comments on the daily post with the player's result. The text is built here from the stored run, never from the client; once per player per board.
  const share = wrap(async (ctx, req) => {
    needUser(ctx);
    if (!env.platform.postShare) fail('INVALID_INPUT', 'Sharing is not available');
    await rate(ctx, 'share', 5);
    const run = await loadRun(ctx, req && req.runId), r = run.response;
    if (!r || r.held || r.status === 'quarantined') fail('INVALID_INPUT', 'Nothing to share yet');
    const postId = ctx.postId || (await getPublished(env))?.postId; if (!postId) fail('BOARD_CLOSED', 'No post to comment on');
    const key = K.shared(scope, run.boardId, ctx.userId);
    if (!(await store.set(key, String(now()), { nx: true, ttlMs: 3 * 86400000 }))) return { posted: false, already: true };
    const name = ctx.userName || 'a player', done = !!r.done, of = r.of || null;
    const text = `u/${name} ${done ? 'completed the shift' : 'fell short'} on today's challenge${r.rank ? ` and ranks #${r.rank}${of ? ` of ${of}` : ''}` : ''}. Can you beat it?`;
    try { await env.platform.postShare({ postId, text }); return { posted: true }; }
    catch (e) { await store.del(key).catch(() => {}); fail('TEMPORARY_FAILURE', 'Could not post right now', true); }
  });
  const getPersonalBest = wrap(async (ctx, boardIdStr) => {
    needUser(ctx);
    const b = J(await store.get(K.best(scope, String(boardIdStr).slice(0, 120), ctx.userId)));
    return b ? { result: b.result, verification: b.verification } : null;
  });
  const getRunStatus = wrap(async (ctx, runId) => {
    needUser(ctx);
    const r = await loadRun(ctx, runId);
    const status = r.status === 'submitting' ? 'pending' : r.status === 'invalidated' ? 'invalidated' : r.status === 'started' && now() > r.expiresAt ? 'expired' : r.status;
    return { status, expiresAt: r.expiresAt };
  });

  // Rebuild one board's index from the authoritative best records (spec: reconcile before exposing results after a partial write).
  const reconcileBoard = wrap(async bid => {
    const index = K.board(scope, bid), keys = await store.scan(K.prefix('best', scope) + encodeURIComponent(bid) + ':'), want = new Set();
    for (const k of keys) { const b = J(await store.get(k)); if (b) want.add(memberFor(b.result, b.userId)); }
    let after = null, have = [];
    for (;;) { const page = await store.lexPage(index, after, 200); if (!page.length) break; have = have.concat(page); after = page[page.length - 1]; }
    for (const m of have) if (!want.has(m)) await store.lexRem(index, m);
    for (const m of want) await store.lexAdd(index, m);
    return { members: want.size, removed: have.filter(m => !want.has(m)).length };
  });

  // ---- moderation (MVP scope): quarantine review, invalidate fraudulent results, restore valid rankings. Every action is audited.
  const needAdmin = async ctx => { if (!ctx || !ctx.userId || ctx.scope !== scope || !env.isAdmin || !(await env.isAdmin(ctx))) fail('AUTH_REQUIRED', 'Moderators only'); };
  const audit = (ctx, action, runId, note) => pushList(K.audit(scope), JSON.stringify({ at: now(), by: ctx.userId, action, runId, note: String(note || '').slice(0, 200) }), POLICY.auditMax);
  const adminRun = async runId => { const r = typeof runId === 'string' && runId.length <= 64 ? J(await store.get(K.run(scope, runId))) : null; if (!r) fail('INVALID_INPUT', 'Unknown run'); return r; };
  const VALID = new Set(['plausible', 'verified']);
  // Rebuild one player's best on one board from their runs that are still valid, then fix the index (used after invalidate / restore).
  const recompute = async (bid, userId) => {
    const ids = J(await store.get(K.urun(scope, bid, userId))) || [], runs = [];
    for (const id of ids) { const r = J(await store.get(K.run(scope, id))); if (r && VALID.has(r.status) && r.result) runs.push(r); }
    runs.sort((a, b) => compare(a.result, b.result) || (a.runId < b.runId ? -1 : 1));
    const target = runs[0], bkey = K.best(scope, bid, userId), index = K.board(scope, bid), old = J(await store.get(bkey));
    if (old) await store.lexRem(index, memberFor(old.result, userId));
    if (!target) { await store.del(bkey); return null; }
    const row = { runId: target.runId, result: target.result, verification: target.status, at: target.startedAt, userId, userName: target.userName };
    await store.set(bkey, JSON.stringify(row)); await store.lexAdd(index, memberFor(row.result, userId));
    return row;
  };
  const admin = {
    list: wrap(async ctx => {
      await needAdmin(ctx);
      const ids = J(await store.get(K.held(scope))) || [], out = [];
      for (const id of ids) { const r = J(await store.get(K.run(scope, id))); if (r && r.status === 'quarantined') out.push({ runId: id, userName: r.userName, boardId: r.boardId, result: r.result, flags: r.flags, at: r.startedAt }); }
      return out;
    }),
    release: wrap(async (ctx, req) => {                                                  // a reviewed quarantined run joins the board
      await needAdmin(ctx); const run = await adminRun(req?.runId);
      if (run.status !== 'quarantined') fail('INVALID_INPUT', 'Run is not held for review');
      await patchRun(run.runId, r => ({ ...r, status: 'plausible', reviewedBy: ctx.userId }));
      await placeOnBoard(run.definition, run.userId, run.userName, { runId: run.runId, result: run.result, verification: 'plausible', at: now() });
      await dropList(K.held(scope), run.runId); await audit(ctx, 'release', run.runId, req?.note);
      return { runId: run.runId, status: 'plausible' };
    }),
    invalidate: wrap(async (ctx, req) => {                                               // fraudulent result: off the board, the player's next best valid run takes over
      await needAdmin(ctx); const run = await adminRun(req?.runId);
      if (run.status === 'invalidated') return { runId: run.runId, status: 'invalidated' };
      await patchRun(run.runId, r => ({ ...r, status: 'invalidated', invalidatedFrom: r.status, invalidatedBy: ctx.userId, reason: String(req?.reason || '').slice(0, 200) }));
      await recompute(run.boardId, run.userId); await dropList(K.held(scope), run.runId);
      const keep = await store.get(K.log(scope, run.runId)); if (keep) await store.set(K.log(scope, run.runId), keep, { ttlMs: POLICY.heldLogTtlMs });   // evidence stays longer
      await audit(ctx, 'invalidate', run.runId, req?.reason);
      return { runId: run.runId, status: 'invalidated' };
    }),
    restore: wrap(async (ctx, req) => {                                                  // undo an invalidation (it was a mistake)
      await needAdmin(ctx); const run = await adminRun(req?.runId);
      if (run.status !== 'invalidated') fail('INVALID_INPUT', 'Run is not invalidated');
      const back = run.invalidatedFrom === 'verified' ? 'verified' : 'plausible';
      await patchRun(run.runId, r => ({ ...r, status: back, restoredBy: ctx.userId }));
      await recompute(run.boardId, run.userId); await audit(ctx, 'restore', run.runId, req?.note);
      return { runId: run.runId, status: back };
    }),
    audit: wrap(async ctx => { await needAdmin(ctx); return (J(await store.get(K.audit(scope))) || []).map(x => J(x)); }),
  };

  return { getDaily, startRun, submitRun, share, getLeaderboard, getPersonalBest, getRunStatus, reconcileBoard, admin, verification: verifier.mode };
}
