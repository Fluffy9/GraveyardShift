// Night Shift campaign flow: six courts in order, the relic choice after each, the proximity exit, retries from a
// court's entry snapshot, and the HUD line. What happens *inside* a court lives in one module per level kind
// (src/campaign/<kind>.js), each with the same shape:
//   init(lv)          set the court up (spawns, timers)
//   clear()           drop its state (called for every kind on every level change)
//   tick(dt)          -> 'clear' | 'lose' | 'hurt' | null
//   hudLine(lv, c)    the line under the clock
//   snapshot()        fields merged into snapshot() for tests and the bot
import { TUNING as T } from './tuning.js';
import { S, world } from './state.js';
import { scene } from './render.js';
import { removeEnemy } from './entities.js';
import { resetDirector } from './director.js';
import { emitEvent } from './sim/events.js';
import { setOverlay, updateHud, setHudLine } from './hud.js';
import { copy } from './copy.js';
import { LEVELS } from './levels/registry.js';
import { setStage, stageLevel } from './stage.js';
import { showSet } from './sets.js';
import { loot, giveBubble, snapshotLoot, restoreLoot, clearLootField } from './loot.js';
import { playScene, prefetchScene } from './story.js';
import { Sfx } from './sfx.js';
import { campaign, level } from './campaign/state.js';
import * as rounds from './campaign/rounds.js';
import * as wards from './campaign/wards.js';
import * as souls from './campaign/souls.js';
import * as boss from './campaign/boss.js';
import { dashCdMul, dashDistMul } from './ot/director.js';

export { campaign };
export { onBanish, onDamaged, speedBonus } from './campaign/souls.js';
export { driveWard } from './campaign/wards.js';
export { bossHit, bossIntangible, popDecoy, sweepAngle } from './campaign/boss.js';
export { gearHooks } from './campaign/gears.js';

const KINDS = { rounds, wards, souls, boss };
const kind = lv => KINDS[lv.kind];

const RELICS = [
  { id: 'watch', name: () => copy.campaign.watch, desc: () => copy.campaign.watchDesc },
  { id: 'key', name: () => copy.campaign.key, desc: () => copy.campaign.keyDesc },
  { id: 'flowers', name: () => copy.campaign.flowers, desc: () => copy.campaign.flowersDesc },
];

// Dash multipliers from relics and Fleet Foot.
export const cdMul = () => (campaign.relics.includes('watch') ? T.campaign.relicWatch : 1) * (loot.swift > 0 ? T.items.swift.cd : 1) * dashCdMul();
export const distMul = () => (campaign.relics.includes('key') ? T.campaign.relicKey : 1) * (loot.swift > 0 ? T.items.swift.dist : 1) * dashDistMul();

const inExit = () => {
  const e = level()?.exit; if (!e || campaign.phase !== 'exit') return false;
  return Math.hypot(S.pos.x - e[0], S.pos.y - e[1]) <= T.campaign.exitRadius;
};

function clearWorld() {
  [...world.enemies].forEach(removeEnemy);
  for (const p of world.projectiles) scene.remove(p.node);
  world.projectiles = [];
  for (const k of Object.values(KINDS)) k.clear();
}

function enterLevel(saveEntry = true) {
  const lv = level();
  campaign.level = lv; campaign.phase = 'play'; campaign.armed = false; campaign.t = 0; campaign.pending = null; campaign.holding = false;
  setStage(lv); clearWorld(); clearLootField();
  S.realm = 0; S.combo = 0; S.comboTimer = 0; S.dashCd = 0; S.dashRemaining = 0; S.invuln = 0; S.dashHit.clear();
  S.pos.set(lv.start[0], lv.start[1]); S.facing.set(lv.facing[0], lv.facing[1]);
  if (S.state !== 'tutorial') S.state = 'playing';
  resetDirector();
  kind(lv).init(lv);
  if (saveEntry) campaign.entry = { index: campaign.index, hp: S.hp, score: S.score, relics: [...campaign.relics], banished: S.banished, elapsed: S.elapsed, loot: snapshotLoot() };
  showSet(lv.id);
  if (lv.id === 'hollow_grounds') Sfx.warm('boss');   // the Warden's theme, fetched while the player is on the last court before the tower
  prefetchScene('after:' + lv.id);     // the cutscene that ends this stage, fetched while the player is busy
  emitEvent('level_started', { id: lv.id, index: campaign.index + 1 });
}

// `start` (a level index) skips ahead for the ?level= link; the opening cinematic only plays from the first court.
export function beginCampaign(start = 0) {
  campaign.on = true; campaign.index = start; campaign.relics = [];
  S.hp = T.player.maxHp; S.score = 0; S.banished = 0;
  enterLevel(true);
  if (!start) playScene('intro');      // the intro cinematic, or the same lines as a textbox when the clip can't play
}
export function retryLevel() {
  if (!campaign.on || !campaign.entry) return false;
  const e = campaign.entry;
  campaign.index = e.index; campaign.relics = [...e.relics];
  S.hp = e.hp; S.score = e.score; S.banished = e.banished; S.elapsed = e.elapsed ?? 0;   // the chaser speed ramp follows elapsed: a retry must not inherit the failed attempt's clock
  enterLevel(false);
  restoreLoot(e.loot);
  campaign.entry = e;
  return true;
}
export function endCampaign() {
  campaign.on = false; campaign.level = null; campaign.phase = 'play'; campaign.pending = null; campaign.relics = [];
  setStage(null); clearWorld();
  showSet('old_churchyard');
}
// ?level= accepts an id or a 1-based number; -1 when it matches nothing.
export const levelIndex = q => { const n = +q; return Number.isInteger(n) && n >= 1 && n <= LEVELS.length ? n - 1 : LEVELS.findIndex(l => l.id === q); };
export function loadLevel(id) {
  const i = LEVELS.findIndex(l => l.id === id);
  if (i < 0) return false;
  campaign.on = true; campaign.index = i; S.mode = 'night';
  enterLevel(true);
  return true;
}

