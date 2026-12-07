// RD-02..RD-11, RD-14 and the leaderboard-integrity rules (server-side scoring from events, quarantine, admin, retention) against the platform-independent Reddit core (reddit/core) with an in-memory store, a fake platform and
// fault injection. These are MOCK-backed: they prove the application logic, not that Devvit's storage, scheduler or post API behave the
// same way. RD-01, RD-12, RD-13 and RD-15 need a real Devvit test post and Reddit clients and are not covered here.
const { test, expect } = require('@playwright/test');
const root = '../reddit/core/';
const load = async () => ({
  store: await import(root + 'memory-store.js'), pub: await import(root + 'publish.js'), svc: await import(root + 'service.js'),
  ver: await import(root + 'verify.js'), clean: await import(root + 'cleanup.js'), cfg: await import('../src/ot/config.js'), err: await import(root + 'errors.js'), sk: await import(root + 'sortkey.js'),
});
const T0 = Date.parse('2026-12-07T10:00:00Z');

async function world(opts = {}) {
  const m = await load(), clock = { t: opts.t ?? T0 }, now = () => clock.t, store = m.store.memoryStore({ now });
  const posts = [];
  const platform = {
    createPost: async ({ marker }) => { await new Promise(r => setTimeout(r, 5)); const id = `t3_${posts.length + 1}`; posts.push({ id, marker }); return id; },
    findPostByMarker: async marker => { await new Promise(r => setTimeout(r, 2)); if (platform.lookupFails) throw new Error('lookup down'); return posts.find(p => p.marker === marker)?.id ?? null; },
  };
  const env = { store, scope: opts.scope || 'r/graveyardshift', now, platform, verifier: opts.verifier, simVersion: opts.simVersion, isAdmin: async ctx => (opts.admins || []).includes(ctx.userId) };
  const svc = m.svc.createService(env);
  return { m, clock, store, posts, platform, env, svc, ctx: (userId, extra = {}) => ({ userId, userName: userId, scope: env.scope, ...extra }) };
}

// A self-consistent run for a definition: kills as early as the spawn bound allows, optional death at a run tick. The payload has no score.
async function runFor(def, { kills = 0, dieAt = null, dashes = 1, extra = [], combo = 1 } = {}) {
  const ev = await import(root + 'events.js'), L = ev.layout(def), events = [];
  for (let i = 0, off = 0; i < kills; i++) { while (ev.spawnBound(def, 0, off) < i + 1) off += 30; events.push(['k', off, combo]); }
  events.push(...extra);
  let end;
  if (dieAt == null) end = { done: true, tick: L.total, reason: 'complete' };
  else { events.push(['h', dieAt - 120], ['h', dieAt - 60], ['h', dieAt]); end = { done: false, tick: dieAt, reason: 'death' }; }
  events.sort((a, b) => a[1] - b[1]);
  const inputLog = [[0, 'm', 1, 0]]; for (let i = 0; i < dashes; i++) inputLog.push([200 + i * 40, 'd', 1, 0]);
  inputLog.sort((a, b) => a[0] - b[0]);
  return { inputLog, events, end };
}
const ref = (d, requestId = 'req-aaaaaaaa') => ({ definitionId: d.definition.id, version: d.version, hash: d.hash, requestId });
async function publish(w) { const out = await w.m.pub.ensureToday(w.env); return out.postId; }
// start + submit in one go
async function play(w, post, d, user, n, spec, extra = {}) {
  const c = w.ctx(user, { postId: post }), r = await w.svc.startRun(c, ref(d, `${user}-run-${n}-aaaa`));
  return { run: r, res: await w.svc.submitRun(c, { runId: r.runId, ...(await runFor(d.definition, spec)), ...extra }), c };
}
const lexKey = r => JSON.stringify([r.done, r.ticks, r.tuple]);

test('RD-02 the current post opens its own immutable definition; a historical post is practice-only with a closed label', async () => {
  const w = await world(), post1 = await publish(w);
  const d1 = await w.svc.getDaily(w.ctx('u1', { postId: post1 }));
  expect(d1.open).toBe(true);
  expect(d1.definition.date).toBe('2026-12-07');
  expect(d1.integrity).toBe('plausibility-checked');                    // never advertised as verified
  w.clock.t += 86400000;
  const post2 = await publish(w);
  expect(post2).not.toBe(post1);
  const old = await w.svc.getDaily(w.ctx('u1', { postId: post1 })), cur = await w.svc.getDaily(w.ctx('u1', { postId: post2 }));
  expect(old.definition.hash).toBe(d1.definition.hash);
  expect(old).toMatchObject({ open: false, practiceOnly: true, practiceReason: 'closed', currentPostId: post2 });
  expect(cur.definition.id).not.toBe(old.definition.id);
  expect(await w.svc.getDaily({ userId: null, scope: w.env.scope, postId: post2 })).toMatchObject({ practiceOnly: true, practiceReason: 'identity' });
});

