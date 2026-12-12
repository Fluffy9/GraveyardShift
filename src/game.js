// Game flow: start/finish, pause, crossing/banishing, and the per-tick simulation.
import { redditPop } from './ot/reddit_fx.js';
import * as THREE from 'three';
import { COL } from './config.js';
import { TUNING as T } from './tuning.js';
import { rng, fx, seedRun } from './sim/rng.js';
import { emitEvent, clearHistory } from './sim/events.js';
import { clock } from './sim/clock.js';
import { director, resetDirector, updateDirector, inIntermission } from './director.js';
import { bossIntangible, gearHooks, popDecoy, beginCampaign, endCampaign, onRoundsCleared, tick as tickCampaign, onBanish, onDamaged, bossHit, driveWard, motion, hasObstacles, retryLevel, campaign, cdMul, distMul, speedBonus } from './campaign.js';
import { planDash, travel, unstick, shotBlocked, segBlocked, pointAlong } from './stage.js';
import { aimFacing, aimActive } from './mouseaim.js';
import { loadBest, saveBest } from './progress.js';
import { showResults } from './results.js';
import { openModeSelect } from './modeselect.js';
import { scene } from './render.js';
import { emit } from './particles.js';
import { S, world, keys, touch } from './state.js';
import { spawnEnemy, spawnGroup, removeEnemy, spawnProjectile, resetIds } from './entities.js';
import { ot, hooks as otHooks, beginOvertime, leaveOvertime, end as otEnd, pre as otPre, post as otPost, dashAllowed, dashAccepted, recordMove, recordItem, onBanish as otOnBanish, onDamaged as otOnDamaged, itemsAllowed, roundOv, today as otToday } from './ot/director.js';
import { driveHunter } from './ot/hunter.js';
import { playScene } from './story.js';
import { buildDefinition } from './ot/config.js';
import { checkTips, resetTips } from './tips.js';
export { dismissTip } from './tips.js';
import { setOverlay, stats, clockText, popup, toast, hideNote, updateHud } from './hud.js';
import { Sfx } from './sfx.js';
import { copy, fmt, kbTc } from './copy.js';
import { openPauseMenu, closePauseMenu } from './menu.js';
import { loot, hooks as lootHooks, resetLoot, dropFrom, soakHit, lureFor, hurtLure, tickLoot, inBarrier } from './loot.js';

const _tmpA = new THREE.Vector2();
const _tmpB = new THREE.Vector2();
const _tmpC = new THREE.Vector2();
// loot.js needs walls and the HUD but must not import this file
lootHooks.walk = (from, to, realm) => {
  if (motion()) return travel(from, to, realm).pos;
  to.x = THREE.MathUtils.clamp(to.x, -T.arena.x + T.arena.enemyPad, T.arena.x - T.arena.enemyPad);
  to.y = THREE.MathUtils.clamp(to.y, -T.arena.z + T.arena.enemyPad, T.arena.z - T.arena.enemyPad);
  return to;
};
lootHooks.popup = popup; lootHooks.toast = toast; lootHooks.canUse = () => S.mode !== 'overtime' || itemsAllowed(); lootHooks.used = id => { if (S.mode === 'overtime') recordItem(id); };
otHooks.finish = (won, reason) => finish(won, reason);
function sweep(a, b) {
  for (const e of [...world.enemies])
    if (e.realm === S.realm && !S.dashHit.has(e) && distToSeg(e.pos, a, b) < T.dash.hitRadius) { S.dashHit.add(e); if (e.shield > 0) breakShield(e); else banish(e); }
  if (campaign.boss && campaign.boss.hp > 0 && distToSeg(campaign.boss.pos, a, b) < T.campaign.bossRadius) bossHit();
  if (campaign.boss) for (const d of campaign.boss.decoys) if (!d.hit && distToSeg(d.pos, a, b) < T.campaign.bossRadius) popDecoy(d);
}
// Sweep only the pieces of a portal path crossed this step, never the straight line across the gap.
function sweepPath(segs, u0, u1) {
  const lengths = segs.map(([a, b]) => a.distanceTo(b));
  const total = lengths.reduce((s, n) => s + n, 0) || 1;
  let acc = 0, from = u0 * total, to = u1 * total;
  for (let i = 0; i < segs.length; i++) {
    const len = lengths[i], lo = Math.max(from, acc), hi = Math.min(to, acc + len);
    if (hi > lo + 1e-6) {
      const [a, b] = segs[i], den = len < 1e-6 ? 1 : len;
      sweep(a.clone().lerp(b, (lo - acc) / den), a.clone().lerp(b, (hi - acc) / den));
    }
    acc += len;
  }
}

