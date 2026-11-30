// Narrative breaks: short scripted scenes (src/story.json) shown in a textbox with the Caretaker's avatar.
// A scene freezes the game (state 'story') and then calls onDone, so it can sit between any two stage changes.
//   playScene(id, onDone)  -> true if a scene is now showing, false if it was skipped (unknown id, story off, unattended run);
//                             onDone always runs exactly once, immediately when the scene doesn't show.
// A scene may be a "bark": a quick one-line aside that moves on by itself (compact box, no skip button) - the Warden's phase changes.
// A scene is either a list of lines, or { clip, fadeIn, fadeOut, lines:[{at,to,mood,text}] }: with a clip the scene is a cutscene
// (cutscene.js) and the lines are drawn over the video at their timestamps; when the clip is missing, off, or won't load, the same
// lines play here as an ordinary textbox over the new stage.
// A scene with { loop, ambience, lines } is an ordinary textbox scene over a looping WebP backdrop (sceneloop.js) with a synthesized ambience bed
// (Sfx.ambience); both run until the last line is dismissed, so they last as long as the player takes to read. A line may carry its own
// "loop" (a cut to another picture, e.g. to whoever is speaking) and "music": "boss" (the chiptune gives way to the boss theme from that line on).
// Controls: any key / click / tap finishes the current line, then advances. Esc or SKIP ends the whole scene.
import { S } from './state.js';
import { hud } from './hud.js';
import { Sfx } from './sfx.js';
import { emitEvent } from './sim/events.js';
import { boxHTML, paintBox, lineText, lineSpeed, lineSfx, speakerOf } from './textbox.js';
import { playCutscene, cutsceneActive, prefetchCutscene } from './cutscene.js';
import { showLoop, hideLoop, prefetchLoop, loopShown } from './sceneloop.js';
import data from './story.json';

const CPS = 42;                 // typewriter speed, characters per second
const HOLD = 1.3;               // barks ("bark": true scenes) hold a finished line this long, then advance on their own
const MIN_LINE_AGE = 0.18;      // a finished line can't be advanced for this long, so a mashed key can't skip a line unread
const KEY = 'gs.story';

let scene = null, curDef = null, id = '', ambient = '', sceneTune = false, bossTune = false, holding = false, idx = 0, shown = 0, age = 0, finish = null, off = false, bark = false;
try { off = localStorage.getItem(KEY) === '0'; } catch { /* storage blocked: story stays on */ }

hud.story.addEventListener('click', () => advanceStory());       // desktop mouse; touch is handled in input.js
export const storyOn = () => !off;
export function setStoryOn(on) { off = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* ignore */ } }
export const storyActive = () => !!scene;
export const storyInfo = () => scene ? { id, loop: loopShown(), ambience: ambient, line: idx, of: scene.length, shown, full: shown >= text().length, mood: scene[idx].mood ?? null } : null;

const line = () => scene[idx];
const speaker = () => speakerOf(line());
const text = () => lineText(line());

// Show a scene picture; the text waits behind the LOADING screen until it is ready (or has failed).
function pictureFor(name, sceneId) {
  return showLoop(name,
    () => { if (id === sceneId) { holding = false; if (curDef?.ambience && !ambient) { ambient = curDef.ambience; Sfx.ambience(ambient); } } },
    () => { if (id === sceneId) holding = false; });
}
function lineExtras() {                                                  // per-line picture cut and music cue
  const L = line();
  if (curDef?.loop && L.loop && L.loop !== loopShown()) holding = pictureFor(L.loop, id);
  if (L.music === 'boss' && !bossTune) { Sfx.sceneMusic(false); sceneTune = false; Sfx.bossMusic(true, true); bossTune = true; }
}
function renderLine() {
  shown = 0; age = 0; if (curDef) lineExtras();
  hud.story.innerHTML = boxHTML(line(), { cine: bark });
  lineSfx(line());
  hud.story.querySelector('.st-skip')?.addEventListener('click', e => { e.stopPropagation(); skipScene(); });
}
const paint = () => paintBox(hud.story, line(), shown);