test('RD-03 identity and scope come from the server context; spoofed identity and cross-scope access are rejected', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('alice', { postId: post }));
  await expect(w.svc.startRun({ userId: null, scope: w.env.scope, postId: post }, ref(d))).rejects.toMatchObject({ code: 'AUTH_REQUIRED' });
  const run = await w.svc.startRun(w.ctx('alice', { postId: post }), ref(d)), spec = await runFor(d.definition, { kills: 3 });
  const res = await w.svc.submitRun(w.ctx('alice', { postId: post }), { runId: run.runId, userId: 'bob', userName: 'bob', ...spec });
  expect(res.rank).toBe(1);
  expect(await w.svc.getPersonalBest(w.ctx('bob', { postId: post }), d.boardId)).toBeNull();
  await expect(w.svc.getRunStatus(w.ctx('bob'), run.runId)).rejects.toMatchObject({ code: 'INVALID_INPUT' });
  await expect(w.svc.submitRun(w.ctx('bob', { postId: post }), { runId: run.runId, ...spec })).rejects.toMatchObject({ code: 'INVALID_INPUT' });
  const other = (await world({ scope: 'r/elsewhere' })).svc;
  await expect(other.getRunStatus({ userId: 'alice', scope: 'r/elsewhere' }, run.runId)).rejects.toMatchObject({ code: 'INVALID_INPUT' });
  await expect(w.svc.getDaily({ userId: 'alice', scope: 'r/elsewhere', postId: post })).rejects.toMatchObject({ code: 'AUTH_REQUIRED' });
  await expect(w.svc.admin.list(w.ctx('alice'))).rejects.toMatchObject({ code: 'AUTH_REQUIRED' });   // not a moderator
});

test('RD-04 two users get identical definition, seed and version; personal bests are independent', async () => {
  const w = await world(), post = await publish(w);
  const a = await w.svc.getDaily(w.ctx('a', { postId: post })), b = await w.svc.getDaily(w.ctx('b', { postId: post }));
  expect([a.definition.seed, a.version, a.hash]).toEqual([b.definition.seed, b.version, b.hash]);
  const pa = await play(w, post, a, 'a', 1, { kills: 9 }), pb = await play(w, post, a, 'b', 1, { kills: 2 });
  expect(pa.run.runId).not.toBe(pb.run.runId);
  expect((await w.svc.getPersonalBest(w.ctx('a'), a.boardId)).result.tuple[2]).toBe(9);
  expect((await w.svc.getPersonalBest(w.ctx('b'), a.boardId)).result.tuple[2]).toBe(2);
});

test('RD-05 concurrent and repeated scheduler deliveries create one canonical daily post', async () => {
  const w = await world();
  const results = await Promise.all(Array.from({ length: 8 }, () => w.m.pub.ensureToday(w.env)));
  expect(w.posts).toHaveLength(1);
  expect(results.filter(r => r.created)).toHaveLength(1);
  expect(await w.m.pub.ensureToday(w.env)).toMatchObject({ state: 'published', postId: w.posts[0].id, created: false });
  expect(w.posts).toHaveLength(1);
  w.clock.t += 5 * 86400000; await w.m.pub.ensureToday(w.env);
  expect(w.posts).toHaveLength(2);                                       // a missed stretch publishes today only, no backdated flood
});

test('RD-06 a failure after post creation but before binding reconciles without a duplicate; an uncertain outcome flags recovery', async () => {
  const w = await world();
  w.store.faults.failNext = 1; w.store.faults.failMatch = (op, key) => op === 'set' && key.startsWith('post:');
  await expect(w.m.pub.ensureToday(w.env)).rejects.toBeTruthy();
  expect(w.posts).toHaveLength(1);
  w.clock.t += w.m.pub.LEASE_MS + 1;
  expect(await w.m.pub.ensureToday(w.env)).toMatchObject({ state: 'published', postId: w.posts[0].id, created: false });
  expect(w.posts).toHaveLength(1);
  const u = await world();
  u.platform.createPost = async () => { throw new Error('timeout after send'); };
  await expect(w.m.pub.ensureToday(u.env)).rejects.toBeTruthy();
  u.clock.t += w.m.pub.LEASE_MS + 1; u.platform.lookupFails = true;
  await expect(w.m.pub.ensureToday(u.env)).rejects.toMatchObject({ code: 'NEEDS_RECOVERY' });
  expect(u.posts).toHaveLength(0);
  await expect(w.m.pub.ensureToday(u.env)).rejects.toMatchObject({ code: 'NEEDS_RECOVERY' });
});

