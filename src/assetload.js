// Shared loader for the on-demand assets (cutscene clips, story-scene pictures): one fetch per asset, with progress, cached, so a prefetch
// and a later request share the same download. beginLoad()/setLoadProgress()/endLoad() drive the in-game LOADING screen (#sceneload), which
// only appears when an asset is still coming after a short grace, so a warm cache never flashes it.
import { hud } from './hud.js';

export async function fetchBytes(url, onProgress) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const total = +r.headers.get('content-length') || 0;
  if (!r.body || !total) { const b = await r.arrayBuffer(); onProgress?.(1); return b; }
  const rd = r.body.getReader(), chunks = []; let got = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    chunks.push(value); got += value.length; onProgress?.(Math.min(0.99, got / total));
  }
  const out = new Uint8Array(got); let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  onProgress?.(1);
  return out.buffer;
}

const entries = new Map();
// -> { promise, p, listeners }. `post` turns the bytes into the thing callers want (decoded clip, blob URL, ...).
export function loadAsset(key, url, post = b => b) {
  let e = entries.get(key);
  if (!e) {
    e = { p: 0, listeners: new Set() };
    e.promise = fetchBytes(url, p => { e.p = p; e.listeners.forEach(f => f(p)); }).then(post);
    e.promise.catch(() => entries.delete(key));
    entries.set(key, e);
  }
  return e;
}
export function watchProgress(e, f) { e.listeners.add(f); f(e.p); return () => e.listeners.delete(f); }

// ---- the LOADING screen ----
const el = hud.sceneload, CELLS = 20, GRACE_MS = 220;
let timer = 0, token = 0;
export function beginLoad() {
  const mine = ++token;
  clearTimeout(timer); setLoadProgress(0);
  timer = setTimeout(() => { if (token === mine && el) el.classList.add('show'); }, GRACE_MS);
  return mine;
}
export function setLoadProgress(p) { if (el) el.style.setProperty('--p', String(Math.round(Math.max(0, Math.min(1, p)) * CELLS) / CELLS)); }
export function endLoad(mine = token) {
  if (mine !== token) return;                                        // a newer load has taken over
  clearTimeout(timer); el?.classList.remove('show');
}
