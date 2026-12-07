// Service implementation for the Reddit build: the same six operations as src/ot/service.js, over the app's /api routes.
// Identity is never sent (the server reads it from the authenticated Devvit context). Errors come back as { code, retryable, message }.
import { boardKey } from './service.js';
const call = async (path, body, method = body === undefined ? 'GET' : 'POST') => {
  let res;
  try { res = await fetch(path, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' ? JSON.stringify(body || {}) : undefined }); }
  catch (e) { throw Object.assign(new Error('Network problem, please try again'), { code: 'TEMPORARY_FAILURE', retryable: true }); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || 'Request failed'), { code: data.code || 'TEMPORARY_FAILURE', retryable: !!data.retryable });
  return data;
};
// bounded exponential backoff for retryable failures only
async function retrying(fn, tries = 4) {
  for (let i = 0; ; i++) { try { return await fn(); } catch (e) { if (!e.retryable || i >= tries - 1) throw e; await new Promise(r => setTimeout(r, 250 * 2 ** i)); } }
}
export const remoteService = {
  kind: 'reddit',
  getDaily: () => retrying(() => call('/api/daily')),
  startRun: (def, requestId) => retrying(() => call('/api/run/start', { definitionId: def.id, version: def.version, hash: def.hash, requestId })),
  // No score is sent: the server recomputes the tuple from the input log and the gameplay events in the result (leaderboard integrity, MVP scope).
  submitRun: (runId, inputLog, result) => retrying(() => call('/api/run/submit', { runId, inputLog, events: result.events, end: { done: !!result.done, tick: result.endTick, reason: result.reason } })),
  share: runId => call('/api/share', { runId }),
  getLeaderboard: (def, cursor = null, limit = 25) => retrying(() => call('/api/leaderboard', { boardId: boardKey(def), cursor: typeof cursor === 'string' ? cursor : null, limit })),   // the UI starts with cursor 0; the server cursor is an opaque string
  getPersonalBest: def => retrying(() => call('/api/best', { boardId: boardKey(def) })),
  getRunStatus: runId => retrying(() => call('/api/run/status', { runId })),
};