test('RD-07 rollover closes new starts on the old post; an in-progress run submits to its original board within grace; expired runs are rejected', async () => {
  const w = await world({ t: Date.parse('2026-12-07T23:55:00Z') }), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post }));
  const run = await w.svc.startRun(w.ctx('u', { postId: post }), ref(d));
  w.clock.t = Date.parse('2026-12-08T00:03:00Z');
  await expect(w.svc.startRun(w.ctx('late', { postId: post }), ref(d, 'req-late-0001'))).rejects.toMatchObject({ code: 'BOARD_CLOSED' });
  const res = await w.svc.submitRun(w.ctx('u', { postId: post }), { runId: run.runId, ...(await runFor(d.definition, { kills: 1 })) });
  expect(res.boardId).toBe(d.boardId);
  const slow = await world(), p2 = await publish(slow), d2 = await slow.svc.getDaily(slow.ctx('u', { postId: p2 }));
  const r2 = await slow.svc.startRun(slow.ctx('u', { postId: p2 }), ref(d2));
  slow.clock.t += 16 * 60 * 1000;
  await expect(slow.svc.submitRun(slow.ctx('u', { postId: p2 }), { runId: r2.runId, ...(await runFor(d2.definition)) })).rejects.toMatchObject({ code: 'RUN_EXPIRED' });
  expect((await slow.svc.getRunStatus(slow.ctx('u'), r2.runId)).status).toBe('expired');
  const near = await world({ t: Date.parse('2026-12-07T23:58:00Z') }), p3 = await publish(near), d3 = await near.svc.getDaily(near.ctx('u', { postId: p3 }));
  expect((await near.svc.startRun(near.ctx('u', { postId: p3 }), ref(d3))).expiresAt).toBe(Date.parse('2026-12-08T00:10:00Z'));
});

test('RD-08 duplicate start and submit requests return the same run and result; a lost response retry does not double count', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post })), c = w.ctx('u', { postId: post });
  const starts = await Promise.all([1, 2, 3, 4].map(() => w.svc.startRun(c, ref(d, 'same-request-1'))));
  expect(new Set(starts.map(s => s.runId)).size).toBe(1);
  const b = { runId: starts[0].runId, ...(await runFor(d.definition, { kills: 4 })) };
  const subs = await Promise.all([1, 2, 3].map(() => w.svc.submitRun(c, b)));
  expect(subs.every(s => JSON.stringify(s) === JSON.stringify(subs[0]))).toBe(true);
  expect(await w.svc.submitRun(c, b)).toEqual(subs[0]);
  // single use: a different payload for the same run does not rescore it
  expect(await w.svc.submitRun(c, { runId: b.runId, ...(await runFor(d.definition, { kills: 9 })) })).toEqual(subs[0]);
  expect((await w.svc.getLeaderboard(c, { boardId: d.boardId })).total).toBe(1);
});

test('RD-09 concurrent better and worse submissions keep the right best and board order; pagination is stable across equal tuples', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u0', { postId: post }));
  const jobs = [];
  for (let i = 0; i < 30; i++) jobs.push(play(w, post, d, `user${String(i).padStart(2, '0')}`, 1, { kills: 3 + (i % 4) }));
  for (let i = 0; i < 6; i++) { jobs.push(play(w, post, d, 'worse', i, { kills: 1, dieAt: 400 + i })); jobs.push(play(w, post, d, 'better', i, { kills: 12 - (i % 3) })); }
  await Promise.all(jobs);
  const best = await w.svc.getPersonalBest(w.ctx('better'), d.boardId), worse = await w.svc.getPersonalBest(w.ctx('worse'), d.boardId);
  expect(best.result.tuple[2]).toBe(12);
  expect(worse.result.ticks).toBe(405);                                  // the later death of the six attempts
  const rows = []; let cursor = null, pages = 0;
  do { const p = await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId, cursor, limit: 7 }); rows.push(...p.rows); cursor = p.next; pages++; } while (cursor && pages < 20);
  expect(rows).toHaveLength(32);
  expect(new Set(rows.map(r => r.userName)).size).toBe(32);
  for (let i = 1; i < rows.length; i++) expect(rows[i].rank).toBeGreaterThanOrEqual(rows[i - 1].rank);
  expect(rows[0].userName).toBe('better');
  expect(rows[rows.length - 1].userName).toBe('worse');                  // a failed run ranks below every completed one
  const tied = rows.filter(r => lexKey(r.result) === lexKey(rows[5].result));
  expect(tied.length).toBeGreaterThan(1);
  expect(new Set(tied.map(r => r.rank)).size).toBe(1);
  expect((await w.svc.reconcileBoard(d.boardId)).removed).toBe(0);
});