// ---------- flow ----------
// Seed for the NEXT run. Left null, each run gets a fresh random seed; tests/replays set it for determinism.
let nextSeed = null;
export const setNextSeed = n => { nextSeed = n; };

// The definition an Overtime run plays: an explicit one, a challenge id (QA / practice: seed from setNextSeed or the day's), the one being
// retried, or today's daily.
function resolveDef(opts) {
  if (opts?.def) return opts.def;
  if (opts?.challenge) return buildDefinition(opts.challenge, { seed: nextSeed ?? undefined, practice: !!opts.practice });
  return ot.def || otToday();
}
// opts.mode: 'night' | 'overtime'. Without it a restart keeps the current mode. (opts may be a DOM event: ignored.)
export function startGame(opts) {
  if (opts?.mode === 'night' || opts?.mode === 'overtime') S.mode = opts.mode;
  const def = S.mode === 'overtime' ? resolveDef(opts) : null;
  if (S.mode === 'night') leaveOvertime();
  world.enemies.forEach(e => scene.remove(e.node)); world.projectiles.forEach(p => scene.remove(p.node));
  world.enemies = []; world.projectiles = [];
  resetIds(); clearHistory(); clock.tick = 0; resetDirector();
  S.best = loadBest(S.mode);      // ticks are run-relative so replays compare equal
  S.seed = seedRun(def ? def.seed : (nextSeed ?? undefined)); nextSeed = null; S.dashId = 0;
  resetLoot(S.seed);
  Object.assign(S, { state: 'playing', realm: 0, hp: T.player.maxHp, score: 0, combo: 0, comboTimer: 0, timeLeft: T.run.totalTime, elapsed: 0,
    dashCd: 0, dashRemaining: 0, invuln: 0, spawnClock: T.run.startSpawnClock, hitStop: 0, banished: 0, maxCombo: 0, crossed: false });
  S.pos.set(...T.player.startPos); S.facing.set(0, -1); S.dashHit.clear(); S.notes = new Set(); resetTips();
  emitEvent('run_started', { seed: S.seed, mode: S.mode });
  Sfx.start(); Sfx.score(S.mode === 'overtime' ? 'overtime' : 'night'); Sfx.music(true); Sfx.theme(false);                  // before the opening scene / boss init, which pick their own track (music() resets them)
  if (S.mode === 'night') beginCampaign(opts?.level > 0 ? opts.level : 0);
  else { endCampaign(); beginOvertime(def); }
  setOverlay(null); hideNote();
  updateHud();
}
// Night Shift: replay the court you are in (hearts / relics / loot from when you entered).
// Overtime / a finished night: a fresh run.
export function restartRun() {
  if (S.mode === 'overtime') { hideNote(); otHooks.restart ? otHooks.restart() : startGame(); return false; }        // the same definition and seed, from the very first tick
  if (S.mode === 'night' && campaign.on) Sfx.music(true);        // finish() stopped the score; a retry brings it (or the boss theme) back
  if (S.mode === 'night' && campaign.on && retryLevel()) {
    hideNote();
    setOverlay(null);
    return true;
  }
  startGame();
  return false;
}
// A cleared Night Shift plays its closing scene, then shows the results.
const winRun = () => { playScene('ending', () => finish(true)); };
export function finish(won, reason) {
  S.state = won ? 'won' : 'lost';
  hideNote();
  if (S.mode === 'overtime') {                       // the director has the result; the UI (ot/ui.js) shows it
    if (ot.phase !== 'done') { otEnd(won, reason ?? (won ? 'complete' : 'death')); return; }   // builds the result, then calls back here
    emitEvent('run_finished', { won, score: S.score, banished: S.banished, maxCombo: S.maxCombo, ranked: !ot.def.practice });
    Sfx.music(false); won ? Sfx.win() : Sfx.lose();
    otHooks.results?.(ot.result);
    return;
  }
  const prevBest = loadBest(S.mode);
  S.best = Math.max(prevBest, S.score);
  emitEvent('run_finished', { won, score: S.score, banished: S.banished, maxCombo: S.maxCombo });
  saveBest(S.mode, S.best);
  Sfx.music(false); won ? Sfx.win() : Sfx.lose();
  showResults({
    won, newBest: S.score > prevBest && S.score > 0,
    flavor: won ? copy.win.flavor : fmt(copy.lose.flavor, { time: clockText() }),
    again: () => { if (!won) restartRun(); else startGame(); }, modes: () => openModeSelect(),
  });
}
export function pause() {
  if (S.state !== 'playing') return;
  S.state = 'paused'; emitEvent('paused');
  openPauseMenu({ resume, restart: restartRun });
}
export function resume() {
  if (S.state !== 'paused') return;
  S.state = 'playing'; emitEvent('resumed');
  closePauseMenu();
}
export function togglePause() { S.state === 'paused' ? resume() : pause(); }

