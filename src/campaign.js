// Night Shift campaign: six levels, relic choice, proximity exit, and the L4-L6 objectives.
import * as THREE from 'three';
import { TUNING as T } from './tuning.js';
import { S, world } from './state.js';
import { scene } from './render.js';
import { spawnEnemy, removeEnemy } from './entities.js';
import { startLevel, resetDirector, director } from './director.js';
import { emitEvent } from './sim/events.js';
import { setOverlay, updateHud } from './hud.js';
import { copy } from './copy.js';
import { rng } from './sim/rng.js';
import { LEVELS, WARD_SPOTS, CATACOMB_WALLS } from './levels/registry.js';
import { setStage, stageLevel } from './stage.js';
import { showSet } from './sets.js';
import { loot, giveBubble, snapshotLoot, restoreLoot, clearLootField } from './loot.js';
import { PROTOS } from './assets.js';
import { playScene, prefetchScene } from './story.js';

export const campaign = {
  on: false, index: 0, relics: [], phase: 'play', entry: null, level: null, t: 0, pending: null,
  armed: false, holding: false, wards: [], wave: 0, waveN: 0, queued: 0, wait: 0, spawned: 0,
  souls: { carried: 0, banked: 0, orbs: [], lock: 0 },
  boss: null, attacks: [], props: null,
};

const RELICS = [
  { id: 'watch', name: () => copy.campaign.watch, desc: () => copy.campaign.watchDesc },
  { id: 'key', name: () => copy.campaign.key, desc: () => copy.campaign.keyDesc },
  { id: 'flowers', name: () => copy.campaign.flowers, desc: () => copy.campaign.flowersDesc },
];
const WAVE = [
  { n: 12, size: 4, gap: 2.5, intra: 0.18, speed: 1.3, dps: 5 },
  { n: 20, size: 5, gap: 1.8, intra: 0.18, speed: 1.5, dps: 6 },
  { n: 30, size: 6, gap: 1.8, intra: 0.18, speed: 1.7, dps: 7 },
  { n: 38, size: 6, gap: 1.6, intra: 0.18, speed: 1.85, dps: 8 },
  { n: 46, size: 7, gap: 1.5, intra: 0.16, speed: 2.0, dps: 9 },
];

export const cdMul = () => (campaign.relics.includes('watch') ? T.campaign.relicWatch : 1) * (loot.swift > 0 ? T.items.swift.cd : 1);
export const distMul = () => (campaign.relics.includes('key') ? T.campaign.relicKey : 1) * (loot.swift > 0 ? T.items.swift.dist : 1);
export const speedBonus = () => campaign.level?.kind === 'souls'
  ? T.campaign.soulSpeed * Math.min(campaign.souls.carried, T.campaign.soulSpeedCap) : 0;

const level = () => LEVELS[campaign.index];
const inExit = () => {
  const e = level()?.exit; if (!e || campaign.phase !== 'exit') return false;
  return Math.hypot(S.pos.x - e[0], S.pos.y - e[1]) <= T.campaign.exitRadius;
};

function clearWorld() {
  [...world.enemies].forEach(removeEnemy);
  for (const p of world.projectiles) scene.remove(p.node);
  world.projectiles = [];
  for (const o of campaign.souls.orbs) scene.remove(o.node);
  campaign.souls = { carried: 0, banked: 0, orbs: [], lock: 0 };
  campaign.boss = null; campaign.attacks = []; campaign.wards = []; campaign.gears = []; campaign.gearCd = 0;
}