test('RD-10 the server computes the score from events: the payload carries no score, and impossible runs are rejected', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post })), c = w.ctx('u', { postId: post }), def = d.definition;
  await expect(w.svc.startRun(c, { ...ref(d), hash: 'deadbeef' })).rejects.toMatchObject({ code: 'VERSION_MISMATCH' });
  await expect(w.svc.startRun(c, { ...ref(d), version: 99 })).rejects.toMatchObject({ code: 'VERSION_MISMATCH' });
  // a smuggled-in score is ignored: 3 kills at combo 1 is 300 points whatever the client says
  const honest = await runFor(def, { kills: 3 });
  const r0 = await w.svc.startRun(c, ref(d, 'honest-run-aaaa'));
  const out = await w.svc.submitRun(c, { runId: r0.runId, ...honest, claimed: { done: true, ticks: 10800, tuple: [999999, 99, 99] }, tuple: [999999], score: 999999 });
  expect(out).toMatchObject({ status: 'plausible', verified: false, done: true, tuple: [300, 1, 3] });
  const good = await runFor(def, { kills: 3 });
  const L = (await import(root + 'events.js')).layout(def);
  const bads = {
    'kills out of order':      { ...good, events: [['k', 400, 1], ['k', 300, 1]] },
    'more kills than spawned': { ...good, events: Array.from({ length: 40 }, (_, i) => ['k', 100 + i, 1]) },
    'combo jumps':             { ...good, events: [['k', 100, 1], ['k', 130, 5]] },
    'combo after a hit':       { ...good, events: [['k', 100, 1], ['h', 110], ['k', 130, 2]] },
    'kill during a break':     { ...good, events: [['k', L.R + 10, 1]] },
    'hits too close':          { ...good, events: [['h', 100], ['h', 110]] },
    'completed with 0 hearts': { ...good, events: [['h', 100], ['h', 200], ['h', 300]] },
    'death without hits':      { ...good, end: { done: false, tick: 500, reason: 'death' } },
    'done before the end':     { ...good, end: { done: true, tick: 5000, reason: 'complete' } },
    'souls on a chain run':    { ...good, events: [['b', 100, 3]] },
    'ward event on chain':     { ...good, events: [['w', 100, 5]] },
    'item on a chain run':     { ...good, inputLog: [[100, 'i', 'spellbook', 0]] },
    'dashes too fast':         { ...good, inputLog: [[100, 'd', 1, 0], [102, 'd', 1, 0]] },
    'movement out of range':   { ...good, inputLog: [[0, 'm', 9, 9]] },
    'oversize log':            { ...good, inputLog: new Array(20001).fill([0, 'm', 0, 0]) },
    'input after the end':     { ...good, end: { done: false, tick: 100, reason: 'death' }, events: [['h', 40], ['h', 100], ['h', 160]] },
    'no events array':         { ...good, events: 'x' },
    'unknown event':           { ...good, events: [['z', 5]] },
  };
  let i = 0;
  for (const [name, b] of Object.entries(bads)) {
    const r = await w.svc.startRun(c, ref(d, `tamper-${i++}-aaaaaaaa`));
    const err = await w.svc.submitRun(c, { runId: r.runId, ...b }).catch(e => e);
    expect(err, name).toMatchObject({ code: 'INVALID_INPUT', retryable: false });
    expect((await w.svc.getRunStatus(c, r.runId)).status, name).toBe('rejected');
    await expect(w.svc.submitRun(c, { runId: r.runId, ...good })).rejects.toMatchObject({ code: 'INVALID_INPUT' });   // a rejected run stays rejected
    w.clock.t += 61000;                                                  // stay under the per-minute rate limit
  }
  expect((await w.svc.getPersonalBest(c, d.boardId)).result.tuple).toEqual([300, 1, 3]);        // none of the rejected runs touched the board
});

