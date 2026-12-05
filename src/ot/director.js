// OvertimeDirector: the three-round daily run (BUILD SPEC v0.6). One module owns the run state and the rules; the engine (game.js) calls
// into it at fixed points of every simulation tick and nothing in here knows about the DOM or the UI (those hang off `hooks`).
//   DAILY_BRIEF (ui) -> LOADING -> ROUND_ACTIVE -> INTERMISSION -> ROUND_ACTIVE (x3) -> RESULTS
// Per-tick order (see game.update): pre() spawns, the engine moves / fights, post() collects souls, checks failure and the round clock.
// Objectives reuse the campaign's own structures (campaign.wards, campaign.souls) so pillar bars and soul orbs render unchanged.
import * as THREE from 'three';
import { TUNING as T } from '../tuning.js';
import { S, world } from '../state.js';
import { scene } from '../render.js';
import { PROTOS } from '../assets.js';
import { LEVELS, WARD_SPOTS } from '../levels/registry.js';
import { campaign } from '../campaign/state.js';
import { setStage, blocked } from '../stage.js';
import { showSet } from '../sets.js';
import { setTier } from '../difficulty.js';
import { spawnEnemy, removeEnemy } from '../entities.js';
import { loot, clearLootField, resetLoot, grant } from '../loot.js';
import { createRng } from '../sim/rng.js';
import { emitEvent, on } from '../sim/events.js';
import { BUDGET, DELIVERY_SPOTS, SOUL, WARD, TICKS_PER_SEC, ROUNDS, fnv, utcDate, dailyFor } from './config.js';
import { makeResult, depositQuarters } from './score.js';

const TPS = TICKS_PER_SEC, DT = 1 / TPS;
export const ot = {
  on: false, phase: 'idle',                // idle | loading | round | break | done
  def: null, round: 0, t: 0, active: 0,    // t = ticks in this phase, active = round ticks played in the whole run
  n: 0, wave: 0, nextWave: 0, pursuit: 1, dashesLeft: 0, unused: 0, banked: 0, weighted: 0,
  shrine: 0, shrineT: 0, rounds: [], result: null, hash: 0, log: [], events: [], lastIn: [NaN, NaN], rng: null, replay: false, runId: null, ranked: false, gen: 0,
};
// UI / engine callbacks installed by game.js and ot/ui.js (this file imports neither)
export const hooks = { finish: () => {}, toast: () => {}, popup: () => {}, results: () => {}, restart: null };

const kind = () => ot.def?.objective.kind;
const stageLevel = () => LEVELS.find(l => l.id === ot.def.stageId);
const ov = () => ot.def.roundOverrides[Math.min(ROUNDS - 1, ot.round)];
export const roundSeconds = () => Math.round(ot.def.roundTicks / TPS);

// ---------- dash modifiers (read by campaign.cdMul / distMul) ----------
export const dashCdMul = () => (ot.on && ot.def?.dash ? ot.def.dash.cooldownMul : 1);
export const dashDistMul = () => (ot.on && ot.def?.dash ? ot.def.dash.distMul : 1);
// Running on Empty: a dash with no charge left is rejected (and costs nothing); an accepted one costs a charge, hit or miss.
export const dashAllowed = () => !(ot.on && ot.phase === 'round' && kind() === 'budget' && ot.dashesLeft <= 0);
export const itemsAllowed = () => !ot.on || ot.phase === 'round';
export function dashAccepted() {
  if (!ot.on) return;
  recordDash();
  if (ot.phase === 'round' && kind() === 'budget') ot.dashesLeft = Math.max(0, ot.dashesLeft - 1);
}
export const roundOv = () => ov();

