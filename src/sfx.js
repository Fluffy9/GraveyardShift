// WebAudio: recorded score (audio/*.ogg, reactive to the realm) with the old synth as a fallback.
// Separate SFX / music buses with persisted volumes.
import { fx } from './sim/rng.js';
const SETTINGS_KEY = 'gs_settings';
let ctx, master, sfxGain, musicGain, gameG, titleG, sceneG, bossG;
let muted = false, musicOn = false, titleWanted = false, musicTimer = null, sceneOn = false, bossOn = false;   // sceneOn: story-scene chiptune; bossOn: boss theme
let sfxVol = 0.7, musicVol = 0.55;

function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    if (typeof raw.sfx === 'number') sfxVol = clamp01(raw.sfx);
    if (typeof raw.music === 'number') musicVol = clamp01(raw.music);
    if (typeof raw.muted === 'boolean') muted = raw.muted;
  } catch (e) {}
}
function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ sfx: sfxVol, music: musicVol, muted }));
  } catch (e) {}
}
const muteListeners = [];
const clamp01 = v => Math.max(0, Math.min(1, v));

loadSettings();

function ensure() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
  sfxGain = ctx.createGain(); sfxGain.gain.value = sfxVol; sfxGain.connect(master);
  musicGain = ctx.createGain(); musicGain.gain.value = muted ? 0 : musicVol; musicGain.connect(master);
  gameG = ctx.createGain(); gameG.gain.value = 0; gameG.connect(musicGain);     // in-run score
  titleG = ctx.createGain(); titleG.gain.value = 0; titleG.connect(musicGain);   // title / mode-select theme
  sceneG = ctx.createGain(); sceneG.gain.value = 0; sceneG.connect(musicGain);   // story-scene chiptune (takes over from the run score)
  bossG = ctx.createGain(); bossG.gain.value = 0; bossG.connect(musicGain);      // the Hollow Warden's theme
  return true;
}
const XFADE_MUSIC = 1.5, XFADE_TITLE = 0.7;
// Move a gain to v over t seconds. Fading up follows sin, down follows cos, so a pair crossing over keeps constant power. A fade already heading
// to the same target is left alone (applyVolumes runs on every state change and must not stretch it).
function ramp(g, v, t) {
  if (g._to === v) return;
  g._to = v;
  const now = ctx.currentTime, v0 = g.gain.value;
  if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(now); else { g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(v0, now); }
  if (t <= 0.2 || v0 === v) { g.gain.linearRampToValueAtTime(v, now + t); return; }
  const n = 48, curve = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * Math.PI / 2; curve[i] = v > v0 ? v0 + (v - v0) * Math.sin(x) : v + (v0 - v) * Math.cos(x); }
  g.gain.setValueCurveAtTime(curve, now + 0.01, t);          // not at `now`: the hold event cancelAndHoldAtTime leaves there would overlap it
}
function applyVolumes() {
  if (!ensure()) return;
  master.gain.value = muted ? 0 : 1;
  sfxGain.gain.value = sfxVol;
  ramp(musicGain, muted ? 0 : musicVol, 0.15);
  // Tracks hand over with equal-power crossfades (the old one falls as the new one rises), long enough to read as a transition, not a cut.
  const run = musicOn && !titleHold;                       // the run score waits while the title theme is held, so they never play together
  ramp(gameG, run && !sceneOn && !bossOn ? 1 : 0, XFADE_MUSIC);
  ramp(bossG, run && bossOn && !sceneOn ? 1 : 0, XFADE_MUSIC);
  ramp(sceneG, run && sceneOn ? 0.5 : 0, XFADE_MUSIC);       // the chiptune is mastered hot: 0.5 sits it level with the run score
  ramp(titleG, (titleWanted || titleHold) ? 1 : 0, XFADE_TITLE);
}
function tone(freq, dur, { type = 'square', vol = 0.15, slide = 0, delay = 0, attack = 0.005, dest } = {}) {
  if (!ensure() || muted) return;
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || sfxGain); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, { vol = 0.2, f0 = 800, f1 = 3000, q = 1.5, delay = 0, dest } = {}) {
  if (!ensure() || muted) return;
  const t = ctx.currentTime + delay, n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = fx() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(dest || sfxGain); s.start(t);
}
// ---------- recorded score ----------
// Two loops of identical length and tempo (living = clean, spirit = same music through heavy reverb) play
// together; only one is audible. Crossing realms crossfades (equal power) to the other at the SAME position.
// The short "world switch" whoosh starts SWAP_LEAD before the fade so its peak lands on the switch.
const AUDIO = { swap: 'audio/sfx_world_switch.ogg' };
// One clean/spirit pair per mode. Overtime has its own score; Night Shift keeps the original. Pairs are built on demand and kept, so
// switching back never rewires an element (a media element can only feed one source node).
const SCORES = {
  night: { clean: 'audio/melodic_clean_loop.ogg', spirit: 'audio/melodic_spirit_reverb_loop.ogg' },
  overtime: { clean: 'audio/overtime_clean_loop.ogg', spirit: 'audio/overtime_spirit_reverb_loop.ogg' },
};
// Title / mode-select theme: a single looping track (minimal melody), separate from the in-run score.
const TITLE_SRC = 'audio/title_minimal_melody_loop.ogg';
let titleEl = null, titleTimer = null, titleHold = false;   // titleHold: keep the title theme up until the run score is ready
// Buffer the title theme as soon as the script runs, before any click and without an AudioContext.
function bareLoop(src) {
  const el = new Audio(); el.loop = true; el.preload = 'auto'; el.src = src; el.load();
  return el;
}
try { titleEl = bareLoop(TITLE_SRC); } catch (e) { titleEl = null; }
function ensureTitle() {
  if (!ensure()) return false;
  if (!titleEl) { try { titleEl = bareLoop(TITLE_SRC); } catch (e) { titleEl = null; } }
  if (!titleEl || titleEl._wired) return !!titleEl;
  try {
    ctx.createMediaElementSource(titleEl).connect(titleG);
    titleEl._wired = true;
  } catch (e) { titleEl = null; }
  return !!titleEl;
}
function applyTheme() {
  if (!ctx || !ensureTitle()) return;
  clearTimeout(titleTimer); titleTimer = null;
  if (titleWanted || titleHold) {
    const kick = () => { titleEl.play().catch(() => {}); };
    kick();
    if (titleEl.readyState < 2) titleEl.addEventListener('canplay', kick, { once: true });
  } else titleTimer = setTimeout(() => { if (!titleWanted && titleEl) titleEl.pause(); }, 450);
  applyVolumes();
}
// On-demand loops that take over from the run score: the boss theme and the story-scene chiptune. Never preloaded with the page;
// warm() starts the download while the player is busy, and start/stop only fade buses, so switching is smooth.
const TRACKS = { boss: 'audio/boss_theme_loop.ogg', scene: 'audio/story_chiptune.ogg' };
const trk = {};
function trackEl(name) { if (!trk[name]) { try { trk[name] = { el: bareLoop(TRACKS[name]), wired: false }; } catch (e) { return null; } } return trk[name]; }
function playTrack(name, restart) {
  const t = trackEl(name); if (!t || !ensure()) return;
  if (!t.wired) { try { ctx.createMediaElementSource(t.el).connect(name === 'boss' ? bossG : sceneG); t.wired = true; } catch (e) { return; } }
  clearTimeout(t.timer);
  const bus = name === 'boss' ? bossG : sceneG;
  if (restart && (t.el.paused || bus.gain.value < 0.05)) { try { t.el.currentTime = 0; } catch (e) {} }   // never jump the position of a track that is audible
  const kick = () => t.el.play().catch(() => {});
  kick(); if (t.el.readyState < 2) t.el.addEventListener('canplay', kick, { once: true });
}
function stopTrack(name) {
  const t = trk[name]; if (!t) return;
  clearTimeout(t.timer); t.timer = setTimeout(() => { if (!(name === 'boss' ? bossOn : sceneOn)) t.el.pause(); }, XFADE_MUSIC * 1000 + 300);
}
const SWAP_LEAD = 0.27, XFADE = 0.25, MAX_DRIFT = 0.03;
let loops = null, loopsFailed = false, loopRealm = 0, swapBuf = null, pauseTimer = null;
let loopEls = null, scoreId = 'night';
const scoreSaved = {};     // id -> { loopEls, loops, failed } for every score that is not the active one
const loopsUsable = () => !!loops && !loopsFailed;
function buildEls(id) {
  const els = {};
  for (const k of ['clean', 'spirit']) {
    const el = bareLoop(SCORES[id][k]);
    el.addEventListener('error', () => {
      // A dropped connection mid-stream is an 'error' too. Reload the file a few times before giving the score up for the synth fallback.
      if ((el._retries = (el._retries || 0) + 1) <= 3) {
        setTimeout(() => {
          try {
            const partner = els[k === 'clean' ? 'spirit' : 'clean'];
            el.load();
            el.addEventListener('canplay', () => { try { if (partner && !partner.paused) el.currentTime = partner.currentTime; } catch (e) {} if (musicOn && scoreId === id) el.play().catch(() => {}); }, { once: true });
          } catch (e) {}
        }, 400 * el._retries);
        return;
      }
      if (scoreId === id) { loopsFailed = true; if (musicOn && !musicTimer) musicTimer = setInterval(musicTick, 230); } else if (scoreSaved[id]) scoreSaved[id].failed = true;
    });
    els[k] = el;
  }
  return els;
}
function warmLoops() {
  if (loopEls) return;
  try { loopEls = buildEls(scoreId); } catch (e) { loopEls = null; loopsFailed = true; }
}
// Start fetching another mode's score without switching to it.
function warmScore(id) {
  if (!SCORES[id] || id === scoreId) { if (id === scoreId) warmLoops(); return; }
  if (scoreSaved[id]?.loopEls) return;
  try { scoreSaved[id] = { loopEls: buildEls(id), loops: null, failed: false }; } catch (e) { scoreSaved[id] = { loopEls: null, loops: null, failed: true }; }
}
// Make `id` the score that music() plays. The outgoing pair is paused at once (it is not audible: a run is starting).
function useScore(id) {
  if (!SCORES[id] || id === scoreId) return;
  clearTimeout(pauseTimer); pauseTimer = null;
  if (loops) for (const k in loops) { try { loops[k].el.pause(); } catch (e) {} }
  scoreSaved[scoreId] = { loopEls, loops, failed: loopsFailed };
  const next = scoreSaved[id] || { loopEls: null, loops: null, failed: false };
  delete scoreSaved[id];
  scoreId = id; loopEls = next.loopEls; loops = next.loops; loopsFailed = next.failed; loopRealm = 0;
}
// Enough buffered to play the file through. Resolves on error or after the cap so LOADING cannot stick.
function whenBuffered(el, ms = 20000, onP = () => {}) {
  if (!el || el.readyState >= 4) { onP(1); return Promise.resolve(); }
  return new Promise(resolve => {
    const done = () => { clearTimeout(t); onP(1); resolve(); };
    const seen = () => { try { const d = el.duration; if (d > 0 && isFinite(d) && el.buffered.length) onP(el.buffered.end(el.buffered.length - 1) / d); } catch (e) {} };
    el.addEventListener('progress', seen);
    el.addEventListener('canplaythrough', done, { once: true });
    el.addEventListener('error', done, { once: true });
    const t = setTimeout(done, ms);
  });
}