test('RD-10b challenge-specific limits: dash budget, item loadout, soul and ward rules, budget scoring', async () => {
  const m = await load(), ev = await import(root + 'events.js'), cfg = m.cfg;
  const def = id => cfg.buildDefinition(id, { seed: 1 }), L = ev.layout(def('running_on_empty'));
  const dashes = (round, n, spacing = 20) => Array.from({ length: n }, (_, i) => [round * L.span + 100 + i * spacing, 'd', 1, 0]);
  const score = (d, log, events, end) => ev.scoreFromEvents(d, log, events, end);
  const done = { done: true, tick: L.total, reason: 'complete' };
  const budget = def('running_on_empty');
  expect(score(budget, [...dashes(0, 8), ...dashes(1, 3), ...dashes(2, 0)], [], done).result.tuple[1]).toBe(0 + 5 + 8);          // unused = (8-8) + (8-3) + 8
  expect(() => score(budget, dashes(0, 9), [], done)).toThrow(/dashes/);
  const tools = def('tools_of_the_trade');
  const item = (round, id, t = 50) => [round * L.span + t, 'i', id, 0];
  expect(() => score(tools, [item(0, 'lure_brass', 50), item(0, 'lure_brass', 60), item(0, 'lure_brass', 70)], [['w', L.total, 100000]], done)).toThrow(/loadout/);   // loadout is 2 per round
  expect(() => score(tools, [item(0, 'spellbook'), item(1, 'spellbook')], [['w', L.total, 100000]], done)).not.toThrow();                                     // it is re-granted every round
  expect(() => score(tools, [item(0, 'bellstone', L.R + 10)], [['w', L.total, 100000]], done)).toThrow(/outside a round/);
  expect(() => score(tools, [item(0, 'invisibility')], [['w', L.total, 100000]], done)).toThrow(/loadout/);
  expect(() => score(tools, [], [], done)).toThrow(/pillars/);                                                                                                  // wards must report standing pillars
  expect(() => score(tools, [], [['w', 5000, 90000], ['w', L.total, 95000]], done)).toThrow(/went up/);
  expect(score(tools, [], [['w', L.R, 300000], ['w', L.total, 250000]], done).result.tuple).toEqual([250000, 0]);
  const lost = score(tools, [], [['w', 2000, 0]], { done: false, tick: 2000, reason: 'wards' });
  expect(lost.result).toMatchObject({ done: false, ticks: 1999 });
  const stakes = def('high_stakes');
  const bank = (t, n) => ['b', t, n], kill = (t, c = 1) => ['k', t, c];
  const ks = Array.from({ length: 12 }, (_, i) => kill(1500 + i * 4, 1));
  expect(() => score(stakes, [], [bank(100, 1)], done)).toThrow(/banished/);                                                                                     // cannot bank souls you never freed
  const s1 = score(stakes, [], [...ks, bank(1700, 12)], done);
  expect(s1.result.tuple.slice(0, 2)).toEqual([12 * 6, 12]);                                                                                                       // 12 souls: 6 quarter-points each
  const rot = score(def('special_delivery'), [], [...ks.slice(0, 5), bank(1700, 5)], done);
  expect(rot.result.tuple[0]).toBe(5);
  expect(score(def('ghost_hunt'), [], [], done).result.tuple).toEqual([0, 0, 3]);
});

test('RD-10c suspicious but possible runs are quarantined, not rejected; ordinary runs are not', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post }));
  const normal = await play(w, post, d, 'normal', 1, { kills: 8 });
  expect(normal.res.status).toBe('plausible');
  const idle = await play(w, post, d, 'idle', 1, { kills: 0, dashes: 0 }, { inputLog: [] });
  expect(idle.res).toMatchObject({ status: 'quarantined', held: true, rank: null });          // completed a run without touching anything
  const chain = await play(w, post, d, 'chain', 1, { kills: 3, combo: 1 }, {});
  expect(chain.res.status).toBe('plausible');
  const board = await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId });
  expect(board.rows.map(r => r.userName).sort()).toEqual(['chain', 'normal']);                 // the held run is not on the board
  expect((await w.svc.getRunStatus(idle.c, idle.run.runId)).status).toBe('quarantined');
  expect(await w.svc.getPersonalBest(idle.c, d.boardId)).toBeNull();
});