function enterLevel(saveEntry = true) {
  const lv = level();
  campaign.level = lv; campaign.phase = 'play'; campaign.armed = false; campaign.t = 0; campaign.pending = null; campaign.holding = false;
  setStage(lv); clearWorld(); clearLootField();
  S.realm = 0; S.combo = 0; S.comboTimer = 0; S.dashCd = 0; S.dashRemaining = 0; S.invuln = 0; S.dashHit.clear();
  S.pos.set(lv.start[0], lv.start[1]); S.facing.set(lv.facing[0], lv.facing[1]);
  if (S.state !== 'tutorial') S.state = 'playing';
  resetDirector();
  if (lv.kind === 'rounds') startLevel({ id: lv.id, name: lv.name, rounds: lv.rounds });
  else if (lv.kind === 'wards') initWards();
  else if (lv.kind === 'souls') initSouls();
  else initBoss();
  if (saveEntry) campaign.entry = { index: campaign.index, hp: S.hp, score: S.score, relics: [...campaign.relics], banished: S.banished, elapsed: S.elapsed, loot: snapshotLoot() };
  showSet(lv.id);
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

// Geometry of the stage in play: the campaign level, or in Overtime whichever location the rotation has reached.
const stageGeo = () => (campaign.on ? campaign.level : stageLevel());
export function motion() {
  const L = stageGeo();
  return !!(L && (L.portals || L.portalsNS || L.walls || L.solids));
}
export const hasObstacles = () => { const L = stageGeo(); return !!(L && (L.walls || L.solids)); };
export function endCampaign() {
  campaign.on = false; campaign.level = null; campaign.phase = 'play'; campaign.pending = null; campaign.relics = [];
  setStage(null); clearWorld();
  showSet('old_churchyard');                                     // Overtime plays in the churchyard
}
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

function initWards() {
  campaign.wards = WARD_SPOTS.map(([x, z], id) => ({ id, x, z, hp: T.campaign.wardHp, alive: true }));
  campaign.wave = 0; campaign.spawned = 0; campaign.queued = 0; campaign.wait = 0; campaign.bonusPaid = false;
  queueWave(0);
}
function queueWave(i) {
  const w = WAVE[i];
  campaign.wave = i; campaign.waveN = Math.max(w.size, Math.round(w.n * T.difficulty.count)); campaign.spawned = 0; campaign.queued = campaign.waveN;
  campaign.queueAt = 0.4;
  campaign.groupLeft = w.size;
  campaign.holding = false;
}
function initSouls() {
  campaign.souls = { carried: 0, banked: 0, orbs: [], lock: 0, next: 2 };
  // opening spawns stay off the shrine: a near trio to bank quickly, then six around the perimeter
  for (const [x, z] of [[-3.6, 2.4], [3.6, 2.4], [0, -4.2]]) spawnEnemy({ wisp: false, realm: 1, pos: new THREE.Vector2(x, z) });
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5; spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(a) * 8.2, Math.sin(a) * 6.2) }); }
}
function initBoss() {
  campaign.boss = { hp: T.campaign.bossHp, realm: 1, cd: 2, hitThisDash: false, pos: new THREE.Vector2(0, 0), vel: new THREE.Vector2(), mode: 'patrol', modeT: 0, wp: 0, n: 0, corner: 0, target: null, ringed: false, swept: false, decoys: [], flipT: T.campaign.bossFlip, flipTold: false };
  campaign.attacks = []; campaign.gears = []; campaign.gearCd = T.campaign.gear.every[0] * T.difficulty.gears;
  for (let i = 0; i < 4; i++) spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(i) * 4, Math.sin(i) * 3) });
}

function orbMesh(x, z) {
  const m = PROTOS.soul_orb ? PROTOS.soul_orb.clone(true) : new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xb9a1e8 }));
  m.position.set(x, 0.1, z); m.userData.soul = true; scene.add(m); return m;
}
export function onBanish(e) {
  if (level()?.kind !== 'souls' || S.hp <= 0) return;
  const node = orbMesh(e.pos.x, e.pos.y);
  campaign.souls.orbs.push({ x: e.pos.x, z: e.pos.y, node, id: e.id });
}
export function onDamaged() {
  const s = campaign.souls;
  if (level()?.kind !== 'souls' || s.carried <= 0) return;
  const n = s.carried; s.carried = 0; s.lock = T.campaign.soulScatterLock;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = THREE.MathUtils.clamp(S.pos.x + Math.cos(a) * 1.4, -T.arena.x + 1, T.arena.x - 1);
    const z = THREE.MathUtils.clamp(S.pos.y + Math.sin(a) * 1.4, -T.arena.z + 1, T.arena.z - 1);
    s.orbs.push({ x, z, node: orbMesh(x, z), id: `s${i}` });
  }
}