function ensureLoops() {
  if (loops || loopsFailed || !ensure()) return loopsUsable();
  warmLoops();
  if (!loopEls) return false;
  try {
    loops = {};
    for (const k of ['clean', 'spirit']) {
      const el = loopEls[k];
      const g = ctx.createGain(); g.gain.value = (k === 'clean') ? 1 : 0;
      ctx.createMediaElementSource(el).connect(g); g.connect(gameG);
      loops[k] = { el, g };
    }
    fetch(AUDIO.swap).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(buf => { swapBuf = buf; }).catch(() => {});
  } catch (e) { loops = null; loopsFailed = true; }
  return loopsUsable();
}
function startLoops() {
  if (!ensureLoops()) return;
  clearTimeout(pauseTimer); pauseTimer = null;
  const wasPlaying = !loops.clean.el.paused;
  loopRealm = 0;
  for (const k of ['clean', 'spirit']) {
    const { el, g } = loops[k];
    g.gain.cancelScheduledValues(ctx.currentTime); g.gain.value = (k === 'clean') ? 1 : 0;
    if (!wasPlaying) { try { el.currentTime = 0; } catch (e) {} }
    el.play().catch(() => {});
  }
}
function stopLoops() {      // after the music bus has faded out
  if (!loops) return;
  clearTimeout(pauseTimer);
  pauseTimer = setTimeout(() => { if (!musicOn) for (const k in loops) loops[k].el.pause(); }, 300);
}
const FADE_OUT = Float32Array.from({ length: 16 }, (_, i) => Math.cos(i / 15 * Math.PI / 2));
const FADE_IN = Float32Array.from({ length: 16 }, (_, i) => Math.sin(i / 15 * Math.PI / 2));
function fadeLoops(realm, delay = 0) {
  if (!loopsUsable() || realm === loopRealm) return;
  loopRealm = realm;
  const from = realm ? loops.clean : loops.spirit, to = realm ? loops.spirit : loops.clean;
  // keep the incoming loop on the same bar as the outgoing one
  try { if (Math.abs(to.el.currentTime - from.el.currentTime) > MAX_DRIFT) to.el.currentTime = from.el.currentTime; } catch (e) {}
  // Not at `now`: the hold event cancelAndHoldAtTime leaves there would overlap the new curve, and a second dash in the same audio
  // instant used to throw out of cross() (and so out of the game loop). Audio must never be able to break a dash, so it is also guarded.
  const t = ctx.currentTime + Math.max(delay, 0.01);
  try {
    for (const [x, curve] of [[from, FADE_OUT], [to, FADE_IN]]) {
      const gp = x.g.gain;
      if (gp.cancelAndHoldAtTime) gp.cancelAndHoldAtTime(ctx.currentTime); else gp.cancelScheduledValues(ctx.currentTime);
      gp.setValueCurveAtTime(curve, t, XFADE);
    }
  } catch (e) {}
}
// Safety net for the score cutting out mid-run. The browser can pause a loop element behind our back (media keys, a call, a refused play(),
// a throttled tab) or suspend the AudioContext, and nothing here would ever start it again. Once a second, put back whatever should be playing.
function revive() {
  if (!ctx || document.hidden) return;
  if (ctx.state !== 'running') { ctx.resume().catch(() => {}); return; }
  if (muted || !musicOn) return;
  const kick = el => { if (el && (el.paused || el.ended)) el.play().catch(() => {}); };
  if (loopsUsable()) {
    for (const k of ['clean', 'spirit']) {
      const el = loops[k].el, other = loops[k === 'clean' ? 'spirit' : 'clean'].el;
      if (el.paused || el.ended) { try { if (!other.paused) el.currentTime = other.currentTime; } catch (e) {} kick(el); }
    }
  }
  if (bossOn) kick(trk.boss && trk.boss.el);
  if (sceneOn) kick(trk.scene && trk.scene.el);
}
setInterval(revive, 1000);
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22];
const note = (root, i) => root * Math.pow(2, SCALE[i % SCALE.length] / 12 + Math.floor(i / SCALE.length));
let step = 0;
function musicTick() {
  if (!musicOn || muted || musicVol <= 0.001 || loopsUsable()) return;   // synth is only the fallback
  const bass = [110, 110, 98, 103.8][Math.floor(step / 8) % 4];
  if (step % 8 === 0) tone(bass / 2, 1.6, { type: 'triangle', vol: 0.22, dest: gameG, attack: 0.05 });
  if (step % 2 === 0 && fx() < 0.6) tone(note(bass * 2, [0, 2, 4, 3, 5, 4, 2, 1][step % 8]), 0.5, { type: 'triangle', vol: 0.07, dest: gameG, attack: 0.01 });
  if (step % 4 === 2) noise(0.05, { vol: 0.03, f0: 6000, f1: 7000, q: 3, dest: gameG });
  step++;
}
// ---------- scene ambience ----------
// Synthesized beds that run under the looping story backdrops (story.js): filtered-noise layers with slow swells, plus little random
// events (drips, crackles, thunder). No samples, so nothing to download or license. Ambience.start(name) fades one in; stop() fades it out.
let nbuf = null;
const noiseLoop = () => {
  if (nbuf) return nbuf;
  const n = ctx.sampleRate * 3; nbuf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = nbuf.getChannelData(0); let b = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = (w * 0.6 + b * 6) * 0.5; }   // white with a little brown in it
  return nbuf;
};
const AMB = {
  // each: layers [{ type, f, q, vol, lfo, depth }], events: [[fn, minMs, maxMs]], loopMs, onLoop(out)
  rain: {
    layers: [{ type: 'bandpass', f: 5200, q: 0.35, vol: 0.075 }, { type: 'bandpass', f: 1900, q: 0.5, vol: 0.05 }, { type: 'lowpass', f: 240, q: 0.7, vol: 0.05, lfo: 0.08, depth: 0.5 }],
    events: [[out => noise(0.05, { vol: 0.05, f0: 3400, f1: 1800, q: 4, dest: out }), 180, 900]],
    loopMs: 6000,                       // the lightning in grave-loop strikes at 2.0 s, 2.17 s and (fainter) 4.35 s of its 6 s loop
    onLoop: out => {
      noise(0.1, { vol: 0.07, f0: 1800, f1: 400, q: 1, delay: 2.0, dest: out });          // the double strike: a sharp crack, then the roll
      thunder(out, 2.8, 3.4, 0.2);
      noise(0.08, { vol: 0.03, f0: 1600, f1: 500, q: 1, delay: 4.35, dest: out });         // the fainter one
      thunder(out, 5.2, 1.7, 0.08);
    },
  },
  hall: {
    layers: [{ type: 'bandpass', f: 520, q: 0.9, vol: 0.055, lfo: 0.11, depth: 0.8 }, { type: 'bandpass', f: 1500, q: 7, vol: 0.012, lfo: 0.07, depth: 0.9 }, { type: 'lowpass', f: 140, q: 0.7, vol: 0.05, lfo: 0.05, depth: 0.4 }],
    drones: [[55, 0.028], [82.4, 0.012]],
    events: [[out => { tone(1100 + Math.random() * 500, 0.9, { type: 'sine', vol: 0.012, slide: 0.7, dest: out }); }, 2500, 7000]],
  },
  hall_calm: {
    layers: [{ type: 'bandpass', f: 460, q: 0.9, vol: 0.03, lfo: 0.09, depth: 0.8 }, { type: 'lowpass', f: 130, q: 0.7, vol: 0.035, lfo: 0.05, depth: 0.4 }],
    drones: [[55, 0.02], [110, 0.006]],
    events: [],
  },
  draft: {
    layers: [{ type: 'lowpass', f: 260, q: 0.8, vol: 0.075, lfo: 0.2, depth: 0.6 }, { type: 'bandpass', f: 700, q: 2, vol: 0.02, lfo: 0.13, depth: 0.9 }],
    events: [
      [out => noise(0.025 + Math.random() * 0.03, { vol: 0.03, f0: 4000 + Math.random() * 2000, f1: 2500, q: 1.5, dest: out }), 60, 420],     // torch crackle
      [out => { const f = 1200 + Math.random() * 500; for (let k = 0; k < 3; k++) tone(f, 0.12, { type: 'sine', vol: 0.045 / (1 + k * 1.6), slide: 0.6, delay: k * 0.28, dest: out }); }, 2600, 6200],   // drip, echoing down the stair
    ],
  },
  candles: {
    layers: [{ type: 'bandpass', f: 420, q: 0.8, vol: 0.035, lfo: 0.09, depth: 0.7 }, { type: 'lowpass', f: 200, q: 0.7, vol: 0.02, lfo: 0.06, depth: 0.5 }],
    events: [[out => noise(0.02 + Math.random() * 0.02, { vol: 0.016, f0: 3800, f1: 2200, q: 2, dest: out }), 150, 800],
             [out => tone(2400 + Math.random() * 900, 0.5, { type: 'sine', vol: 0.006, slide: 0.98, dest: out }), 3500, 9000]],      // a faint high shimmer
  },
};
function thunder(out, delay, dur, vol) {                          // low rolling rumble that swells, then trails off
  if (!ctx) return;
  const t = ctx.currentTime + delay, s = ctx.createBufferSource(); s.buffer = noiseLoop();
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(70, t + dur); f.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + dur + 0.1);
}
let amb = null;
const Ambience = {
  start(name) {
    const def = AMB[name]; if (!def || !ensure()) return;
    this.stop(true);
    const out = ctx.createGain(); out.gain.setValueAtTime(0, ctx.currentTime); out.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.4); out.connect(sfxGain);
    const nodes = [], timers = [];
    for (const L of def.layers) {
      const s = ctx.createBufferSource(); s.buffer = noiseLoop(); s.loop = true; s.playbackRate.value = 0.9 + Math.random() * 0.2;
      const flt = ctx.createBiquadFilter(); flt.type = L.type; flt.frequency.value = L.f; flt.Q.value = L.q;
      const g = ctx.createGain(); g.gain.value = L.vol;
      if (L.lfo) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = L.lfo; og.gain.value = L.vol * L.depth; o.connect(og); og.connect(g.gain); o.start(); nodes.push(o); }
      s.connect(flt); flt.connect(g); g.connect(out); s.start(0, Math.random() * 2); nodes.push(s);
    }
    for (const [f, v] of def.drones || []) {
      const o = ctx.createOscillator(), g = ctx.createGain(), lf = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = v; lf.frequency.value = 0.06 + Math.random() * 0.05; lg.gain.value = v * 0.5;
      lf.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(out); o.start(); lf.start(); nodes.push(o, lf);
    }
    const run = ([fn, lo, hi]) => { const tick = () => { if (!muted) fn(out); timers.push(setTimeout(tick, lo + Math.random() * (hi - lo))); }; timers.push(setTimeout(tick, lo * Math.random())); };
    (def.events || []).forEach(run);
    if (def.onLoop) { const go = () => { if (!muted) def.onLoop(out); timers.push(setTimeout(go, def.loopMs)); }; go(); }
    amb = { out, nodes, timers };
  },
  stop(now = false) {
    if (!amb || !ctx) return;
    const { out, nodes, timers } = amb; amb = null;
    timers.forEach(clearTimeout);
    const t = ctx.currentTime, fade = now ? 0.05 : 0.7;
    out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0, t + fade);
    setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); try { out.disconnect(); } catch (e) {} }, fade * 1000 + 100);
  },
};
export const Sfx = {
  // Called while LOADING is up, in parallel with the models. Title theme and both run loops
  // have to be buffered before the title screen is shown.
  preloadMusic(onProgress = () => {}) {
    warmLoops();
    const els = [titleEl, loopEls && loopEls.clean, loopEls && loopEls.spirit].filter(Boolean);
    const fr = els.map(() => 0);
    return Promise.all(els.map((el, i) => whenBuffered(el, 20000, f => { fr[i] = Math.max(fr[i], f); onProgress(fr.reduce((a, b) => a + b, 0) / els.length); })));
  },
  // first user gesture: wake the audio context and start fetching the music so a run can start instantly
  unlock() {
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
    ensureTitle();                                   // title first, so it starts fast; then the run score
    if (titleEl && titleEl.readyState < 3) titleEl.addEventListener('canplay', ensureLoops, { once: true });
    setTimeout(ensureLoops, 2500);
    if (titleEl && titleEl.readyState >= 3) ensureLoops();
    if (titleWanted && titleEl && titleEl.paused) applyTheme();
  },
  // title / mode select theme on or off (the in-run score is music())
  // Leaving the title for a run: if the run score is still buffering, the title theme stays until it can play,
  // so there's never silence between the menu and the game.
  theme(on) {
    titleWanted = !!on;
    if (!on && musicOn && loops && !loopsFailed) {
      const ready = () => loops.clean.el.readyState >= 3;     // the living loop is the one heard first
      if (!ready()) {
        titleHold = true;
        const release = () => { if (!titleHold || !ready()) return; titleHold = false; applyTheme(); };
        loops.clean.el.addEventListener('canplay', release);
        setTimeout(() => { titleHold = false; applyTheme(); }, 3000);
      }
    }
    if (on) titleHold = false;
    if (ctx) { applyTheme(); applyVolumes(); }
  },
  start() { this.unlock(); applyVolumes(); },
  getVolumes() { return { sfx: sfxVol, music: musicVol, muted }; },
  setSfxVolume(v) { sfxVol = clamp01(v); applyVolumes(); saveSettings(); },
  setMusicVolume(v) { musicVol = clamp01(v); applyVolumes(); saveSettings(); },
  toggleMute() {
    muted = !muted;
    applyVolumes();
    saveSettings();
    muteListeners.forEach(f => f(muted));
  },
  isMuted() { return muted; },
  onMute(f) { muteListeners.push(f); f(muted); },     // called now and on every change (the on-screen "sound is off" icon)
  score(id) { useScore(id); },                  // which mode's run score music() plays (call before music(true))
  warmScore(id) { warmScore(id); },             // begin downloading another mode's score while the player is on a menu
  music(on) {
    if (!ensure()) return;
    musicOn = on; bossOn = false; sceneOn = false; stopTrack('boss'); stopTrack('scene');
    applyVolumes();
    if (on) {
      startLoops();
      if (!loopsUsable() && !musicTimer) musicTimer = setInterval(musicTick, 230);
    } else stopLoops();
  },
  // The boss theme (a single loop; the run score steps aside while it plays) and the story-scene chiptune (continues where it left off, restart=true
  // for the intro). Both only fade buses, and stop their element once silent.
  musicState() { return { run: musicOn, scene: sceneOn, boss: bossOn }; },        // test hook
  warm(name) { if (!trk[name] && TRACKS[name]) trackEl(name); },
  bossMusic(on, restart = false) {
    if (on === bossOn && !restart) return;
    bossOn = on; if (on) playTrack('boss', true); else stopTrack('boss');
    if (ctx) applyVolumes();
  },
  sceneMusic(on, restart = false) {
    if (on === sceneOn && !restart) return;
    sceneOn = on; if (on) playTrack('scene', restart); else stopTrack('scene');
    if (ctx) applyVolumes();
  },
  // crossing realms: the whoosh, then the score swaps living <-> spirit
  cross(realm) {
    if (swapBuf && ensure() && !muted) {
      const src = ctx.createBufferSource(); src.buffer = swapBuf; src.connect(sfxGain); src.start();
      fadeLoops(realm, SWAP_LEAD);
      return;
    }
    noise(0.22, { vol: 0.28, f0: realm ? 600 : 2200, f1: realm ? 3200 : 500, q: 2 });
    tone(realm ? 330 : 440, 0.18, { type: 'sine', vol: 0.12, slide: realm ? 1.5 : 0.66 });
    fadeLoops(realm);
  },
  // test/debug hook
  audioState() { return { ctx: ctx ? [ctx.state, +ctx.currentTime.toFixed(2)] : null, g: ctx ? [musicGain.gain.value, gameG.gain.value, titleG.gain.value] : null, buses: ctx ? { game: gameG.gain.value, title: titleG.gain.value, scene: sceneG.gain.value, boss: bossG.gain.value } : null, els: { scene: trk.scene ? !trk.scene.el.paused : false, boss: trk.boss ? !trk.boss.el.paused : false }, title: titleEl ? !titleEl.paused : false, loops: loopsUsable(), failed: loopsFailed, realm: loopRealm, score: scoreId, swapReady: !!swapBuf, playing: !!loops && !loops.clean.el.paused, t: loops ? [loops.clean.el.currentTime, loops.spirit.el.currentTime] : null, gain: loops ? [loops.clean.g.gain.value, loops.spirit.g.gain.value] : null }; },
  banish(combo) {
    const base = 523.25;
    tone(note(base, combo - 1), 0.25, { type: 'square', vol: 0.09 });
    tone(note(base, combo + 1), 0.3, { type: 'triangle', vol: 0.1, delay: 0.05 });
    noise(0.12, { vol: 0.12, f0: 4000, f1: 9000, q: 1 });
  },
  ambience(name) { this.unlock(); Ambience.start(name); },        // looping scene bed (rain, hall wind, ...): see AMB
  ambienceStop() { Ambience.stop(); },
  hit() { tone(140, 0.3, { type: 'sawtooth', vol: 0.2, slide: 0.4 }); noise(0.25, { vol: 0.25, f0: 300, f1: 100, q: 0.8 }); },
  blip(up = true) { this.unlock(); tone(up ? 784 : 659, 0.06, { type: 'square', vol: 0.045 }); },   // menu move
  deny() { this.unlock(); tone(180, 0.12, { type: 'square', vol: 0.06, slide: 0.8 }); },              // locked option
  pickup() { tone(660, 0.09, { type: 'triangle', vol: 0.08 }); tone(990, 0.14, { type: 'triangle', vol: 0.07, delay: 0.06 }); },        // world pickup collected
  drop() { tone(300, 0.12, { type: 'sine', vol: 0.09, slide: 0.6 }); noise(0.08, { vol: 0.06, f0: 1200, f1: 400 }); },                    // lantern / book set down
  pop() { noise(0.14, { vol: 0.16, f0: 3200, f1: 1400, q: 2 }); tone(880, 0.1, { type: 'sine', vol: 0.08, slide: 0.5 }); },                // bubble bursts
  pulse() { tone(140, 0.35, { type: 'sine', vol: 0.12, slide: 0.5 }); noise(0.2, { vol: 0.1, f0: 600, f1: 200, q: 0.8 }); },               // spellbook knockback
  toll() { tone(196, 0.9, { type: 'sine', vol: 0.11 }); tone(392 * 1.19, 0.6, { type: 'triangle', vol: 0.05 }); },   // Bell Imp shockwave
  crack() { noise(0.18, { vol: 0.2, f0: 2600, f1: 700, q: 1.2 }); tone(330, 0.12, { type: 'square', vol: 0.05, slide: 0.6 }); }, // choir skulls scatter
  zap() { tone(900, 0.18, { type: 'square', vol: 0.04, slide: 0.35 }); },
  win() { [0, 2, 4, 5, 7].forEach((n, i) => tone(note(392, n), 0.5, { type: 'triangle', vol: 0.12, delay: i * 0.12 })); },
  lose() { [4, 3, 1, 0].forEach((n, i) => tone(note(196, n), 0.6, { type: 'triangle', vol: 0.12, delay: i * 0.18 })); },
};