test('RD-10d moderators can release, invalidate and restore; rankings are restored from each player\'s next valid run, and every action is audited', async () => {
  const w = await world({ admins: ['mod'] }), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post })), mod = w.ctx('mod', { postId: post });
  const good = await play(w, post, d, 'cheat', 1, { kills: 4 });                                // an earlier, legitimate result
  const cheat = await play(w, post, d, 'cheat', 2, { kills: 12 });                              // later "fraudulent" best
  const other = await play(w, post, d, 'honest', 1, { kills: 8 });
  let rows = (await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId })).rows;
  expect(rows.map(r => r.userName)).toEqual(['cheat', 'honest']);
  await expect(w.svc.admin.invalidate(w.ctx('honest'), { runId: cheat.run.runId })).rejects.toMatchObject({ code: 'AUTH_REQUIRED' });
  await w.svc.admin.invalidate(mod, { runId: cheat.run.runId, reason: 'impossible kill rate' });
  rows = (await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId })).rows;
  expect(rows.map(r => [r.userName, r.result.tuple[2]])).toEqual([['honest', 8], ['cheat', 4]]);   // cheat falls back to the earlier valid run
  expect((await w.svc.getRunStatus(cheat.c, cheat.run.runId)).status).toBe('invalidated');
  expect((await w.svc.reconcileBoard(d.boardId)).removed).toBe(0);                                  // index agrees with the authoritative bests
  await w.svc.admin.invalidate(mod, { runId: good.run.runId, reason: 'also bad' });
  expect((await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId })).rows.map(r => r.userName)).toEqual(['honest']);   // nothing valid left: off the board
  expect(await w.svc.getPersonalBest(cheat.c, d.boardId)).toBeNull();
  await w.svc.admin.restore(mod, { runId: cheat.run.runId, note: 'mistake' });
  expect((await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId })).rows.map(r => [r.userName, r.result.tuple[2]])).toEqual([['cheat', 12], ['honest', 8]]);
  // quarantine queue: list, then release
  const held = await play(w, post, d, 'idle', 1, { kills: 0, dashes: 0 }, { inputLog: [] });
  const list = await w.svc.admin.list(mod);
  expect(list.map(x => x.runId)).toEqual([held.run.runId]);
  expect(list[0].flags).toContain('completed_without_input');
  await w.svc.admin.release(mod, { runId: held.run.runId, note: 'looked fine' });
  expect((await w.svc.admin.list(mod))).toHaveLength(0);
  expect((await w.svc.getLeaderboard(w.ctx('x'), { boardId: d.boardId })).rows.map(r => r.userName)).toContain('idle');
  const audit = await w.svc.admin.audit(mod);
  expect(audit.map(a => a.action)).toEqual(['invalidate', 'invalidate', 'restore', 'release']);
  expect(audit[0]).toMatchObject({ by: 'mod', runId: cheat.run.runId, note: 'impossible kill rate' });
  void other;
});

test('RD-10e inputs, events, seed, definition hash and simulation version are retained with bounded lifetime (longer when held or invalidated)', async () => {
  const w = await world({ simVersion: 'build-1234' }), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post }));
  const p = await play(w, post, d, 'u', 1, { kills: 5 });
  const kept = JSON.parse(await w.store.get(`log:${encodeURIComponent(w.env.scope)}:${p.run.runId}`));
  expect(kept).toMatchObject({ seed: d.definition.seed, defHash: d.hash, simVersion: 'build-1234' });
  expect(kept.events.length).toBe(5);
  expect(kept.log.length).toBeGreaterThan(0);
  w.clock.t += 8 * 86400000;                                             // seven day log retention has passed
  expect(await w.store.get(`log:${encodeURIComponent(w.env.scope)}:${p.run.runId}`)).toBeNull();
  const w2 = await world({ simVersion: 'build-1234', admins: ['mod'] }), post2 = await publish(w2), d2 = await w2.svc.getDaily(w2.ctx('u', { postId: post2 }));
  const h = await play(w2, post2, d2, 'idle', 1, { kills: 0, dashes: 0 }, { inputLog: [] });
  w2.clock.t += 8 * 86400000;
  expect(await w2.store.get(`log:${encodeURIComponent(w2.env.scope)}:${h.run.runId}`)).not.toBeNull();   // a held run keeps its evidence for 30 days
});

test('RD-10f with a headless replayer the server result is authoritative and the run is labelled verified (post-MVP path)', async () => {
  const m = await load();
  const w = await world({ verifier: m.ver.makeVerifier({ replayer: async () => ({ done: false, ticks: 700, tuple: [300, 1, 3] }) }) });
  const post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post }));
  expect(d.integrity).toBe('verified');
  const r = await play(w, post, d, 'u', 1, { kills: 3 });
  expect(r.res).toMatchObject({ status: 'verified', verified: true, corrected: true, ticks: 700 });
});