function tickSouls(dt) {
  const s = campaign.souls; s.lock = Math.max(0, s.lock - dt);
  if (loot.magnet > 0 && s.lock <= 0) {            // Soul Draw: loose souls fly to you
    for (const o of s.orbs) {
      const dx = S.pos.x - o.x, dz = S.pos.y - o.z, d = Math.hypot(dx, dz);
      if (d > 0.01) { const k = Math.min(d, T.items.magnet.speed * dt) / d; o.x += dx * k; o.z += dz * k; o.node.position.set(o.x, 0.1, o.z); }
    }
  }
  if (s.lock <= 0) {
    for (const o of [...s.orbs]) {
      if (Math.hypot(o.x - S.pos.x, o.z - S.pos.y) <= T.campaign.soulPickup) {
        s.carried += 1; scene.remove(o.node); s.orbs = s.orbs.filter(x => x !== o);
      }
    }
  }
  if (s.carried > 0 && Math.hypot(S.pos.x, S.pos.y) <= T.campaign.shrineRadius) {
    S.score += s.carried * T.campaign.soulScore;
    s.banked += s.carried; s.carried = 0;
    emitEvent('souls_banked', { banked: s.banked });
    if (s.banked >= T.campaign.soulGoal) return 'clear';
  }
  if (s.banked >= T.campaign.soulGoal) return 'clear';
  s.next -= dt;
  if (s.next <= 0 && world.enemies.length < T.campaign.soulCap) {
    const edge = rng.int(4);
    const p = new THREE.Vector2(rng.range(-1, 1) * 8, rng.range(-1, 1) * 6);
    if (edge === 0) p.x = -8; else if (edge === 1) p.x = 8; else if (edge === 2) p.y = -6; else p.y = 6;
    const burst = campaign.t > 25 ? 2 : 1;
    // after the opening, some of the arrivals are Lantern Moths: faster souls to chase down
    for (let i = 0; i < burst && world.enemies.length < T.campaign.soulCap; i++) spawnEnemy({ wisp: false, kind: campaign.t > 20 && rng.chance(0.3) ? 'moth' : undefined, pos: p.clone() });
    s.next = Math.max(0.7, 2.2 - campaign.t * 0.012) / T.difficulty.count;
  }
  return null;
}

function tickWards(dt) {
  if (!campaign.wards.some(w => w.alive)) return 'lose';
  if (campaign.wait > 0) {
    campaign.wait -= dt;
    if (campaign.wait <= 0) queueWave(campaign.wave + 1);
    return null;
  }
  if (campaign.queued > 0) {
    campaign.queueAt -= dt;
    if (campaign.queueAt <= 0) {
      const w = WAVE[campaign.wave];
      const p = new THREE.Vector2(rng.range(-6, 6), rng.range(-2, 5));
      const e = spawnEnemy({ wisp: false, realm: campaign.spawned % 2, pos: p });
      e.ward = true; e.wardSpeed = w.speed * T.difficulty.wardSpeed; e.dps = w.dps * T.difficulty.wardDps; e.atk = 0.45;
      campaign.spawned += 1; campaign.queued -= 1; campaign.groupLeft -= 1;
      campaign.queueAt = campaign.groupLeft > 0 ? w.intra : w.gap;
      if (campaign.groupLeft <= 0) campaign.groupLeft = w.size;
    }
  }
  const done = campaign.spawned >= campaign.waveN && campaign.queued <= 0 && world.enemies.length === 0;
  if (done) {
    if (campaign.wave >= WAVE.length - 1) {
      if (!campaign.bonusPaid) {
        const alive = campaign.wards.filter(w => w.alive).length;
        S.score += alive * T.campaign.wardBonus;
        campaign.bonusPaid = true;
        emitEvent('ward_bonus', { alive, score: S.score });
      }
      return 'clear';
    }
    if (!campaign.holding) { campaign.wait = T.night.intermission; campaign.holding = true; }
  }
  return null;
}