// ---------- actions ----------
export function cross() {
  if (S.dashCd > 0 || S.dashRemaining > 0) return;
  if (!dashAllowed()) return;                     // Running on Empty: no charge left, the dash is rejected and costs nothing
  if (S.touchCross || S.botAim) aimAssist();
  else aimFacing();                               // mouse aim (opt-in): dash toward the cursor
  const fromRealm = S.realm;
  const destRealm = 1 - fromRealm;
  if (hasObstacles()) {
    const spot = unstick(S.pos, destRealm);
    if (!spot) return;
    S.pos.copy(spot);
  }
  S.realm = destRealm; S.crossed = true;
  S.dashCd = T.dash.cooldown * cdMul(); S.dashRemaining = T.dash.duration;
  S.dashStart.copy(S.pos);
  const dist = T.dash.distance * distMul();
  let grace = 0;                                  // extra invulnerability for a landing the player did not aim for
  if (motion()) {
    const planned = planDash(S.pos, S.facing, dist, S.realm);
    S.dashEnd.copy(planned.pos); S.dashSegs = planned.segs; grace = planned.adjusted ? T.dash.landGrace : 0;
  } else {
    S.dashEnd.copy(S.pos).addScaledVector(S.facing, dist);
    S.dashEnd.x = THREE.MathUtils.clamp(S.dashEnd.x, -T.arena.x + T.arena.playerPad, T.arena.x - T.arena.playerPad);
    S.dashEnd.y = THREE.MathUtils.clamp(S.dashEnd.y, -T.arena.z + T.arena.playerPad, T.arena.z - T.arena.playerPad);
    S.dashSegs = null;
  }
  if (campaign.boss) campaign.boss.hitThisDash = false;
  S.dashHit.clear(); S.dashU = 0;
  S.dashId++;
  S.invuln = Math.max(S.invuln, T.dash.duration + T.dash.invulnPad + grace);
  emitEvent('realm_changed', { from: fromRealm, to: S.realm });
  emitEvent('dash_started', { dashId: S.dashId, from: [S.dashStart.x, S.dashStart.y], to: [S.dashEnd.x, S.dashEnd.y], realm: S.realm });
  dashAccepted();
  S.flash = 0.35; S.ripple = 0;
  Sfx.cross(S.realm);
  emit(S.pos.x, 0.6, S.pos.y, { n: 16, color: S.realm ? COL.lavender : COL.amber, speed: 3, up: 1.5, life: 0.5 });
}
// Ossuary Choir: the first dash knocks the skull ring away; the next one banishes.
function breakShield(e) {
  e.shield -= 1; S.score += T.spirits.choir.shieldPoints; S.hitStop = T.hitStop.duration * 0.6; S.shake = Math.max(S.shake, 0.14);
  emit(e.pos.x, 0.9, e.pos.y, { n: 22, color: 0xe8dcc0, speed: 4.5, up: 3, life: 0.7, size: 2, grav: 4 });
  popup(e.pos, `+${T.spirits.choir.shieldPoints}`, false);
  e.rig?.shatter?.();
  emitEvent('enemy_shield_broken', { id: e.id, realm: e.realm, dashId: S.dashId });
  Sfx.crack();
}
function banish(e) {
  if (e.dead) return;
  S.combo += 1; S.comboTimer = T.combo.window; S.maxCombo = Math.max(S.maxCombo, S.combo);
  const pts = T.combo.baseScore * S.combo; S.score += pts; S.banished++;
  S.dashCd = Math.max(T.dash.cooldownFloor, S.dashCd - T.dash.refundPerKill);
  S.hitStop = T.hitStop.duration; S.shake = Math.max(S.shake, 0.18);
  const c = e.realm ? COL.lavender : COL.parchment;
  emit(e.pos.x, 0.8, e.pos.y, { n: 26, color: c, speed: 4, up: 3, life: 0.8, size: 3 });
  emit(e.pos.x, 0.8, e.pos.y, { n: 10, color: 0xffffff, speed: 2, up: 4, life: 0.5, size: 2, grav: 2 });
  popup(e.pos, `+${pts}${S.combo > 1 ? ` <i>x${S.combo}</i>` : ''}`, S.combo > 1);
  if (S.mode === 'overtime') redditPop(e.pos, { combo: S.combo, score: S.score, banished: S.banished });                                  // Reddit only; cosmetic
  emitEvent('enemy_banished', { id: e.id, wisp: e.wisp, realm: e.realm, combo: S.combo, points: pts, dashId: S.dashId });
  onBanish(e); otOnBanish(e);
  dropFrom(e, { souls: campaign.level?.kind === 'souls' });
  Sfx.banish(S.combo);
  try { navigator.vibrate && navigator.vibrate(15); } catch (e) {}
  removeEnemy(e);
}
gearHooks.kill = e => { e.shield = 0; banish(e); };          // a falling gear crushes through a choir shield too
function takeHit(source) {
  if (source.kind !== 'boss' && inBarrier(S.pos)) return;     // a Spellbook / Bellstone barrier stops every ghost, but not the Warden
  if (soakHit()) return;
  S.hp -= 1; S.combo = 0; S.invuln = T.player.hitInvuln; S.hurt = 1; S.shake = 0.45;
  emit(S.pos.x, 0.8, S.pos.y, { n: 18, color: COL.pink, speed: 3.5, up: 2.5, life: 0.6 });
  emitEvent('player_damaged', { hp: S.hp, source });
  onDamaged(); otOnDamaged();
  Sfx.hit();
  try { navigator.vibrate && navigator.vibrate(80); } catch (e) {}
  if (S.hp <= 0) finish(false);
}
const distToSeg = (p, a, b) => {
  const ab = b.clone().sub(a), l2 = ab.lengthSq();
  if (l2 < 1e-3) return p.distanceTo(a);
  const t = THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / l2, 0, 1);
  return p.distanceTo(a.clone().addScaledVector(ab, t));
};
function aimAssist() {
  let best = null, bestScore = Infinity;
  for (const e of world.enemies) {
    if (e.realm === S.realm || e.spawn > 0) continue;
    const to = e.pos.clone().sub(S.pos), d = to.length();
    if (d < 0.5 || d > T.dash.distance + T.dash.aimRangePad) continue;
    const ang = Math.acos(THREE.MathUtils.clamp(to.dot(S.facing) / d, -1, 1));
    if (ang > T.dash.aimCone) continue;
    const sc = ang * 3 + d * 0.2;
    if (sc < bestScore) { bestScore = sc; best = to.divideScalar(d); }
  }
  if (best) S.facing.copy(best);
}

