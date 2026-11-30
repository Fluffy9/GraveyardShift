// Looping backdrops for story scenes: a square animated WebP (cutscenes/<name>.webp, 12 fps, loops forever) shown behind the textbox for as long
// as there is text to read. The picture is fetched on demand (prefetchLoop() warms it while the player is busy); if it can't load the
// scene simply plays as the plain textbox. Restarting the element's src restarts the animation, so the picture and its ambience start together.
import { hud } from './hud.js';

import { loadAsset, watchProgress, beginLoad, setLoadProgress, endLoad } from './assetload.js';

const DIR = 'cutscenes/', EXT = '.webp', LOAD_CAP_MS = 15000;
const img = hud.sceneloop?.querySelector('img');
const warmed = new Set();
const slow = () => { const c = navigator.connection; return !!c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || '')); };
const urlOf = name => DIR + name + EXT;
// one download per picture, kept as a blob URL so showing it again (or after a prefetch) is instant
const fetchLoop = name => loadAsset('loop:' + name, urlOf(name), b => URL.createObjectURL(new Blob([b], { type: 'image/webp' })));

export function prefetchLoop(name) {
  if (!name || warmed.has(name) || slow() || typeof fetch !== 'function') return;
  warmed.add(name);
  (window.requestIdleCallback || (f => setTimeout(f, 800)))(() => fetchLoop(name).promise.catch(() => warmed.delete(name)));
}

let current = '';
export const loopShown = () => current;
// onReady(): the picture is on screen (start the matching ambience in step with it). onFail(): it could not load, the scene is just the textbox.
export function showLoop(name, onReady, onFail) {
  if (!img || !name || slow()) return false;
  current = name;
  hud.sceneloop.classList.remove('ready');
  img.removeAttribute('src');
  hud.sceneloop.classList.add('show'); document.body.classList.add('looping');
  const e = fetchLoop(name), mine = beginLoad(), stop = watchProgress(e, setLoadProgress);
  let settled = false;
  const fail = () => { if (settled) return; settled = true; stop(); endLoad(mine); if (current === name) { hideLoop(); onFail?.(); } };
  const cap = setTimeout(fail, LOAD_CAP_MS);
  e.promise.then(url => {
    if (settled || current !== name) { stop(); endLoad(mine); return; }
    img.onload = () => {
      if (settled || current !== name) return;
      settled = true; clearTimeout(cap); stop(); endLoad(mine);
      hud.sceneloop.classList.add('ready'); onReady?.();
    };
    img.onerror = fail;
    img.src = url;                                                      // fresh src: the animation starts from its first frame
  }, fail);
  return true;
}
export function hideLoop() {
  current = '';
  if (!img) return;
  img.onload = img.onerror = null;
  hud.sceneloop.classList.remove('show', 'ready'); document.body.classList.remove('looping');
  img.removeAttribute('src');
  endLoad();
}
