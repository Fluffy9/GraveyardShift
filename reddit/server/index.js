// Devvit Web server entry (spec section 09). Thin: it only turns authenticated Devvit context into a ctx object and calls reddit/core.
// UNVERIFIED: never run against Devvit. Route and config names follow the 0.15.6 type definitions; confirm with the platform spike.
import { createServer, context, redis, reddit } from '@devvit/web/server';
import { createService } from '../core/service.js';
import { ensureToday } from '../core/publish.js';
import { AppError, safe } from '../core/errors.js';
import { devvitStore } from './devvitStore.js';
import { devvitPlatform } from './platform.js';
import { makeVerifier } from '../core/verify.js';

const MAX_BODY = 600 * 1024;                                              // input logs are bounded (20000 entries) well under this
const send = (res, code, body) => { const out = Buffer.from(JSON.stringify(body === undefined ? {} : body)); res.writeHead(code, { 'content-type': 'application/json', 'content-length': out.length }); res.end(out); };   // Devvit requires an explicit Content-Length
const readJson = req => new Promise((ok, no) => { let n = 0; const parts = []; req.on('data', c => { n += c.length; if (n > MAX_BODY) { no(new AppError('INVALID_INPUT', 'Request too large')); req.destroy(); } else parts.push(c); }); req.on('end', () => { try { ok(parts.length ? JSON.parse(Buffer.concat(parts).toString('utf8')) : {}); } catch (e) { no(new AppError('INVALID_INPUT', 'Bad JSON')); } }); });

function env() {
  const scope = context.subredditName || context.subredditId;
  return { store: devvitStore(redis), scope, now: Date.now, platform: devvitPlatform({ reddit, subredditName: context.subredditName }), verifier: makeVerifier(), simVersion: process.env.GS_SIM_VERSION || 'dev',
    isAdmin: async () => { try { const mods = await (await reddit.getModerators({ subredditName: context.subredditName })).all(); return mods.some(m => m.id === context.userId || m.username === context.username); } catch (e) { return false; } } };   // no replayer yet: results are plausibility-checked only
}
// Identity comes ONLY from the authenticated context; request bodies are never read for it.
const ctxOf = e => ({ userId: context.userId || null, userName: context.username || null, scope: e.scope, postId: context.postId || null });

const routes = {
  'GET /api/daily': (e, s, c) => s.getDaily(c),
  'POST /api/run/start': (e, s, c, b) => s.startRun(c, b),
  'POST /api/run/submit': (e, s, c, b) => s.submitRun(c, b),
  'POST /api/share': (e, s, c, b) => s.share(c, b),
  'POST /api/leaderboard': (e, s, c, b) => s.getLeaderboard(c, b),
  'POST /api/best': (e, s, c, b) => s.getPersonalBest(c, b.boardId),
  'POST /api/run/status': (e, s, c, b) => s.getRunStatus(c, b.runId),
  'POST /api/admin/list': (e, s, c) => s.admin.list(c),
  'POST /api/admin/release': (e, s, c, b) => s.admin.release(c, b),
  'POST /api/admin/invalidate': (e, s, c, b) => s.admin.invalidate(c, b),
  'POST /api/admin/restore': (e, s, c, b) => s.admin.restore(c, b),
  'POST /internal/scheduler/daily': async e => ({ status: 'ok', result: await ensureToday(e) }),          // scheduler task endpoint (devvit.json)
  'POST /internal/triggers/app-install': async e => ({ status: 'ok', result: await ensureToday(e) }),   // devvit.json triggers: post today's challenge right after install
  'POST /internal/triggers/app-upgrade': async e => ({ status: 'ok', result: await ensureToday(e) }),   // and after every upload or playtest version
  'POST /internal/menu/ensure-today': async e => ({ showToast: 'Daily post checked', result: await ensureToday(e) }),   // moderator menu item: manual recovery
};

createServer(async (req, res) => {
  try {
    const key = `${req.method} ${(req.url || '').split('?')[0]}`, handler = routes[key];
    if (!handler) return send(res, 404, { code: 'INVALID_INPUT', retryable: false, message: 'Not found' });
    const e = env(), body = req.method === 'POST' ? await readJson(req) : {};
    send(res, 200, await handler(e, createService(e), ctxOf(e), body));
  } catch (err) {
    const a = safe(err);
    send(res, a.code === 'RATE_LIMITED' ? 429 : a.code === 'AUTH_REQUIRED' ? 401 : a.retryable ? 503 : 400, a.toJSON());
  }
}).listen(Number(process.env.WEBBIT_PORT || process.env.PORT || 3000));
