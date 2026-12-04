// DailyService: the application-level contract of spec sections 05, 06 and 09, implemented against localStorage for the standalone build.
//   getDaily / startRun / submitRun / getLeaderboard / getPersonalBest / getRunStatus
// Every call is async and returns structured errors { code, retryable, message }, exactly as a remote implementation would, so the Devvit
// adapter is a drop-in replacement (see docs/OVERTIME.md). THIS adapter is a local board for one player: it trusts nothing the client
// says about identity (there is none) and it does NOT verify runs, so every row it stores is marked verification: 'local'. A real ranked
// board needs the server replay described in the spec; nothing here pretends otherwise.
import { OT_VERSION, dailyFor, utcDate, buildDefinition, fnv } from './config.js';
import { compare, better, rankRows } from './score.js';

const RUN_WALL_MS = 15 * 60 * 1000, GRACE_MS = 10 * 60 * 1000, PAGE = 25;
const now = () => Date.now();
const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const err = (code, message, retryable = false) => Object.assign(new Error(message), { code, retryable });
export const boardKey = def => `${def.id}:${def.version}:${def.date}`;
const rolloverMs = date => Date.parse(`${date}T00:00:00Z`) + 86400000;

export const service = {
  kind: 'local',
  async getDaily(date = utcDate()) {
    const definition = dailyFor(date);
    return { definition, date, version: definition.version, hash: definition.hash, seed: definition.seed, open: true, serverTime: now(), local: true };
  },
  // A repeated requestId returns the same run (idempotent). The run pins the definition it was started with.
  async startRun(definition, requestId) {
    if (!definition || definition.version !== OT_VERSION) throw err('VERSION_MISMATCH', 'This challenge version is no longer playable');
    const key = `gs_ot:req:${requestId}`, prior = requestId ? get(key, null) : null;
    if (prior) return prior;
    const startedAt = now(), expiresAt = Math.min(startedAt + RUN_WALL_MS, rolloverMs(definition.date || utcDate()) + GRACE_MS);
    const runId = `r${startedAt.toString(36)}${fnv(`${definition.hash}:${requestId}:${startedAt}`).toString(36)}`;
    const run = { runId, definition, startedAt, expiresAt, status: 'started' };
    put(`gs_ot:run:${runId}`, run); if (requestId) put(key, run);
    return run;
  },
  // Idempotent per run. Practice and archive runs are refused a rank by construction (they never get a run id from the UI).
  async submitRun(runId, inputLog, result) {
    const run = get(`gs_ot:run:${runId}`, null);
    if (!run) throw err('INVALID_INPUT', 'Unknown run');
    if (run.submitted) return run.submitted;
    if (now() > run.expiresAt) { run.status = 'expired'; put(`gs_ot:run:${runId}`, run); throw err('RUN_EXPIRED', 'This run expired before it was submitted'); }
    if (!result || !Array.isArray(result.tuple) || !Number.isFinite(result.ticks)) throw err('INVALID_INPUT', 'Malformed result');
    const def = run.definition, key = boardKey(def);
    const row = { id: runId, result: { done: !!result.done, ticks: result.ticks, tuple: result.tuple.map(Math.round) }, at: now(), verification: 'local', logLen: inputLog?.length ?? 0 };
    const rows = get(`gs_ot:board:${key}`, []);
    rows.push(row);
    const top = rankRows(rows).slice(0, 50).map(({ rank, ...r }) => r);
    put(`gs_ot:board:${key}`, top);
    const best = get(`gs_ot:best:${key}`, null);
    const isBest = !best || better(row.result, best.result);
    if (isBest) put(`gs_ot:best:${key}`, row);              // the stored best never gets worse (a worse retry cannot replace it)
    const mine = rankRows(top).find(r => r.id === runId);
    const out = { status: 'local', verified: false, runId, tuple: row.result.tuple, personalBest: (isBest ? row : best).result, newBest: isBest, rank: mine?.rank ?? null, of: top.length };
    run.status = 'submitted'; run.submitted = out; put(`gs_ot:run:${runId}`, run);
    return out;
  },
  async getLeaderboard(def, cursor = 0, limit = PAGE) {
    const rows = rankRows(get(`gs_ot:board:${boardKey(def)}`, []));
    const page = rows.slice(cursor, cursor + Math.min(limit, PAGE));
    const best = get(`gs_ot:best:${boardKey(def)}`, null);
    return { rows: page, next: cursor + page.length < rows.length ? cursor + page.length : null, viewerBest: best, total: rows.length };
  },
  async getPersonalBest(def) { return get(`gs_ot:best:${boardKey(def)}`, null); },
  async getRunStatus(runId) { const r = get(`gs_ot:run:${runId}`, null); return r ? { status: r.status } : { status: 'unknown' }; },
};
export { compare, buildDefinition };