// ---------- run hash and input log (determinism evidence, and the replay the server would verify) ----------
const HASHED = ['enemy_spawned', 'enemy_banished', 'player_damaged', 'dash_started', 'item_used', 'ward_destroyed', 'ot_banked', 'ot_scatter', 'ot_round_started', 'ot_round_ended', 'ot_shot'];
let offs = [];
const stamp = () => ot.n;
function bindHash() {
  offs.forEach(f => f()); offs = [];
  for (const type of HASHED) offs.push(on(type, ev => { ot.hash = fnv(`${type}|${stamp()}|${ev.id ?? ''}|${ev.realm ?? ''}|${ev.combo ?? ''}|${ev.n ?? ''}`, ot.hash); }));
}
// log entry = [tick since run start (breaks included), type, a, b]; pauses are not ticks, so they never appear
export function logInput(type, a, b) { if (ot.on && !ot.replay && ot.phase !== 'idle') ot.log.push([ot.n, type, a, b]); }
// movement: only changes are logged (keyboard gives -1/0/1, touch gives floats; both replay exactly)
export function recordMove(ix, iz) { if (ot.lastIn[0] !== ix || ot.lastIn[1] !== iz) { ot.lastIn = [ix, iz]; logInput('m', ix, iz); } }
export function recordDash() { logInput('d', S.facing.x, S.facing.y); }
export function recordItem(id) { logInput('i', id, 0); }

// ---------- lifecycle ----------
export function beginOvertime(def) {
  ot.gen++;
  setTier(3);                                              // the untouched numbers; scoped modifiers below
  T.player.maxHp = def.hearts;
  const total = Object.values(def.loadout).reduce((a, b) => a + b, 0) * ROUNDS;
  T.items.cap = Math.max(T.items.cap, total);              // the bag holds every unused item of every round
  Object.assign(ot, { on: true, def, phase: 'loading', round: 0, t: 0, n: 0, active: 0, wave: 0, nextWave: 0, pursuit: 1, unused: 0, banked: 0, weighted: 0,
    shrine: 0, shrineT: 0, rounds: [], result: null, hash: 0x811c9dc5, log: [], events: [], lastIn: [NaN, NaN], rng: createRng((def.seed ^ 0x0e71ed) >>> 0), dashesLeft: 0 });
  ot.runId = ot.runId ?? null;
  bindHash();
  const lv = stageLevel();
  setStage(lv); showSet(lv.id);
  campaign.on = false; campaign.level = null; campaign.phase = 'play';
  campaign.wards = kind() === 'wards' ? WARD_SPOTS.map(([x, z], id) => ({ id, x, z, hp: T.campaign.wardHp, alive: true })) : [];
  for (const o of campaign.souls.orbs) scene.remove(o.node);
  campaign.souls = { carried: 0, banked: 0, orbs: [], lock: 0 };
  S.hp = def.hearts; S.score = 0; S.banished = 0; S.maxCombo = 0;
  S.pos.set(lv.start[0], lv.start[1]); S.facing.set(lv.facing[0], lv.facing[1]);
  emitEvent('ot_stage_started', { id: lv.id });
  emitEvent('ot_run_started', { id: def.id, version: def.version, seed: def.seed, hash: def.hash, practice: def.practice });
  startRound(0);                                           // assets are resident (loaded at boot), so LOADING ends at once
}
// Leaving Overtime (to a menu or Night Shift): put every scoped modifier back and drop the run's scenery.
export function leaveOvertime(tier = 3) {
  if (!ot.on && ot.phase === 'idle') return;
  ot.on = false; ot.phase = 'idle'; ot.gen++; offs.forEach(f => f()); offs = [];
  [...world.enemies].forEach(removeEnemy);
  for (const p of world.projectiles) scene.remove(p.node);
  world.projectiles = [];
  clearLootField();
  for (const o of campaign.souls.orbs) scene.remove(o.node);
  campaign.souls = { carried: 0, banked: 0, orbs: [], lock: 0 }; campaign.wards = [];
  emitEvent('ot_stage_started', { id: null });
  setTier(tier);
}

function startRound(r) {
  ot.round = r; ot.phase = 'round'; ot.t = 0; ot.wave = 0; ot.nextWave = 0;
  // the boundary reset (P): enemies, projectiles, deployed equipment, combo, dash state / cooldown and invulnerability
  [...world.enemies].forEach(removeEnemy);
  for (const p of world.projectiles) scene.remove(p.node);
  world.projectiles = [];
  clearLootField();
  S.combo = 0; S.comboTimer = 0; S.dashCd = 0; S.dashRemaining = 0; S.invuln = 0; S.dashHit.clear(); S.hitStop = 0;
  ot.dashesLeft = ot.def.objective.dashes ?? 0;
  for (const [id, n] of Object.entries(ot.def.loadout)) grant(id, n);
  ot.shrine = r % DELIVERY_SPOTS.length; ot.shrineT = 0;          // Special Delivery starts one shrine later each round
  emitEvent('ot_round_started', { round: r + 1, n: r + 1 });
  hooks.toast?.('round', r);
}