function finishLevel() {
  emitEvent('level_completed', { id: level().id });
  if (campaign.index >= LEVELS.length - 1) return 'win';
  const left = level().id;
  campaign.index += 1;
  enterLevel(true);
  playScene('after:' + left);          // narrative break: the new court sits frozen behind the textbox
  return null;
}
// A court is done: offer a relic if it gives one (the exit opens after the pick), otherwise move straight on.
const levelCleared = () => (level()?.relic ? (openRelic(), null) : finishLevel());

// ---------- relics ----------
function openRelic() {
  campaign.phase = 'relic'; S.state = 'relic';
  const opts = RELICS.filter(r => r.id === 'flowers' || !campaign.relics.includes(r.id));
  const c = copy.campaign;
  setOverlay(`
    <div class="kit-panel res-panel" role="dialog" aria-label="${c.relicTitle}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${c.relicTitle}</h2><span class="kit-divider"></span></div>
      <div class="res-actions">
        ${opts.map(r => `<button type="button" class="kit-btn" data-relic="${r.id}">${r.name()}<br><span class="tiny">${r.desc()}</span></button>`).join('')}
      </div>
    </div>`, { interactive: true, cls: 'results' });
  document.querySelectorAll('[data-relic]').forEach(b => b.addEventListener('click', () => chooseRelic(b.dataset.relic)));
  emitEvent('relic_offered', { options: opts.map(r => r.id) });
  updateHud();
}
export function chooseRelic(id) {
  if (campaign.phase !== 'relic') return false;
  if (id !== 'flowers' && campaign.relics.includes(id)) return false;
  if (!RELICS.some(r => r.id === id)) return false;
  if (id === 'flowers') { if (!giveBubble()) S.hp = Math.min(T.player.maxHp, S.hp + 1); }   // already bubbled: the flowers mend a heart instead
  else campaign.relics.push(id);
  emitEvent('relic_selected', { id, hp: S.hp });
  campaign.phase = 'exit'; S.state = 'playing';
  setOverlay(null);
  campaign.armed = !inExit();
  emitEvent('exit_unlocked', { level: level().id });
  updateHud();
  return true;
}
export function relicKey(code) {
  if (S.state !== 'relic') return false;
  const opts = [...document.querySelectorAll('[data-relic]')];
  const n = code === 'Digit1' ? 0 : code === 'Digit2' ? 1 : code === 'Digit3' ? 2 : -1;
  if (n >= 0 && opts[n]) return chooseRelic(opts[n].dataset.relic);
  if (code === 'Enter' || code === 'Space') { const b = opts[0]; if (b) return chooseRelic(b.dataset.relic); }
  return false;
}

// ---------- stage geometry ----------
// Geometry of the stage in play: the campaign level, or in Overtime whichever location the rotation has reached.
const stageGeo = () => (campaign.on ? campaign.level : stageLevel());
export function motion() {
  const L = stageGeo();
  return !!(L && (L.portals || L.portalsNS || L.walls || L.solids));
}
export const hasObstacles = () => { const L = stageGeo(); return !!(L && (L.walls || L.solids)); };

// ---------- per tick ----------
// Returns 'win' | 'lose' | 'hurt' | null. Caller applies hurt/finish.
export function tick(dt) {
  if (!campaign.on || S.mode !== 'night' || campaign.phase === 'relic') return null;
  campaign.t += dt;
  if (campaign.pending === 'clear') { campaign.pending = null; return levelCleared(); }
  if (campaign.phase === 'exit') {
    if (!inExit()) campaign.armed = true;
    else if (campaign.armed) return finishLevel();
    return null;
  }
  const lv = level();
  if (!lv) return null;
  const sig = kind(lv).tick(dt);
  if (sig === 'clear') return levelCleared();
  return sig === 'hurt' || sig === 'lose' ? sig : null;
}

// The round director finished the last round of a rounds court.
export function onRoundsCleared() {
  const lv = level();
  if (!campaign.on || !lv?.relic) return 'win';
  openRelic();
  return null;
}

setHudLine(hudLine);
export function hudLine() {
  if (!campaign.on || S.mode !== 'night') return null;
  const lv = level();
  if (!lv) return null;
  if (campaign.phase === 'exit') return copy.campaign.exitHint;
  return kind(lv).hudLine(lv, copy.campaign);
}

export function snapshot() {
  return {
    on: campaign.on, index: campaign.index, phase: campaign.phase, relics: [...campaign.relics],
    level: level()?.id || null, hp: S.hp, score: S.score,
    ...souls.snapshot(), ...boss.snapshot(), ...wards.snapshot(),
  };
}