test('RD-11 storage failures are retryable, a pending result is never shown as a rank, and a retry restores the result', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post })), c = w.ctx('u', { postId: post });
  const run = await w.svc.startRun(c, ref(d)), b = { runId: run.runId, ...(await runFor(d.definition, { kills: 5 })) };
  w.store.faults.failNext = 1; w.store.faults.failMatch = (op, key) => op === 'lexAdd';
  const err = await w.svc.submitRun(c, b).catch(e => e);
  expect(err).toMatchObject({ code: 'TEMPORARY_FAILURE', retryable: true });
  expect(err.message).not.toMatch(/store|unavailable/i);
  expect((await w.svc.getRunStatus(c, run.runId)).status).not.toBe('plausible');
  const ok = await w.svc.submitRun(c, b);
  expect(ok).toMatchObject({ rank: 1, of: 1 });
  expect((await w.svc.getLeaderboard(c, { boardId: d.boardId })).total).toBe(1);
  expect(await w.svc.submitRun(c, b)).toEqual(ok);
  let limited = null;
  for (let i = 0; i < 25 && !limited; i++) limited = await w.svc.startRun(c, ref(d, `rate-${i}-aaaaaaaa`)).then(() => null, e => e);
  expect(limited).toMatchObject({ code: 'RATE_LIMITED', retryable: true });
  w.clock.t += 61000;
  await expect(w.svc.startRun(c, ref(d, 'after-window-aaa'))).resolves.toBeTruthy();
});

test('RD-14 cleanup removes only old finished runs and keeps active runs, definitions and bests', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('u', { postId: post })), c = w.ctx('u', { postId: post });
  await play(w, post, d, 'u', 1, { kills: 2 });
  await w.svc.startRun(c, ref(d, 'still-active-aaa'));
  w.clock.t += 31 * 86400000;
  expect((await w.svc.startRun(c, ref(d, 'fresh-today-aaa')).catch(e => e)).code).toBe('BOARD_CLOSED');
  expect((await w.m.clean.cleanup(w.env)).removed).toBe(2);
  expect((await w.svc.getPersonalBest(c, d.boardId)).result).toBeTruthy();
  expect((await w.svc.getDaily(c)).definition.hash).toBe(d.definition.hash);
  const w2 = await world(), p2 = await publish(w2), d2 = await w2.svc.getDaily(w2.ctx('u', { postId: p2 }));
  const live = await w2.svc.startRun(w2.ctx('u', { postId: p2 }), ref(d2));
  w2.clock.t += 5 * 60000;
  expect((await w2.m.clean.cleanup(w2.env)).removed).toBe(0);
  expect((await w2.svc.getRunStatus(w2.ctx('u'), live.runId)).status).toBe('started');
});

test('sort keys: ascending key order equals the section 05 comparator, losslessly', async () => {
  const { sk } = await load(); const { compare } = await import('../src/ot/score.js');
  const rs = [];
  for (const done of [true, false]) for (const ticks of [0, 1, 999, 10800]) for (const t0 of [0, 1, 4_000_000_000]) for (const t1 of [0, 7]) rs.push({ done, ticks: done ? 10800 : ticks, tuple: [t0, t1] });
  for (const a of rs) for (const b of rs) expect(Math.sign(sk.sortKey(a) < sk.sortKey(b) ? -1 : sk.sortKey(a) > sk.sortKey(b) ? 1 : 0)).toBe(Math.sign(compare(a, b)));
  expect(() => sk.sortKey({ done: false, ticks: 1, tuple: [-1] })).toThrow();
});

test('RD-11b the remote client sends no identity, keeps the cursor opaque, and retries only retryable failures with backoff', async () => {
  const { remoteService } = await import('../src/ot/remote.js'), calls = [];
  const queue = [];
  globalThis.fetch = async (url, init) => { calls.push({ url, body: init.body ? JSON.parse(init.body) : null, method: init.method }); const r = queue.shift(); if (r instanceof Error) throw r; return r; };
  const ok = body => ({ ok: true, status: 200, json: async () => body }), bad = (status, body) => ({ ok: false, status, json: async () => body });
  const def = { id: 'chain_reaction', version: 1, hash: 'abc', date: '2026-12-07' };
  queue.push(ok({ runId: 'r1' }));
  await remoteService.startRun(def, 'req-12345678');
  expect(calls[0].body).toEqual({ definitionId: 'chain_reaction', version: 1, hash: 'abc', requestId: 'req-12345678' });   // no userId anywhere
  queue.push(ok({ rows: [] }));
  await remoteService.getLeaderboard(def, 0, 8);
  expect(calls[1].body.cursor).toBeNull();                                // the UI's numeric first page maps to the server's null cursor
  queue.push(bad(503, { code: 'TEMPORARY_FAILURE', retryable: true, message: 'x' }), ok({ status: 'plausible' }));
  expect((await remoteService.submitRun('r1', [], { done: false, endTick: 5, reason: 'death', events: [['h', 5]], tuple: [1] })).status).toBe('plausible');
  expect(calls.filter(c => c.url === '/api/run/submit')).toHaveLength(2);   // one retry, then success
  const sent = calls.find(c => c.url === '/api/run/submit').body;
  expect(sent).toEqual({ runId: 'r1', inputLog: [], events: [['h', 5]], end: { done: false, tick: 5, reason: 'death' } });   // events and the end, never a score
  expect(JSON.stringify(sent)).not.toMatch(/tuple|score/);
  const before = calls.length;
  queue.push(bad(400, { code: 'INVALID_INPUT', retryable: false, message: 'nope' }));
  await expect(remoteService.submitRun('r1', [], {})).rejects.toMatchObject({ code: 'INVALID_INPUT', retryable: false });
  expect(calls.length - before).toBe(1);                                  // a permanent rejection is not retried
  queue.push(new Error('offline'), new Error('offline'), new Error('offline'), new Error('offline'));
  await expect(remoteService.getRunStatus('r1')).rejects.toMatchObject({ code: 'TEMPORARY_FAILURE', retryable: true });
});