// ---------- simulation ----------
export function update(dt) {
  S.elapsed += dt;
  S.timeLeft = Math.max(0, S.timeLeft - dt);
  S.spawnClock -= dt;
  S.dashCd = Math.max(0, S.dashCd - dt);
  S.invuln = Math.max(0, S.invuln - dt);
  // the chain timer is frozen between rounds
  if (!(S.mode === 'night' && inIntermission())) { S.comboTimer -= dt; if (S.comboTimer <= 0) S.combo = 0; }

  if (S.mode === 'night') {
    const was = director.phase;
    if (updateDirector(dt) === 'complete') {
      if (onRoundsCleared() === 'win') { winRun(); return; }
    }
    if (was === 'active' && director.phase === 'intermission') toast(copy.rounds.clear, 2);
    else if (was === 'intermission' && director.phase === 'active') toast(fmt(copy.rounds.start, { n: director.round + 1 }), 2);
  } else otPre();                                    // Overtime: waves, formations, shrine rotation (ot/director.js)
  if (checkTips()) return;

  // player movement / dash
  if (S.dashRemaining > 0) {
    S.dashRemaining = Math.max(0, S.dashRemaining - dt);
    const p = 1 - S.dashRemaining / T.dash.duration;
    const u = 1 - Math.pow(1 - p, 2);
    if (S.dashSegs) {
      sweepPath(S.dashSegs, S.dashU || 0, u);
      S.dashU = u;
      S.pos.copy(pointAlong(S.dashSegs, u));
    } else {
      S.pos.copy(S.dashStart).lerp(S.dashEnd, u);
      sweep(S.dashStart, S.pos);
    }
    emit(S.pos.x, 0.5 + fx() * 0.6, S.pos.y, { n: 4, color: S.realm ? COL.lavender : COL.amber, speed: 0.6, up: 0.3, life: 0.35, grav: 0 });
    S.moving = 1;
  } else {
    let ix = 0, iz = 0;
    if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) iz += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) iz -= 1;
    if (touch.active) { ix = touch.x * touch.mag; iz = touch.y * touch.mag; }
    if (S.botInput) { ix = S.botInput.x; iz = S.botInput.y; }
    if (S.mode === 'overtime') recordMove(ix, iz);
    const l = Math.hypot(ix, iz);
    if (l > 0.01) {
      S.facing.set(ix / l, iz / l);
      const step = (T.player.speed + speedBonus()) * Math.min(1, Math.max(l, T.player.minStickMag)) * dt;
      if (motion()) S.pos.copy(travel(S.pos, _tmpA.copy(S.pos).addScaledVector(S.facing, step), S.realm).pos);
      else S.pos.addScaledVector(S.facing, step);
      S.moving = Math.min(1, S.moving + dt * 8);
      S.step += dt * 12;
      if (fx() < dt * 10) emit(S.pos.x, 0.05, S.pos.y, { n: 1, color: 0x6a5a6e, speed: 0.4, up: 0.6, life: 0.4, grav: -3 });
    } else S.moving = Math.max(0, S.moving - dt * 8);
  }
  if (S.dashRemaining <= 0 && aimActive()) aimFacing();     // mouse aim: the player faces (and the dash preview points at) the cursor
  if (!motion()) {
    S.pos.x = THREE.MathUtils.clamp(S.pos.x, -T.arena.x + T.arena.playerPad, T.arena.x - T.arena.playerPad);
    S.pos.y = THREE.MathUtils.clamp(S.pos.y, -T.arena.z + T.arena.playerPad, T.arena.z - T.arena.playerPad);
  }

  // dash preview targets
  const ready = S.dashCd <= 0 && S.dashRemaining <= 0;
  _tmpA.copy(S.pos).addScaledVector(S.facing, T.dash.distance * distMul());
  _tmpA.x = THREE.MathUtils.clamp(_tmpA.x, -T.arena.x + T.arena.playerPad, T.arena.x - T.arena.playerPad);
  _tmpA.y = THREE.MathUtils.clamp(_tmpA.y, -T.arena.z + T.arena.playerPad, T.arena.z - T.arena.playerPad);
  for (const e of world.enemies) e.targeted = ready && e.realm !== S.realm && e.spawn <= 0 && distToSeg(e.pos, S.pos, _tmpA) < T.dash.hitRadius;

  // world.enemies
  for (const e of [...world.enemies]) {
    e.bob += dt * 2.5;
    if (e.spawn > 0) { e.spawn -= dt; continue; }
    if (loot.freeze > 0) continue;                   // Stillwater: the active realm stands still
    if (e.pulse) {
      const P = e.pulse, K = T.spirits.bell;
      P.r += K.waveSpeed * dt;
      const pd = Math.hypot(S.pos.x - P.x, S.pos.y - P.z);
      if (!P.hit && e.realm === S.realm && Math.abs(pd - P.r) < K.band && S.invuln <= 0 && S.dashRemaining <= 0) {
        P.hit = true; takeHit({ kind: 'bell', id: e.id }); if (S.state !== 'playing') return;
      }
      if (P.r >= K.waveMax) e.pulse = null;
    }
    if (e.ward) {
      const decoy = lureFor(e);                          // a lantern draws a raider off its pillar, and it gnaws the lantern instead
      if (decoy) {
        _tmpA.copy(decoy.pos).sub(e.pos); const dl = _tmpA.length();
        if (dl > T.items.lure.contact) e.pos.addScaledVector(_tmpA.multiplyScalar(1 / (dl || 1)), e.wardSpeed * dt);
        else hurtLure(decoy, T.items.lure.dps * dt);
        e.atk = T.campaign.wardWindup;
      } else driveWard(e, dt);
      if (e.realm === S.realm && e.pos.distanceTo(S.pos) < T.enemy.contactRadius && S.invuln <= 0 && S.dashRemaining <= 0) {
        takeHit({ kind: 'contact', id: e.id }); if (S.state !== 'playing') return;
      }
      continue;
    }
    if (e.stun > 0) { e.stun -= dt; continue; }      // shoved by a spellbook pulse or the Bellstone
    if (e.hunter) { driveHunter(e, dt, roundOv()); continue; }   // Ghost Hunt: a ranged ghost lives in its own world, whichever one you are in
    const from = _tmpC.copy(e.pos);
    // a decoy lantern in the ghost's realm draws it instead of the player (aim, approach and bites all go to the lantern)
    const lure = lureFor(e);
    _tmpA.copy(lure ? lure.pos : S.pos).sub(e.pos);
    const d = _tmpA.length();
    if (d > 0.01) _tmpB.copy(_tmpA).multiplyScalar(1 / d); else _tmpB.set(0, 0);
    const dp = lure ? e.pos.distanceTo(S.pos) : d;       // distance to the player, for contact
    if (e.realm !== S.realm && !e.pursue) {             // drifting, harmless (still gnaws a lantern it reaches). Outrun ghosts keep up the chase in both worlds
      e.pos.addScaledVector(_tmpB, T.enemy.inactiveDrift * dt);
      if (lure && d < T.items.lure.contact) hurtLure(lure, T.items.lure.dps * dt);
      continue;
    }
    const K = T.spirits;
    if (e.wisp) {
      if (d < T.enemy.wispKeepMin) e.pos.addScaledVector(_tmpB, -T.enemy.wispSpeed * dt); else if (d > T.enemy.wispKeepMax) e.pos.addScaledVector(_tmpB, T.enemy.wispSpeed * dt);
      e.shoot -= dt;
      e.charge = e.shoot < T.enemy.wispChargeWindow ? 1 - e.shoot / T.enemy.wispChargeWindow : 0;
      if (e.shoot <= 0) { spawnProjectile(e.pos, _tmpB, e.realm); e.shoot = T.enemy.wispShootInterval; }
    } else if (e.kind === 'moth') {
      // fast, weaving chaser: forward plus a sideways sine so a straight dash has to lead it
      e.zig += dt * K.moth.zigFreq;
      e.pos.addScaledVector(_tmpB, K.moth.speed * dt);
      e.pos.x += -_tmpB.y * Math.cos(e.zig) * K.moth.zig * dt * 2; e.pos.y += _tmpB.x * Math.cos(e.zig) * K.moth.zig * dt * 2;
    } else if (e.kind === 'bell') {
      if (d < K.bell.keepMin) e.pos.addScaledVector(_tmpB, -K.bell.speed * dt); else if (d > K.bell.keepMax) e.pos.addScaledVector(_tmpB, K.bell.speed * dt);
      if (!e.pulse) {
        e.shoot -= dt;
        e.charge = e.shoot < K.bell.windup ? 1 - e.shoot / K.bell.windup : 0;
        if (e.shoot <= 0) { e.pulse = { x: e.pos.x, z: e.pos.y, r: 0.3, hit: false }; e.shoot = K.bell.interval; e.charge = 0; emitEvent('bell_toll', { id: e.id, realm: e.realm }); Sfx.toll(); }
      }
    } else if (e.kind === 'bloom') {
      // rooted: barely creeps, fires a fan of pollen
      e.pos.addScaledVector(_tmpB, K.bloom.creep * dt);
      e.shoot -= dt;
      e.charge = e.shoot < K.bloom.windup ? 1 - e.shoot / K.bloom.windup : 0;
      if (e.shoot <= 0) {
        const a0 = Math.atan2(_tmpB.y, _tmpB.x);
        for (let k = 0; k < K.bloom.shots; k++) {
          const a = a0 + (k - (K.bloom.shots - 1) / 2) * K.bloom.spread;
          spawnProjectile(e.pos, new THREE.Vector2(Math.cos(a), Math.sin(a)), e.realm, COL.pink);
        }
        e.shoot = K.bloom.interval;
      }
    } else if (e.kind === 'choir') e.pos.addScaledVector(_tmpB, K.choir.speed * dt);
    else e.pos.addScaledVector(_tmpB, (e.spd ?? (T.enemy.wandererSpeed + S.elapsed * T.enemy.wandererSpeedPerSec)) * (ot.on ? ot.pursuit : 1) * dt);
    if (motion()) {
      // Obstacles (fountain, realm walls): chasers push straight at the player, so some get pinned. Each ghost has a fixed
      // "wit" (from its id, so no rng is consumed). A pinned ghost notices after a delay (quick-witted ~0.3 s, dim ~5 s), then
      // sidesteps along the obstacle for a moment and resumes the chase.
      const D = T.enemy.detour, step = e.pos.distanceTo(from);
      if (e.detourT > 0) {
        e.detourT -= dt;
        const a = D.angle * e.detourSide;
        e.pos.set(from.x + (_tmpB.x * Math.cos(a) - _tmpB.y * Math.sin(a)) * step, from.y + (_tmpB.x * Math.sin(a) + _tmpB.y * Math.cos(a)) * step);
      }
      e.pos.copy(travel(from, e.pos, e.realm).pos);
      if (step > 1e-4 && d > T.enemy.contactRadius + 1) {
        if (e.pos.distanceTo(from) < step * D.pinned) {
          e.stuck = (e.stuck || 0) + dt;
          const wit = ((Math.sin(e.id * 12.9898) * 43758.5453) % 1 + 1) % 1;
          if (!(e.detourT > 0) && e.stuck > D.minDelay + Math.pow(wit, 1.5) * D.spread) {
            e.detourT = D.time * (0.7 + wit * 0.6); e.detourSide = wit < 0.5 ? 1 : -1; e.stuck = 0;
          }
        } else e.stuck = Math.max(0, (e.stuck || 0) - dt * 2);
      }
    } else {
      e.pos.x = THREE.MathUtils.clamp(e.pos.x, -T.arena.x + T.arena.enemyPad, T.arena.x - T.arena.enemyPad);
      e.pos.y = THREE.MathUtils.clamp(e.pos.y, -T.arena.z + T.arena.enemyPad, T.arena.z - T.arena.enemyPad);
    }
    if (lure && d < T.items.lure.contact) hurtLure(lure, T.items.lure.dps * dt);
    if (e.realm === S.realm && dp < T.enemy.contactRadius && S.invuln <= 0 && S.dashRemaining <= 0) {
      takeHit({ kind: 'contact', id: e.id });
      if (lure) { _tmpB.copy(S.pos).sub(e.pos); const l = _tmpB.length(); if (l > 0.01) _tmpB.multiplyScalar(1 / l); }
      e.pos.addScaledVector(_tmpB, -T.enemy.contactKnockback); if (S.state !== 'playing') return;
    }
  }
  // gentle separation so ghosts don't stack
  for (let i = 0; i < world.enemies.length; i++) for (let j = i + 1; j < world.enemies.length; j++) {
    const a = world.enemies[i], b = world.enemies[j], dd = a.pos.distanceTo(b.pos);
    if (dd < T.enemy.separation && dd > 0.001) {
      _tmpA.copy(b.pos).sub(a.pos).multiplyScalar((T.enemy.separation - dd) / dd * 0.5);
      a.pos.sub(_tmpA); b.pos.add(_tmpA);
    }
  }
  // world.projectiles
  for (const b of [...world.projectiles]) {
    if (loot.freeze > 0 && b.realm === S.realm) continue;
    const prev = b.ot ? b.pos.clone() : null;
    b.pos.addScaledVector(b.dir, (b.speed ?? T.projectile.speed) * dt); b.life -= dt;
    // Overtime shots are swept against every wall of their own world (a wall beats the player on a tie); campaign shots keep the point test
    if (b.ot ? segBlocked(prev, b.pos, b.realm, 0.15) : shotBlocked(b.pos, b.realm)) b.life = 0;
    if (fx() < dt * 30 && b.realm === S.realm) emit(b.pos.x, 0.7, b.pos.y, { n: 1, color: COL.violet, speed: 0.2, up: 0.2, life: 0.3, grav: 0 });
    if (b.life > 0) for (const l of loot.lures) if (l.realm === b.realm && l.hp > 0 && b.pos.distanceTo(l.pos) < 0.55) { hurtLure(l, 1); b.life = 0; break; }
    if (b.life > 0 && b.realm === S.realm && b.pos.distanceTo(S.pos) < T.projectile.hitRadius && S.invuln <= 0) { takeHit({ kind: 'projectile' }); b.life = 0; if (S.state !== 'playing') return; }
    if (Math.abs(b.pos.x) > T.arena.x + 1 || Math.abs(b.pos.y) > T.arena.z + 1) b.life = 0;
    if (b.life <= 0) { scene.remove(b.node); world.projectiles = world.projectiles.filter(x => x !== b); }
  }
  if (campaign.boss && campaign.boss.hp > 0 && S.realm === campaign.boss.realm && campaign.boss.mode !== 'run' && !bossIntangible(campaign.boss) && S.pos.distanceTo(campaign.boss.pos) < T.campaign.bossRadius && S.invuln <= 0 && S.dashRemaining <= 0) {
    takeHit({ kind: 'boss' }); if (S.state !== 'playing') return;
  }
  tickLoot(dt);
  if (S.mode === 'overtime') { otPost(); return; }          // damage above was resolved first: a hit on the final tick beats the round clear
  const sig = tickCampaign(dt);
  if (sig === 'hurt') { takeHit({ kind: 'boss' }); if (S.state !== 'playing') return; }
  else if (sig === 'win') { winRun(); return; }
  else if (sig === 'lose') { finish(false); return; }
}