// ---------- spawning ----------
const EDGE_PAD = 0.9;
function anchor(realm, taken, minD = ot.def.spawnPolicy.minDist) {
  const A = T.arena, r = ot.rng;
  let last = null;
  for (let k = 0; k < 36; k++) {
    const edge = r.int(4), u = r.range(-1, 1);
    const p = new THREE.Vector2(edge < 2 ? (edge ? 1 : -1) * (A.x - EDGE_PAD) : u * (A.x - 1.2), edge < 2 ? u * (A.z - 1.2) : (edge === 2 ? -1 : 1) * (A.z - EDGE_PAD));
    last = p;
    if (blocked(p, realm, 0.5) || p.distanceTo(S.pos) < minD) continue;
    if (k < 24 && taken.some(q => q.distanceTo(p) < 1.0)) continue;
    return p;
  }
  // nothing legal near an edge: walk the arena for the first legal point far enough from the player
  for (let x = -A.x + 1.2; x <= A.x - 1.2; x += 1.1) for (let z = -A.z + 1.2; z <= A.z - 1.2; z += 1.1) {
    const p = new THREE.Vector2(x, z);
    if (!blocked(p, realm, 0.5) && p.distanceTo(S.pos) >= minD) return p;
  }
  return last;
}
const baseSpeed = () => T.enemy.wandererSpeed;           // unmodified base chaser speed (no time ramp)
function addGhost(realm, pos, opts = {}) {
  const pol = ot.def.spawnPolicy, o = ov();
  const e = spawnEnemy({ wisp: !!opts.hunter, realm, pos });
  e.spawn = pol.windup;
  const walk = o.pursuitSpeed === 'walk';
  const spd = walk ? T.player.speed : baseSpeed() * o.speedMul;          // Outrun: exactly the player's walking speed, every round
  if (kind() === 'wards') { e.ward = true; e.wardSpeed = spd; e.dps = WARD.dps; e.atk = T.campaign.wardWindup; }
  else if (!opts.hunter) { e.spd = spd; if (walk) e.pursue = true; }
  ot.hash = fnv(`sp|${ot.n}|${e.id}|${Math.round(pos.x * 1000)}|${Math.round(pos.y * 1000)}`, ot.hash);   // spawn positions are part of the run's evidence
  if (opts.hunter) e.hunter = { wind: 0, cool: 1.0 + (e.id % 5) * 0.3, commit: 0, heading: null, side: e.id % 2 ? 1 : -1, stuck: 0, lateral: 0 };
  return e;
}
const active = f => world.enemies.reduce((n, e) => n + (f(e) ? 1 : 0), 0);
function spawnWave() {
  const pol = ot.def.spawnPolicy, o = ov(), cap = pol.cap, taken = [];
  const flip = (ot.wave + ot.round) % 2;
  if (pol.hunt) {
    const ranged = Math.min(o.rangedAsk, o.rangedCap - active(e => e.hunter)), melee = Math.min(o.meleeAsk, o.meleeCap - active(e => !e.hunter));
    for (let i = 0; i < ranged && world.enemies.length < cap; i++) { const realm = (i + flip) % 2, p = anchor(realm, taken, 6); taken.push(p); addGhost(realm, p, { hunter: true }); }
    for (let i = 0; i < melee && world.enemies.length < cap; i++) { const realm = (i + flip) % 2, p = anchor(realm, taken); taken.push(p); addGhost(realm, p); }
    return;
  }
  if (pol.formations) return spawnFormation();
  for (let i = 0; i < o.wave; i++) {
    if (world.enemies.length >= cap) break;                // cap before each spawn; nothing is queued behind it
    const realm = (i + flip) % 2, p = anchor(realm, taken);
    taken.push(p); addGhost(realm, p);
  }
}
// Running on Empty: six ghosts in two rows of three, all in one realm; the realm alternates per formation and the first realm per round
const FORMATION_SPOTS = [[-6.5, -3.5], [6.5, -3.5], [-6.5, 3.5], [6.5, 3.5], [0, -5], [0, 5], [-7.5, 0], [7.5, 0]];
function spawnFormation() {
  const B = BUDGET, realm = (ot.wave + ot.round + 1) % 2;           // R1 opens in the spirit world (the player starts in the living one), then it alternates
  const cands = FORMATION_SPOTS.map(([x, z]) => new THREE.Vector2(x, z)).filter(p => !blocked(p, realm, 1.0)).sort((a, b) => b.distanceTo(S.pos) - a.distanceTo(S.pos));
  const c = cands[ot.rng.int(Math.min(3, cands.length))] || cands[0] || new THREE.Vector2(0, -4);
  const to = S.pos.clone().sub(c); const L = to.length() || 1; to.multiplyScalar(1 / L);
  const side = new THREE.Vector2(-to.y, to.x);
  for (let j = 0; j < 2; j++) for (let i = 0; i < B.cols; i++) {
    const p = c.clone().addScaledVector(side, (i - (B.cols - 1) / 2) * B.gap).addScaledVector(to, (j - 0.5) * B.gap);
    p.x = THREE.MathUtils.clamp(p.x, -T.arena.x + 1, T.arena.x - 1); p.y = THREE.MathUtils.clamp(p.y, -T.arena.z + 1, T.arena.z - 1);
    addGhost(realm, p);
  }
}

