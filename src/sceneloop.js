// Looping backdrops for story scenes: a square animated WebP (cutscenes/<name>.webp, 12 fps, loops forever) shown behind the textbox for as long
// as there is text to read. The picture is fetched on demand (prefetchLoop() warms it while the player is busy); if it can't load the
// scene simply plays as the plain textbox. Restarting the element's src restarts the animation, so the picture and its ambience start together.
import { hud } from './hud.js';

const DIR = 'cutscenes/', EXT = '.webp';
const img = hud.sceneloop?.querySelector('img');
const warmed = new Set();
const slow = () => { const c = navigator.connection; return !!c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || '')); };
const urlOf = name => DIR + name + EXT;

export function prefetchLoop(name) {
  if (!name || warmed.has(name) || slow() || typeof Image !== 'function') return;
  warmed.add(name);
  (window.requestIdleCallback || (f => setTimeout(f, 800)))(() => { const i = new Image(); i.onerror = () => warmed.delete(name); i.src = urlOf(name); });
}

let current = '';
export const loopShown = () => current;
// onReady(): called once the picture is on screen (so the caller can start the matching ambience in step with it).
export function showLoop(name, onReady) {
  if (!img || !name || slow()) return false;
  current = name;
  img.onload = () => {
    if (current !== name) return;
    hud.sceneloop.classList.add('ready'); onReady?.();
  };
  img.onerror = () => { if (current === name) hideLoop(); };
  hud.sceneloop.classList.remove('ready');
  img.removeAttribute('src'); img.src = urlOf(name);                  // fresh src: the animation starts from its first frame
  hud.sceneloop.classList.add('show'); document.body.classList.add('looping');
  return true;
}
export function hideLoop() {
  current = '';
  if (!img) return;
  img.onload = img.onerror = null;
  hud.sceneloop.classList.remove('show', 'ready'); document.body.classList.remove('looping');
  img.removeAttribute('src');
}