export function driveWard(e, dt) {
  const live = campaign.wards.filter(w => w.alive);
  if (!live.length) return;
  live.sort((a, b) => (a.x - e.pos.x) ** 2 + (a.z - e.pos.y) ** 2 - ((b.x - e.pos.x) ** 2 + (b.z - e.pos.y) ** 2) || a.id - b.id);
  const t = live[0];
  const dir = new THREE.Vector2(t.x - e.pos.x, t.z - e.pos.y);
  const d = dir.length() || 1;
  e.pos.addScaledVector(dir.multiplyScalar(1 / d), e.wardSpeed * dt);
  if (d >= T.campaign.wardAttack) e.atk = 0.45;
  else {
    e.atk = Math.max(0, (e.atk ?? 0.45) - dt);
    if (e.atk <= 0) {
    t.hp = Math.max(0, t.hp - e.dps * dt);
    if (t.hp <= 0 && t.alive) { t.alive = false; emitEvent('ward_destroyed', { id: t.id }); }
    }
  }
}

function bossPhase() {
  const f = (campaign.boss?.hp ?? 0) / T.campaign.bossHp;      // phase by fraction of health (12 hp: 9+ / 5+ / below)
  if (f >= 0.75) return 0; if (f >= 5 / 12) return 1; return 2;
}
export const gearHooks = { kill: null };                       // set by game.js: crush an enemy (scores like a banish)
// Modes where he cannot be hurt and does not hurt: the phase-change exit, the time away, and the climb out of the portal.
const INTANGIBLE = ['rage', 'flyout', 'away', 'portal', 'emerge'];
export const bossIntangible = b => INTANGIBLE.includes(b.mode);
const clampN = (v, m) => Math.max(-m, Math.min(m, v));
function spawnGear() {
  const K = T.campaign.gear;
  let x, z;
  if (rng.chance(K.near)) { const a = rng.range(0, Math.PI * 2), r = rng.range(0.8, 2.6); x = S.pos.x + Math.cos(a) * r; z = S.pos.y + Math.sin(a) * r; }   // lands close to you
  else { x = rng.range(-8, 8); z = rng.range(-6, 6); }
  campaign.gears.push({ x: clampN(x, 9), z: clampN(z, 7), age: 0, landed: false });
  emitEvent('gear_drop', { x, z });
}
// Returns true if the gear hit the player. A landing crushes every ghost inside its radius, whichever world it is in.
function landGear(g) {
  const K = T.campaign.gear;
  g.landed = true;
  let kills = 0;
  for (const e of [...world.enemies]) if (!e.dead && Math.hypot(e.pos.x - g.x, e.pos.y - g.z) <= K.radius) { kills++; if (gearHooks.kill) gearHooks.kill(e); else removeEnemy(e); }
  const b = campaign.boss;
  if (b) for (const d of b.decoys) if (!d.hit && Math.hypot(d.pos.x - g.x, d.pos.y - g.z) <= K.radius) d.hit = true;
  emitEvent('gear_land', { x: g.x, z: g.z, kills });
  return Math.hypot(S.pos.x - g.x, S.pos.y - g.z) <= K.radius && S.invuln <= 0 && S.dashRemaining <= 0;
}
const _step = new THREE.Vector2();
// Move toward (tx, tz) at up to `speed`, easing the velocity so patrols curve and the sprint accelerates. Returns the distance left.
function steer(b, tx, tz, speed, dt, accel = 6) {
  _step.set(tx - b.pos.x, tz - b.pos.y);
  const d = _step.length();
  if (d > 1e-4) _step.multiplyScalar(speed / d);
  b.vel.lerp(_step, Math.min(1, accel * dt));
  const mv = b.vel.length() * dt;
  if (mv >= d) { b.pos.set(tx, tz); b.vel.multiplyScalar(0.5); return 0; }
  b.pos.addScaledVector(b.vel, dt);
  return d - mv;
}
function pushSweep(b, phase) {
  const ang0 = Math.atan2(S.pos.y - b.pos.y, S.pos.x - b.pos.x);          // starts aimed at you
  campaign.attacks.push({ kind: 'sweep', realm: S.realm, age: 0, hit: false, ox: b.pos.x, oz: b.pos.y, ang0, dir: b.n % 2 ? 1 : -1, w: T.campaign.sweepSpeed[phase], r: 0 });
}
export const sweepAngle = a => a.ang0 + a.dir * a.w * Math.max(0, a.age - T.campaign.sweepDelay);
function pushAttack(kind, ox, oz) {
  campaign.attacks.push({ kind, realm: S.realm, age: 0, hit: false, x: S.pos.x, z: S.pos.y, ox, oz, r: 0 });
}
function moveBoss(b, dt, phase) {
  const C = T.campaign;
  if (b.mode === 'patrol') {
    const [wx, wz] = C.bossRoute[b.wp];
    if (steer(b, wx, wz, C.bossSpeed[phase], dt) < 0.35) b.wp = (b.wp + 1) % C.bossRoute.length;
  } else if (b.mode === 'charge') {                         // plants his feet and gathers himself; the corner is marked on the floor
    b.vel.multiplyScalar(Math.max(0, 1 - 8 * dt));
    b.modeT -= dt;
    if (b.modeT <= 0) { b.mode = 'run'; emitEvent('boss_move', { mode: 'run' }); }
  } else if (b.mode === 'run') {
    if (steer(b, b.target[0], b.target[1], C.bossRunSpeed, dt, 14) === 0) {
      b.mode = 'perch'; b.modeT = C.bossPerch[phase]; b.ringed = false; b.swept = false; b.vel.set(0, 0);
      if (phase >= 2) {                                          // last phase: two hollow copies at the neighbouring corners
        const i = (b.corner - 1) % C.bossCorners.length, n = C.bossCorners.length;
        b.decoys = [(i + 1) % n, (i + n - 1) % n].map(k => ({ pos: new THREE.Vector2(C.bossCorners[k][0], C.bossCorners[k][1]), hit: false }));
      }
      emitEvent('boss_move', { mode: 'perch' });
    }
  } else if (b.mode === 'perch') {
    b.modeT -= dt;
    if (!b.ringed && b.modeT <= C.bossPerch[phase] - C.bossPerchRing) {
      b.ringed = true; pushAttack('ring', b.pos.x, b.pos.y);
      for (const d of b.decoys) if (!d.hit) pushAttack('ring', d.pos.x, d.pos.y);
    }
    if (!b.swept && phase >= 1 && b.modeT <= C.bossPerch[phase] - C.bossPerchRing - C.sweepAfter) { b.swept = true; pushSweep(b, phase); }
    if (b.modeT <= 0) {                                      // rejoin the patrol at the nearest stop
      let best = 0, bd = Infinity;
      C.bossRoute.forEach(([x, z], i) => { const d = Math.hypot(x - b.pos.x, z - b.pos.y); if (d < bd) { bd = d; best = i; } });
      b.wp = best; b.mode = 'return'; b.target = null; b.decoys = []; emitEvent('boss_move', { mode: 'return' });
    }
  } else if (b.mode === 'rage') {                           // phase change: hold still, invulnerable, then rejoin the loop
    b.modeT -= dt;
    if (b.modeT <= 0) { b.mode = 'flyout'; b.modeT = C.bossFlyout; emitEvent('boss_move', { mode: 'flyout' }); }
  } else if (b.mode === 'flyout') {                         // he flies at the camera and is gone
    b.modeT -= dt;
    if (b.modeT <= 0) {
      b.mode = 'away'; b.modeT = C.bossAway[phase] || 5; campaign.attacks = []; campaign.gearCd = Math.min(campaign.gearCd, 0.6);
      const room = Math.max(0, Math.round(4 * T.difficulty.count) - world.enemies.length);
      for (let i = 0; i < Math.min(Math.round(C.awayGhosts * T.difficulty.bossAdds * T.difficulty.count), room); i++) spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(i * 2.1 + 1) * 5, Math.sin(i * 2.1 + 1) * 3.5) });
      emitEvent('boss_move', { mode: 'away' });
    }
  } else if (b.mode === 'away') {
    b.modeT -= dt;
    if (b.modeT <= 0) {                                      // he will return through the floor, as far from you as the portals allow
      let best = C.bossPortals[0], bd = -1;
      for (const q of C.bossPortals) { const d = Math.hypot(q[0] - S.pos.x, q[1] - S.pos.y); if (d > bd) { bd = d; best = q; } }
      b.pos.set(best[0], best[1]); b.mode = 'portal'; b.modeT = C.bossPortal;
      emitEvent('boss_move', { mode: 'portal', x: best[0], z: best[1] });
    }
  } else if (b.mode === 'portal') {
    b.modeT -= dt;
    if (b.modeT <= 0) { b.mode = 'emerge'; b.modeT = C.bossEmerge; pushAttack('ring', b.pos.x, b.pos.y); emitEvent('boss_move', { mode: 'emerge' }); }
  } else if (b.mode === 'emerge') {
    b.modeT -= dt;
    if (b.modeT <= 0) {
      let best = 0, bd = Infinity;
      C.bossRoute.forEach(([x, z], i) => { const d = Math.hypot(x - b.pos.x, z - b.pos.y); if (d < bd) { bd = d; best = i; } });
      b.wp = best; b.mode = 'return'; b.cd = 1.5; S.invuln = Math.max(S.invuln, 0.6);
      emitEvent('boss_move', { mode: 'return' });
    }
  } else if (b.mode === 'return') {
    const [wx, wz] = C.bossRoute[b.wp];
    if (steer(b, wx, wz, C.bossReturnSpeed, dt) < 0.35) b.mode = 'patrol';
  }
}
function tickBoss(dt) {
  const b = campaign.boss; if (!b || b.hp <= 0) return null;
  const phase = bossPhase(), C = T.campaign;
  moveBoss(b, dt, phase);
  let gearHurt = false;
  if (b.mode !== 'rage') campaign.gearCd -= dt;
  if (campaign.gearCd <= 0) { spawnGear(); campaign.gearCd = (b.mode === 'away' ? C.gear.awayEvery : C.gear.every[phase] * T.difficulty.bossCd) * T.difficulty.gears; }
  for (const g of campaign.gears) { g.age += dt; if (!g.landed && g.age >= C.gear.fall && landGear(g)) gearHurt = true; }
  campaign.gears = campaign.gears.filter(g => g.age < C.gear.fall + C.gear.linger);
  if (phase === 2 && !bossIntangible(b)) {                    // phase 3: he changes worlds on his own, with a tell first
    b.flipT -= dt;
    if (b.flipT <= C.bossFlipTell && !b.flipTold) { b.flipTold = true; emitEvent('boss_flip', { tell: true }); }
    if (b.flipT <= 0) { b.realm = 1 - b.realm; b.flipT = C.bossFlip; b.flipTold = false; emitEvent('boss_flip', { tell: false, realm: b.realm }); }
  }
  if (b.mode === 'patrol') b.cd -= dt;                      // he only calls attacks while walking his loop
  if (b.mode === 'patrol' && b.cd <= 0) {
    const kind = phase === 0 || rng.chance(0.5) ? 'ring' : 'strike';
    pushAttack(kind, b.pos.x, b.pos.y);
    b.cd = [3.4, 2.8, 2.2][phase] * T.difficulty.bossCd;
    b.n++;
    if (b.n % C.bossCornerEvery[phase] === 0) {              // every Nth attack: charge to the next corner in the fixed order
      b.mode = 'charge'; b.modeT = C.bossCharge; b.target = C.bossCorners[b.corner++ % C.bossCorners.length];
      emitEvent('boss_move', { mode: 'charge', x: b.target[0], z: b.target[1] });
    }
    const addCap = Math.max(1, Math.round(4 * T.difficulty.count * T.difficulty.bossAdds));
    if (world.enemies.length < addCap) {
      const room = Math.min(addCap, addCap + 3 - world.enemies.length);
      // from phase 2 the Warden calls a Bell Imp (one at a time) to ring shockwaves while it attacks
      const bell = phase >= 1 && !world.enemies.some(e => e.kind === 'bell');
      for (let i = 0; i < room; i++) spawnEnemy({ wisp: false, kind: bell && i === 0 ? 'bell' : undefined, realm: i % 2, pos: new THREE.Vector2(Math.cos(i) * 4, Math.sin(i) * 3) });
    }
  }
  for (const a of campaign.attacks) {
    a.age += dt;
    if (a.kind === 'ring') {
      if (a.age > 0.85) a.r += 6 * T.difficulty.ring * dt;
      const prev = a.r - 6 * T.difficulty.ring * dt;
      const dist = Math.hypot(S.pos.x - a.ox, S.pos.y - a.oz);
      if (!a.hit && a.age > 0.85 && dist <= a.r + 0.4 && dist >= prev - 0.4 && S.realm === a.realm && S.invuln <= 0 && S.dashRemaining <= 0) {
        a.hit = true; return 'hurt';
      }
    } else if (a.kind === 'sweep') {
      if (!a.hit && a.age > C.sweepDelay) {
        const th = sweepAngle(a), dx = S.pos.x - a.ox, dz = S.pos.y - a.oz;
        const along = dx * Math.cos(th) + dz * Math.sin(th), perp = -dx * Math.sin(th) + dz * Math.cos(th);   // both lanterns: a line through him
        if (Math.abs(perp) < C.sweepHalf && Math.abs(along) < C.sweepLen && S.realm === a.realm && S.invuln <= 0 && S.dashRemaining <= 0) { a.hit = true; return 'hurt'; }
      }
    } else if (!a.hit && a.age >= 0.85 && a.age <= 1.05) {
      if (Math.hypot(S.pos.x - a.x, S.pos.y - a.z) <= 1.8 && S.realm === a.realm && S.invuln <= 0 && S.dashRemaining <= 0) {
        a.hit = true; return 'hurt';
      }
    }
  }
  campaign.attacks = campaign.attacks.filter(a => a.age < (a.kind === 'ring' ? 4.6 : a.kind === 'sweep' ? C.sweepDelay + C.sweepLife : 1.2));
  return gearHurt ? 'hurt' : null;
}