function end() {
  const cb = finish, was = id;
  const startBoss = !bossTune && Sfx.musicState().boss && was.startsWith('after:');   // the fight's theme was waiting silently: start it from the top
  scene = null; curDef = null; finish = null; id = ''; bark = false; holding = false;
  hideLoop(); if (ambient) { Sfx.ambienceStop(); ambient = ''; }
  if (sceneTune) { Sfx.sceneMusic(false); sceneTune = false; }
  if (startBoss) Sfx.bossMusic(true, true);
  bossTune = false;
  hud.story.classList.remove('show'); hud.story.innerHTML = ''; document.body.classList.remove('storying');
  if (S.state === 'story') S.state = 'playing';
  emitEvent('story_ended', { id: was });
  cb?.();
}

// Warm the cache for a scene's clip (if it has one) while the player is busy, so it can start instantly.
export const prefetchScene = sceneId => { const d = data.scenes[sceneId]; if (d && !Array.isArray(d)) { prefetchCutscene(d.clip); prefetchLoop(d.loop); if (d.clip || d.loop) Sfx.warm('scene'); for (const l of d.lines ?? []) prefetchLoop(l.loop); } };
const asScene = def => Array.isArray(def) ? { lines: def } : def;
function showBox(lines, sceneId, onDone, isBark = false, def = null) {
  scene = lines; bark = isBark; id = sceneId; idx = 0; finish = onDone ?? null;
  S.state = 'story';
  hud.story.classList.add('show'); document.body.classList.add('storying');
  if (def?.loop || def?.clip) { Sfx.sceneMusic(true); sceneTune = true; }                 // the chiptune plays under every scene that has a picture
  holding = false; curDef = def; bossTune = false;
  if (def?.loop) holding = pictureFor(def.loop, sceneId);
  renderLine(); paint();
  emitEvent('story_started', { id: sceneId, lines: lines.length });
}
// Test hook: show a scene made of the given lines (so tests of the textbox do not depend on the real script).
export function playLines(lines, onDone) { if (!scene && !cutsceneActive()) showBox(lines, 'adhoc', onDone, false, null); }
export function playScene(sceneId, onDone) {
  const def = data.scenes[sceneId] && asScene(data.scenes[sceneId]), lines = def?.lines;
  // Unattended runs (bots, replays) skip scenes just like tutorial tips.
  if (!lines?.length || off || S.botInput || S.botAim || scene || cutsceneActive()) { onDone?.(); return false; }
  if (def.clip && playCutscene(sceneId, def, played => { if (played) { Sfx.sceneMusic(false); onDone?.(); } else showBox(lines, sceneId, onDone, !!def.bark, def); })) { Sfx.sceneMusic(true, true); return true; }   // the intro's tune starts from the top
  showBox(lines, sceneId, onDone, !!def.bark, def);
  return true;
}

// Called every simulation step while state is 'story'.
export function tickStory(dt) {
  if (!scene || holding) return;
  age += dt;
  const n = text().length;
  if (shown < n) {
    const next = Math.min(n, Math.floor(age * CPS * lineSpeed(line())));
    if (next !== shown) {
      shown = next; paint();
      if (shown % 3 === 0 && speaker().avatar) Sfx.blip(shown % 6 === 0);
    }
  } else if (bark && age >= n / (CPS * lineSpeed(line())) + (line().hold ?? HOLD)) {     // a bark moves on by itself
    if (idx >= scene.length - 1) end(); else { idx++; renderLine(); age = 0; paint(); }
  }
}

// Advance: finish typing the current line, or move to the next one (ending the scene after the last).
export function advanceStory() {
  if (!scene) return false;
  if (holding) return true;                                              // nothing to skip yet: the picture is still loading
  const n = text().length;
  if (shown < n) { shown = n; age = Math.max(age, n / (CPS * lineSpeed(line()))); paint(); return true; }
  if (age - n / (CPS * lineSpeed(line())) < MIN_LINE_AGE) return true;
  if (idx >= scene.length - 1) { end(); return true; }
  idx++; renderLine(); age = 0; paint();
  return true;
}
export function skipScene() { if (scene) end(); }

export function storyKey(code) {
  if (code === 'Escape') skipScene();
  else advanceStory();
}
