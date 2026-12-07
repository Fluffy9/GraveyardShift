// GRAVEYARD SHIFT - minimal playable web demo.
// Models sculpted with ink-studio and exported to GLB; rendered with three.js at a low-res buffer, nearest upscale.
import * as THREE from 'three';
import { renderer, rt, postScene, postCam, scene, camera } from './render.js';
import { loadAll } from './assets.js';
import { loadPart, loadProgress, watchStall, loadDone, loadFailed, stalledFor } from './loading.js';
import { buildLevel, buildPlayer } from './level.js';
import { buildSets, tickSets, setEpoch } from './sets.js';
import { tickCampaignFx } from './campaignfx.js';
import { S, world, isFrozen } from './state.js';
import { spawnEnemy } from './entities.js';
import { update, startGame } from './game.js';
import { levelIndex } from './campaign.js';
import { tickStory, prefetchScene } from './story.js';
import { TUNING } from './tuning.js';
import { setTier } from './difficulty.js';
import { saveTier, loadTier } from './progress.js';
import { clock, createStepper } from './sim/clock.js';
import { updateVisuals } from './visuals.js';
import { hud, updateHud, tickNote } from './hud.js';
import { preloadMenuClips } from './menu.js';
import { Sfx } from './sfx.js';
import { applyShellCopy } from './copy.js';
import './input.js';
import { installTestHooks } from './debug.js';
import { openBag } from './inventory.js';
import { showTitle } from './modeselect.js';
import './ot/ui.js';

// ---------- main loop ----------
// Live play: real frame time feeds a fixed-step stepper, so gameplay runs in constant 1/60 s slices regardless of display
// refresh rate; visuals and rendering still run once per displayed frame. Tests / GIF capture use manual stepping instead.
let last = performance.now();
let manual = false, simTime = 0;
const stepper = createStepper();
// One simulation step. Returns the effective dt (hit-stop slows both the sim and the visuals, as before).
function simStep(dt) {
  clock.tick++;
  if (S.state === 'playing') {
    if (S.hitStop > 0) { S.hitStop -= dt; if (S.mode !== 'overtime') dt *= TUNING.hitStop.timeScale; }   // Overtime is fixed-tick: hit-stop only slows the visuals
    update(dt);
    if (S.state === 'playing') { updateHud(); tickNote(dt); }
    else if (S.state === 'tutorial') updateHud();   // a tip can open on a run's first tick: keep the HUD current under it
  } else if (S.state === 'story') { tickStory(dt); updateHud(); }
  return dt;
}
let drawn = { calls: 0, triangles: 0 };
let shadowAge = 0, shadowSet = null;
function render(dt, t) {
  updateVisuals(isFrozen() ? 0 : dt, t);
  tickSets(t, S.realm);
  tickCampaignFx(t);
  // The moon's shadow map only holds static scenery, so refreshing it every 3rd frame (and straight after a set change) is invisible.
  if (shadowAge++ % 3 === 0 || setEpoch !== shadowSet) { renderer.shadowMap.needsUpdate = true; shadowSet = setEpoch; }
  renderer.setRenderTarget(rt); renderer.render(scene, camera);
  // The post pass resets renderer.info, so keep the scene pass for the readme hook.
  drawn = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);
}
function frame(now) {
  requestAnimationFrame(frame);
  if (manual) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const slow = S.state === 'playing' && S.hitStop > 0;          // hit-stop slow-mo also applies to visuals
  stepper.feed(dt, simStep);
  render(slow ? dt * TUNING.hitStop.timeScale : dt, now / 1000);
}
// manual = deterministic stepping: each sub-step is one simulation step of dt/sub (any dt) plus a render.
// Simulation only (no visuals, no render): fast deterministic stepping for tests. Gameplay state never depends on rendering.
function stepSim(dt, n = 1) { manual = true; for (let i = 0; i < n; i++) simStep(dt); }
function stepManual(dt, sub = 4) { manual = true; for (let i = 0; i < sub; i++) { simTime += dt / sub; render(simStep(dt / sub), simTime); } }

// draw-call stats of the last scene pass, for the README / perf hook
function frameStats() {
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const info = renderer.info;
  return {
    calls: drawn.calls, triangles: drawn.triangles,
    geometries: info.memory.geometries, textures: info.memory.textures,
    renderer: dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '',
  };
}

// ---------- boot ----------
async function boot() {
  applyShellCopy();
  loadPart('models', 3); loadPart('music', 1); watchStall();
  const dog = setInterval(() => { if (stalledFor() > 45000) { clearInterval(dog); loadFailed(new Error('no progress for 45 s')); } }, 2000);   // nothing moving at all: say so instead of hanging
  await Promise.all([loadAll(f => loadProgress('models', f)), Sfx.preloadMusic(f => loadProgress('music', f))]);
  clearInterval(dog); loadDone();
  { const mb = document.getElementById('mutebadge');
    if (mb) { mb.addEventListener('pointerdown', e => e.stopPropagation()); mb.addEventListener('click', () => { Sfx.unlock(); Sfx.toggleMute(); }); Sfx.onMute(m => mb.classList.toggle('on', m)); } }
  setTier(loadTier());                  // the remembered difficulty (Dusk for a new player)
  try { const q = new URLSearchParams(location.search).get('tier'); if (q) { setTier(q); saveTier(+q); } } catch (e) {}   // ?tier=1..5 (default 3 = live numbers)
  buildLevel(); buildPlayer(); buildSets();
  // title scene: a few idle ghosts for vibes
  spawnEnemy({ wisp: false, realm: 0, pos: new THREE.Vector2(-3.5, -2) });
  spawnEnemy({ wisp: false, realm: 1, pos: new THREE.Vector2(3.8, -3.2) });
  spawnEnemy({ wisp: true, realm: 1, pos: new THREE.Vector2(6, 1.5) });
  world.enemies.forEach(e => e.spawn = 0);
  showTitle();
  // ?level=bell_tower (or ?level=6, 1-based) jumps straight into that court of Night Shift, skipping the title and opening cinematic
  // ?ot=<challenge id> starts that Overtime challenge straight away at full length, unranked (internal QA)
  try { const o = new URLSearchParams(location.search).get('ot'); if (o) startGame({ mode: 'overtime', challenge: o }); } catch (e) { console.error(e); }
  try {
    const q = new URLSearchParams(location.search).get('level') ?? new URLSearchParams(location.search).get('area');
    const i = q ? levelIndex(q) : -1;
    if (i >= 0) startGame({ mode: 'night', level: i });
  } catch (e) {}
  document.body.classList.add('ready');
  prefetchScene('intro');              // the opening cutscene, fetched while the player is on the title screen
  preloadMenuClips();
  updateHud();
  requestAnimationFrame(frame);
  hud.bag?.addEventListener('click', openBag);
  installTestHooks({ stepManual, stepSim, frameStats });
}
boot().catch(loadFailed);