export function bossHit() {
  const b = campaign.boss; if (!b || b.hp <= 0) return false;
  if (S.realm !== b.realm || bossIntangible(b)) return false;
  if (b.hitThisDash) return false;
  const before = bossPhase();
  b.hitThisDash = true; b.hp -= 1; b.realm = 1 - b.realm; b.flipT = T.campaign.bossFlip; b.flipTold = false;
  S.score += T.campaign.bossScore;
  emitEvent('boss_hit', { hp: b.hp, realm: b.realm });
  if (b.hp <= 0) {
    [...world.enemies].forEach(removeEnemy);
    campaign.attacks = []; campaign.gears = []; b.decoys = [];
    emitEvent('boss_defeated', {});
    campaign.pending = 'clear';
    return 'dead';
  }
  if (bossPhase() > before) startRage(b, bossPhase());
  return true;
}
// A phase change: he stops, cannot be hurt, rears up and barks one line (the game freezes for it), then rejoins the patrol.
function startRage(b, phase) {
  b.mode = 'rage'; b.vel.set(0, 0); b.decoys = []; b.target = null; campaign.attacks = [];
  emitEvent('boss_phase', { phase: phase + 1 });
  b.modeT = 1.2;                                              // with no bark (story off, bots) the rage animation still plays this long
  let shown = false;                                          // playScene runs the callback at once when it declines to show
  shown = playScene('boss:phase' + (phase + 1), () => { if (shown) b.modeT = 0; });
  if (shown) b.modeT = 99;
}
// A dash through a hollow copy pops it and jams the dash for a moment.
export function popDecoy(d) {
  if (d.hit) return false;
  d.hit = true; S.dashCd = Math.max(S.dashCd, T.campaign.decoyPenalty);
  emitEvent('decoy_popped', { x: d.pos.x, z: d.pos.y });
  return true;
}