test('RD-16 share: the app comments once per player with server-built text; held runs and strangers cannot; the community tally counts verified runs', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('x', { postId: post }));
  const comments = []; w.platform.postShare = async c => { comments.push(c); };
  const a = await play(w, post, d, 'alice', 1, { kills: 3 }), b = await play(w, post, d, 'bob', 1, { kills: 2 });
  expect(await w.svc.share(a.c, { runId: a.run.runId })).toEqual({ posted: true });
  expect(await w.svc.share(a.c, { runId: a.run.runId })).toEqual({ posted: false, already: true });   // once per player per board
  expect(comments).toHaveLength(1);
  expect(comments[0].postId).toBe(post);
  expect(comments[0].text).toMatch(/^u\/alice /);
  await expect(w.svc.share(b.c, { runId: a.run.runId })).rejects.toMatchObject({ code: 'INVALID_INPUT' });   // someone else's run
  // a failed comment releases the slot so a retry works
  w.platform.postShare = async () => { throw new Error('down'); };
  await expect(w.svc.share(b.c, { runId: b.run.runId })).rejects.toMatchObject({ retryable: true });
  w.platform.postShare = async c => { comments.push(c); };
  expect(await w.svc.share(b.c, { runId: b.run.runId })).toEqual({ posted: true });
  const board = await w.svc.getLeaderboard(a.c, { boardId: d.boardId });
  expect(board.community).toEqual({ runs: 2, kills: 5 });
});

test('RD-17 flair and avatars are best effort: flair on the first clear of each day, avatars cached, and failures never touch scores', async () => {
  const w = await world(), post = await publish(w), d = await w.svc.getDaily(w.ctx('x', { postId: post }));
  const flairs = [], looked = []; w.platform.setFlair = async f => { flairs.push(f); }; w.platform.avatarUrl = async n => { looked.push(n); return n === 'bob' ? null : `https://img/${n}.png`; };
  const a = await play(w, post, d, 'alice', 1, { kills: 3 }); await play(w, post, d, 'alice', 2, { kills: 4 }); await play(w, post, d, 'bob', 1, { kills: 1 });
  expect(flairs).toEqual([{ username: 'alice', text: 'Overtime: 1 shift cleared' }, { username: 'bob', text: 'Overtime: 1 shift cleared' }]);   // once per board per player
  const b1 = await w.svc.getLeaderboard(a.c, { boardId: d.boardId }), b2 = await w.svc.getLeaderboard(a.c, { boardId: d.boardId });
  expect(b1.rows.find(r => r.userName === 'alice').avatar).toBe('https://img/alice.png');
  expect(b1.rows.find(r => r.userName === 'bob').avatar).toBeUndefined();
  expect(looked.filter(n => n === 'alice')).toHaveLength(1);                                  // cached after the first lookup
  w.platform.setFlair = async () => { throw new Error('no flair rights'); }; w.platform.avatarUrl = async () => { throw new Error('down'); };
  const c = await play(w, post, d, 'carol', 1, { kills: 2 });
  expect(c.res.rank).toBeGreaterThan(0);                                                      // a flair failure never costs a score
  expect((await w.svc.getLeaderboard(a.c, { boardId: d.boardId })).rows.length).toBe(3);
});

test('RD-18b getDaily carries the post stats when available and still answers when they are not', async () => {
  const w = await world(), post = await publish(w); w.platform.postStats = async () => ({ score: 12, comments: 3 });
  expect((await w.svc.getDaily(w.ctx('x', { postId: post }))).postStats).toEqual({ score: 12, comments: 3 });
  w.platform.postStats = async () => { throw new Error('down'); };
  const d = await w.svc.getDaily(w.ctx('x', { postId: post })); expect(d.postStats).toBeNull(); expect(d.definition).toBeTruthy();
});
