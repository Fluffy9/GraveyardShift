// Bounded retention cleanup (spec section 09): input logs live 7 days (store TTL), run metadata 30 days. Definitions, post bindings and
// personal bests are kept forever. A run that could still be submitted (started and unexpired, or submitting) is never touched.
import { K } from './keys.js';
const J = s => (s == null ? null : JSON.parse(s));
export const RUN_RETENTION_MS = 30 * 86400000;
export async function cleanup(env, { limit = 500 } = {}) {
  const { store, scope, now } = env, keys = (await store.scan(K.prefix('run', scope))).slice(0, limit);
  let removed = 0, kept = 0;
  for (const k of keys) {
    const r = J(await store.get(k)); if (!r) continue;
    const active = r.status === 'submitting' || (r.status === 'started' && now() <= r.expiresAt + 10 * 60000);
    if (!active && now() - r.startedAt > RUN_RETENTION_MS) { await store.del(k); await store.del(K.log(scope, r.runId)); removed++; } else kept++;
  }
  return { removed, kept, scanned: keys.length };
}
