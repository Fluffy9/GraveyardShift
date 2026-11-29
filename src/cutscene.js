// Pre-rendered cutscenes: silent 320x180 clips (Ink Studio renders) shown full screen between stages. The clip is picture only; the
// dialogue is drawn live over it from the scene's timed lines in story.json, so it can be edited, localised and re-timed without a re-render.
//   playCutscene(sceneId, scene, onFinish) -> true when the clip started. onFinish(played) then runs exactly once (played=false: the clip
//   would not load or play, so the caller falls back to a plain textbox). Returns false, without calling onFinish, when it won't start
//   (cutscenes off, unattended run, data-saver, or a scene is already showing).
// Any key, click or tap skips (after a short grace so the key that started the run cannot skip it).
//
// Weight: clips are never bundled or preloaded with the page. Each is fetched on demand, and prefetchCutscene() warms the cache for the
// next one while the player is busy; data-saver / 2G-3G connections skip clips entirely and get the textbox.
import { S } from './state.js';
import { hud } from './hud.js';
import { Sfx } from './sfx.js';
import { emitEvent } from './sim/events.js';
import { boxHTML, paintBox, lineText, lineSpeed, lineSfx, boxFx, speakerOf } from './textbox.js';

const DIR = 'cutscenes/', EXT = '.webm';
const GRACE_MS = 350, LOAD_MS = 5000, CPS = 30, FADE_STEPS = 6;
const KEY = 'gs.cutscene';
let off = false;
try { off = localStorage.getItem(KEY) === '0'; } catch { /* storage blocked: cutscenes stay on */ }
export const setCutscenesOn = on => { off = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* ignore */ } };

const slow = () => { const c = navigator.connection; return !!c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || '')); };
const urlOf = clip => DIR + clip + EXT;

const warmed = new Set();
export function prefetchCutscene(clip) {
  if (!clip || off || warmed.has(clip) || slow() || typeof fetch !== 'function') return;
  warmed.add(clip);
  const go = () => fetch(urlOf(clip), { priority: 'low' }).catch(() => warmed.delete(clip));
  (window.requestIdleCallback || (f => setTimeout(f, 800)))(go);
}

let id = '', scene = null, done = null, shownAt = 0, loadTimer = 0, playing = false, raf = 0, curLine = null, shownCh = 0;
const video = hud.cutscene?.querySelector('video');
export const cutsceneActive = () => !!id;

function end(played) {
  if (!id) return;
  const cb = done, was = id;
  id = ''; scene = null; done = null; playing = false; curLine = null; clearTimeout(loadTimer); cancelAnimationFrame(raf);
  video.pause(); video.classList.remove('rumble'); hud.cutscene.classList.remove('show'); document.body.classList.remove('cutscening');
  hud.story.classList.remove('show'); hud.story.innerHTML = ''; video.style.opacity = '';
  if (S.state === 'cutscene') S.state = 'playing';
  emitEvent('cutscene_ended', { id: was, played });
  cb?.(played);
}

// "rumble" lines shake the picture itself for a moment.
let shakeT = 0;
function shake(line) {
  if (!boxFx(line).includes('rumble')) return;
  video.classList.remove('rumble'); void video.offsetWidth; video.classList.add('rumble');
  clearTimeout(shakeT); shakeT = setTimeout(() => video.classList.remove('rumble'), 700);
}

// Per-frame: stepped fades (reads as pixel art) and the dialogue for the clip's current time.
function frame() {
  if (!id) return;
  raf = requestAnimationFrame(frame);
  const t = video.currentTime, dur = video.duration || 0, L = scene.lines;
  let k = 1;
  if (scene.fadeIn && t < scene.fadeIn) k = t / scene.fadeIn;
  if (scene.fadeOut && dur && t > dur - scene.fadeOut) k = Math.min(k, (dur - t) / scene.fadeOut);
  video.style.opacity = String(Math.round(Math.max(0, Math.min(1, k)) * FADE_STEPS) / FADE_STEPS);
  const line = L.find(l => t >= l.at && t < (l.to ?? Infinity)) ?? null;
  if (line !== curLine) {
    curLine = line; shownCh = 0;
    if (line) { hud.story.innerHTML = boxHTML(line, { cine: true }); hud.story.classList.add('show'); lineSfx(line); shake(line); }
    else { hud.story.classList.remove('show'); hud.story.innerHTML = ''; }
  }
  if (line) {
    const full = lineText(line), n = Math.min(full.length, Math.floor((t - line.at) * CPS * lineSpeed(line)));
    if (n !== shownCh) {
      shownCh = n; paintBox(hud.story, line, n);
      if (n % 3 === 0 && speakerOf(line).avatar) Sfx.blip(n % 6 === 0);
    }
  }
}

export function playCutscene(sceneId, def, onFinish) {
  if (!video || !def?.clip || off || slow() || S.botInput || S.botAim || id) return false;
  id = sceneId; scene = def; done = onFinish ?? null; shownAt = performance.now(); playing = false; curLine = null; shownCh = 0;
  const src = urlOf(def.clip);
  if (!video.src.endsWith(src)) video.src = src;
  video.currentTime = 0; video.style.opacity = '0';
  S.state = 'cutscene';
  hud.cutscene.classList.add('show'); document.body.classList.add('cutscening');
  loadTimer = setTimeout(() => { if (!playing) end(false); }, LOAD_MS);       // never trap the player behind a clip that cannot play
  const p = video.play(); if (p?.catch) p.catch(() => end(false));
  raf = requestAnimationFrame(frame);
  emitEvent('cutscene_started', { id: sceneId, clip: def.clip });
  return true;
}
export function skipCutscene() { if (id && performance.now() - shownAt >= GRACE_MS) end(true); }
export const cutsceneInfo = () => id ? { id, t: video.currentTime, duration: video.duration, playing, line: curLine ? scene.lines.indexOf(curLine) : -1, shown: shownCh } : null;

if (video) {
  video.addEventListener('playing', () => { playing = true; clearTimeout(loadTimer); });
  video.addEventListener('ended', () => end(true));
  video.addEventListener('error', () => end(false));
  hud.cutscene.addEventListener('click', skipCutscene);
}
export function cutsceneKey() { skipCutscene(); }
export const forceEndCutscene = () => end(true);          // test hook: ignores the grace period
