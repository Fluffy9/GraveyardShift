// Daily publication (spec section 09): one canonical post per UTC day.
// Order: persist the immutable definition -> take the date lease -> look for an existing post by marker -> create -> bind.
// Never create a second post blindly: if the marker lookup is unavailable the outcome is unknown, so we stop and flag it.
import { dailyFor, utcDate } from '../../src/ot/config.js';
import { K } from './keys.js';
import { AppError } from './errors.js';

export const LEASE_MS = 60 * 1000;
export const markerFor = (scope, date, def) => `gs-ot:${scope}:${date}:${def.id}:${def.version}`;
const J = s => (s == null ? null : JSON.parse(s));

export async function persistDefinition(env, date) {
  const def = dailyFor(date), key = K.daily(env.scope, date, def.version);
  await env.store.set(key, JSON.stringify(def), { nx: true });            // first writer wins; a later rule change never rewrites a published day
  return J(await env.store.get(key));
}

async function bind(env, date, def, postId) {
  const binding = { date, definitionId: def.id, version: def.version, hash: def.hash, postId };
  await env.store.set(K.post(env.scope, postId), JSON.stringify(binding));
  await env.store.set(K.publish(env.scope, date), JSON.stringify({ state: 'published', postId, at: env.now() }));
  return { state: 'published', postId, created: false };
}

// env = { store, scope, now, platform: { createPost({title,marker,date,definition}), findPostByMarker(marker) } }
export async function ensureToday(env) {
  const date = utcDate(env.now()), def = await persistDefinition(env, date), pkey = K.publish(env.scope, date), marker = markerFor(env.scope, date, def);
  let rec = J(await env.store.get(pkey));
  if (rec?.state === 'published') return { state: 'published', postId: rec.postId, created: false };
  if (rec?.state === 'needs_recovery') throw new AppError('NEEDS_RECOVERY', 'Daily publication needs operator recovery');
  const token = `${env.now()}:${Math.random().toString(36).slice(2)}`, lease = JSON.stringify({ state: 'creating', token, at: env.now() });
  if (!rec) {
    if (!(await env.store.set(pkey, lease, { nx: true }))) return { state: 'in_progress', created: false };   // a duplicate delivery lost the race
  } else if (rec.state === 'creating') {
    if (env.now() - rec.at < LEASE_MS) return { state: 'in_progress', created: false };
    let won = false;                                                       // stale lease: exactly one retry takes it over
    await env.store.update(pkey, cur => { const c = J(cur); if (c?.state === 'creating' && c.token === rec.token) { won = true; return lease; } return undefined; });
    if (!won) return { state: 'in_progress', created: false };
  }
  let existing;
  try { existing = await env.platform.findPostByMarker(marker); }
  catch (e) {
    await env.store.set(pkey, JSON.stringify({ state: 'needs_recovery', reason: 'marker lookup failed', at: env.now() })).catch(() => {});
    throw new AppError('NEEDS_RECOVERY', 'Could not establish whether today\'s post exists; not creating another');
  }
  if (existing) return bind(env, date, def, existing);
  const postId = await env.platform.createPost({ title: `Graveyard Shift Overtime ${date}`, marker, date, definition: def });
  const out = await bind(env, date, def, postId);      // if this throws the lease goes stale and the next run finds the post by marker
  return { ...out, created: true };
}

export async function getPublished(env, date = utcDate(env.now())) { return J(await env.store.get(K.publish(env.scope, date))); }