// ---------- souls (High Stakes / Special Delivery) ----------
function orbMesh(x, z) {
  const m = PROTOS.soul_orb ? PROTOS.soul_orb.clone(true) : new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xb9a1e8 }));
  m.position.set(x, 0.1, z); m.userData.soul = true; scene.add(m); return m;
}
export function activeShrine() {
  if (kind() !== 'souls') return null;
  return ot.def.objective.shrine === 'rotate' ? DELIVERY_SPOTS[ot.shrine % DELIVERY_SPOTS.length] : [0, 0];
}
export const shrineCountdown = () => (ot.def?.objective.shrine === 'rotate' ? Math.max(0, ot.def.objective.every - ot.shrineT * DT) : null);
// every kill drops one soul where the ghost fell (called by game.banish)
// Gameplay events for the server (reddit/core/events.js recomputes the score tuple from these plus the input log):
//   ['k', tick, combo]  a banish, with the combo after it      ['h', tick]  a hit that cost a heart
//   ['b', tick, n]      n souls banked                          ['w', tick, milli]  total pillar health (x1000) at a round end and at the end of the run
// tick is the run tick (ot.n: rounds and breaks together), the same axis as the input log.
const wardMilliNow = () => campaign.wards.reduce((a, w) => a + Math.max(0, Math.round(w.hp * 1000)), 0);
const note = (...a) => { if (ot.on) ot.events.push(a); };
export function onBanish(e) {
  if (!ot.on) return;
  note('k', ot.n, S.combo);
  if (kind() !== 'souls' || S.hp <= 0) return;
  campaign.souls.orbs.push({ x: e.pos.x, z: e.pos.y, node: orbMesh(e.pos.x, e.pos.y), id: e.id });
}
// a hit throws every carried soul into a ring round the player and locks pickup for a moment (banked souls are safe)
export function onDamaged() {
  const s = campaign.souls;
  if (!ot.on) return;
  note('h', ot.n);
  if (kind() !== 'souls' || s.carried <= 0) return;
  const n = s.carried; s.carried = 0; s.lock = SOUL.scatterLock;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = THREE.MathUtils.clamp(S.pos.x + Math.cos(a) * 1.4, -T.arena.x + 1, T.arena.x - 1), z = THREE.MathUtils.clamp(S.pos.y + Math.sin(a) * 1.4, -T.arena.z + 1, T.arena.z - 1);
    s.orbs.push({ x, z, node: orbMesh(x, z), id: `s${i}` });
  }
  emitEvent('ot_scatter', { n });
}
function tickSouls() {
  const s = campaign.souls;
  s.lock = Math.max(0, s.lock - DT);
  if (s.lock <= 0) for (const o of [...s.orbs]) if (Math.hypot(o.x - S.pos.x, o.z - S.pos.y) <= SOUL.pickup) { s.carried++; scene.remove(o.node); s.orbs = s.orbs.filter(x => x !== o); }
  const sh = activeShrine();
  if (s.carried > 0 && Math.hypot(S.pos.x - sh[0], S.pos.y - sh[1]) <= SOUL.bank) {
    const n = s.carried; s.carried = 0; s.banked += n; ot.banked += n;
    if (ot.def.objective.shrine === 'center') ot.weighted += depositQuarters(n);
    note('b', ot.n, n);
    emitEvent('ot_banked', { n, x: sh[0], z: sh[1] });
  }
  ot.pursuit = 1 + SOUL.pursuitPer * Math.min(s.carried, SOUL.pursuitCap);
}