// Returns 'win' | 'lose' | 'hurt' | null. Caller applies hurt/finish.
export function tick(dt) {
  if (!campaign.on || S.mode !== 'night' || campaign.phase === 'relic') return null;
  campaign.t += dt;
  if (campaign.pending === 'clear') {
    campaign.pending = null;
    const done = level();
    if (done?.relic) { openRelic(); return null; }
    return finishLevel();
  }
  if (campaign.phase === 'exit') {
    if (!inExit()) campaign.armed = true;
    else if (campaign.armed) return finishLevel();
    return null;
  }
  const lv = level();
  if (!lv || lv.kind === 'rounds') return null;
  let sig = null;
  if (lv.kind === 'wards') sig = tickWards(dt);
  else if (lv.kind === 'souls') sig = tickSouls(dt);
  else if (lv.kind === 'boss') sig = tickBoss(dt);
  if (sig === 'hurt') return 'hurt';
  if (sig === 'lose') return 'lose';
  if (sig === 'clear') {
    if (lv.relic) { openRelic(); return null; }
    return finishLevel();
  }
  return null;
}

export function onRoundsCleared() {
  const lv = level();
  if (!campaign.on || !lv?.relic) return 'win';
  openRelic();
  return null;
}

export function hudLine() {
  if (!campaign.on || S.mode !== 'night') return null;
  const c = copy.campaign, lv = level();
  if (!lv) return null;
  if (campaign.phase === 'exit') return c.exitHint;
  if (lv.kind === 'souls') return `${lv.name}  ${c.souls.replace('{have}', campaign.souls.banked).replace('{need}', T.campaign.soulGoal)}`;
  if (lv.kind === 'wards') return `${lv.name}  ${c.wards.replace('{n}', campaign.wards.filter(w => w.alive).length)}`;
  if (lv.kind === 'boss' && campaign.boss) return `${lv.name}  ${c.boss.replace('{hp}', campaign.boss.hp)}`;
  if (director.level) return null;
  return lv.name;
}

export function relicKey(code) {
  if (S.state !== 'relic') return false;
  const opts = [...document.querySelectorAll('[data-relic]')];
  const n = code === 'Digit1' ? 0 : code === 'Digit2' ? 1 : code === 'Digit3' ? 2 : -1;
  if (n >= 0 && opts[n]) return chooseRelic(opts[n].dataset.relic);
  if (code === 'Enter' || code === 'Space') { const b = opts[0]; if (b) return chooseRelic(b.dataset.relic); }
  return false;
}

export function snapshot() {
  return {
    on: campaign.on, index: campaign.index, phase: campaign.phase, relics: [...campaign.relics],
    level: level()?.id || null, hp: S.hp, score: S.score,
    souls: campaign.souls ? { carried: campaign.souls.carried, banked: campaign.souls.banked, orbs: campaign.souls.orbs.length } : null,
    boss: campaign.boss ? { hp: campaign.boss.hp, realm: campaign.boss.realm, mode: campaign.boss.mode, x: campaign.boss.pos.x, z: campaign.boss.pos.y, phase: bossPhase() + 1, decoys: campaign.boss.decoys.filter(d => !d.hit).length, gears: campaign.gears.length } : null,
    wards: campaign.wards.map(w => w.hp),
  };
}