// ---------- the per-tick hooks ----------
// Before the engine moves anyone: the schedule (waves, formations, shrine rotation).
export function pre() {
  if (!ot.on || ot.phase !== 'round') return;
  const o = ov(), pol = ot.def.spawnPolicy, ticks = ot.def.roundTicks, scale = ticks / 3600;
  if (kind() === 'souls' && ot.def.objective.shrine === 'rotate') {
    ot.shrineT++;                                                       // the switch lands before this tick's deposit (post)
    if (ot.shrineT * DT >= ot.def.objective.every - 1e-9) { ot.shrineT = 0; ot.shrine = (ot.shrine + 1) % DELIVERY_SPOTS.length; }
  }
  if (pol.formations) {
    if (BUDGET.formationAt.some(sec => Math.round(sec * TPS * scale) === ot.t)) { spawnWave(); ot.wave++; }
    return;
  }
  if (ot.t === ot.nextWave) {
    spawnWave(); ot.wave++;
    ot.nextWave = ot.t + Math.max(1, Math.round(o.waveEverySec * TPS * (ticks === 3600 ? 1 : scale)));
  }
}
// After the engine has resolved this tick's movement, hits and kills. Damage was resolved first, so a final-tick hit beats success.
export function post() {
  if (!ot.on || S.state !== 'playing') return;
  ot.n++;
  if (ot.phase === 'break') {
    if (++ot.t >= ot.def.breakTicks) startRound(ot.round + 1);
    return;
  }
  if (ot.phase !== 'round') return;
  if (kind() === 'souls') tickSouls();
  if (kind() === 'wards' && !campaign.wards.some(w => w.alive)) { end(false, 'wards'); return; }
  ot.t++; ot.active++;
  if (ot.t >= ot.def.roundTicks) endRound();
}
function endRound() {
  if (kind() === 'budget') ot.unused += ot.dashesLeft;
  ot.rounds.push({ round: ot.round + 1, ...statsNow(), dashesLeft: ot.dashesLeft });
  if (kind() === 'wards') note('w', ot.n, wardMilliNow());
  emitEvent('ot_round_ended', { round: ot.round + 1, n: ot.round + 1 });
  [...world.enemies].forEach(removeEnemy);              // cleared at timeout: no kill credit, survival is the gate
  for (const p of world.projectiles) scene.remove(p.node);
  world.projectiles = [];
  clearLootField(); S.combo = 0; S.comboTimer = 0;
  if (ot.round + 1 >= ROUNDS) { end(true, 'complete'); return; }
  ot.phase = 'break'; ot.t = 0;
  hooks.toast?.('break', ot.round + 1);
}

// ---------- results ----------
export function statsNow() {
  return { score: S.score, bestChain: S.maxCombo, kills: S.banished, hp: S.hp, unusedDashes: ot.unused, banked: ot.banked, weighted: ot.weighted,
    wardMilli: campaign.wards.reduce((a, w) => a + Math.max(0, Math.round(w.hp * 1000)), 0) };
}
export function end(won, reason) {
  if (ot.phase === 'done') return;
  ot.phase = 'done';
  const st = statsNow();
  if (kind() === 'wards') note('w', ot.n, wardMilliNow());
  if (!won && ot.rounds.length < ot.round + 1) ot.rounds.push({ round: ot.round + 1, ...st, dashesLeft: ot.dashesLeft, partial: true });
  ot.result = { ...makeResult(ot.def.scorePolicy, won, ot.active, st), reason, stats: st, rounds: ot.rounds.map(r => ({ ...r })), hash: ot.hash >>> 0, events: ot.events, endTick: ot.n, id: ot.def.id, version: ot.def.version, defHash: ot.def.hash, seed: ot.def.seed, practice: ot.def.practice };
  emitEvent('ot_run_ended', { won, reason, n: ot.active });
  hooks.finish(won, reason);
}
export const roundNumber = () => ot.round + 1;
export const remainingTicks = () => (ot.phase === 'round' ? ot.def.roundTicks - ot.t : ot.phase === 'break' ? ot.def.breakTicks - ot.t : 0);
export const today = () => dailyFor(utcDate());
