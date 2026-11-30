// Level kind "boss" (The Bell Tower): the Hollow Warden.
//
// He walks a fixed loop calling attacks (rings, then strikes from phase 2). Every Nth attack he charges to the next
// corner, perches, rings, and from phase 2 sweeps his lanterns; in phase 3 two hollow decoys perch at the neighbouring
// corners and he flips worlds on a timer. Each phase change sends him out through the camera and back up a floor portal.
// He can only be hurt by a dash through him in his own world; every hit flips his world.
//
// Modes:  patrol -> charge -> run -> perch -> return -> patrol
//         (phase change) rage -> flyout -> away -> portal -> emerge -> return
import * as THREE from 'three';
import { TUNING as T } from '../tuning.js';
import { S, world } from '../state.js';
import { spawnEnemy, removeEnemy } from '../entities.js';
import { emitEvent } from '../sim/events.js';
import { rng } from '../sim/rng.js';
import { playScene } from '../story.js';
import { Sfx } from '../sfx.js';
import { campaign, exposed } from './state.js';
import * as gears from './gears.js';

// Modes where he cannot be hurt and does not hurt: the phase-change exit, the time away, and the climb out of the portal.
const INTANGIBLE = ['rage', 'flyout', 'away', 'portal', 'emerge'];
export const bossIntangible = b => INTANGIBLE.includes(b.mode);

// 0, 1 or 2, by fraction of health (12 hp: 9+ / 5+ / below)
export function bossPhase() {
  const f = (campaign.boss?.hp ?? 0) / T.campaign.bossHp;
  if (f >= 0.75) return 0; if (f >= 5 / 12) return 1; return 2;
}

export function clear() { campaign.boss = null; campaign.attacks = []; gears.clear(); Sfx.bossMusic(false); }

export function init() {
  Sfx.bossMusic(true);                                        // the Warden's theme takes over from the run score
  campaign.boss = { hp: T.campaign.bossHp, realm: 1, cd: T.campaign.bossFirstAttack, hitThisDash: false, pos: new THREE.Vector2(0, 0), vel: new THREE.Vector2(), mode: 'patrol', modeT: 0, wp: 0, n: 0, corner: 0, target: null, ringed: false, swept: false, decoys: [], flipT: T.campaign.bossFlip, flipTold: false };
  campaign.attacks = []; gears.init();
  for (let i = 0; i < T.campaign.bossStartAdds; i++) spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(i) * 4, Math.sin(i) * 3) });
}

// ---------- movement ----------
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
// Index of the patrol stop closest to him (where he rejoins the loop).
function nearestStop(b) {
  let best = 0, bd = Infinity;
  T.campaign.bossRoute.forEach(([x, z], i) => { const d = Math.hypot(x - b.pos.x, z - b.pos.y); if (d < bd) { bd = d; best = i; } });
  return best;
}
const setMode = (b, mode, extra) => { b.mode = mode; emitEvent('boss_move', { mode, ...extra }); };

function moveBoss(b, dt, phase) {
  const C = T.campaign;
  switch (b.mode) {
    case 'patrol': {
      const [wx, wz] = C.bossRoute[b.wp];
      if (steer(b, wx, wz, C.bossSpeed[phase], dt) < 0.35) b.wp = (b.wp + 1) % C.bossRoute.length;
      break;
    }
    case 'charge':                                       // plants his feet and gathers himself; the corner is marked on the floor
      b.vel.multiplyScalar(Math.max(0, 1 - 8 * dt));
      b.modeT -= dt;
      if (b.modeT <= 0) setMode(b, 'run');
      break;
    case 'run':
      if (steer(b, b.target[0], b.target[1], C.bossRunSpeed, dt, 14) === 0) {
        b.mode = 'perch'; b.modeT = C.bossPerch[phase]; b.ringed = false; b.swept = false; b.vel.set(0, 0);
        if (phase >= 2) {                                // last phase: two hollow copies at the neighbouring corners
          const i = (b.corner - 1) % C.bossCorners.length, n = C.bossCorners.length;
          b.decoys = [(i + 1) % n, (i + n - 1) % n].map(k => ({ pos: new THREE.Vector2(C.bossCorners[k][0], C.bossCorners[k][1]), hit: false }));
        }
        emitEvent('boss_move', { mode: 'perch' });
      }
      break;
    case 'perch':
      b.modeT -= dt;
      if (!b.ringed && b.modeT <= C.bossPerch[phase] - C.bossPerchRing) {
        b.ringed = true; pushAttack('ring', b.pos.x, b.pos.y);
        for (const d of b.decoys) if (!d.hit) pushAttack('ring', d.pos.x, d.pos.y);
      }
      if (!b.swept && phase >= 1 && b.modeT <= C.bossPerch[phase] - C.bossPerchRing - C.sweepAfter) { b.swept = true; pushSweep(b, phase); }
      if (b.modeT <= 0) {                                // rejoin the patrol at the nearest stop
        b.wp = nearestStop(b); b.target = null; b.decoys = [];
        setMode(b, 'return');
      }
      break;
    case 'rage':                                         // phase change: hold still, invulnerable, then fly out
      b.modeT -= dt;
      if (b.modeT <= 0) { b.modeT = C.bossFlyout; setMode(b, 'flyout'); }
      break;
    case 'flyout':                                       // he flies at the camera and is gone
      b.modeT -= dt;
      if (b.modeT <= 0) {
        b.mode = 'away'; b.modeT = C.bossAway[phase] || 5; campaign.attacks = []; campaign.gearCd = Math.min(campaign.gearCd, 0.6);
        const room = Math.max(0, Math.round(C.bossAddCap * T.difficulty.count) - world.enemies.length);
        for (let i = 0; i < Math.min(Math.round(C.awayGhosts * T.difficulty.bossAdds * T.difficulty.count), room); i++) spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(i * 2.1 + 1) * 5, Math.sin(i * 2.1 + 1) * 3.5) });
        emitEvent('boss_move', { mode: 'away' });
      }
      break;
    case 'away':
      b.modeT -= dt;
      if (b.modeT <= 0) {                                // he returns through the floor, as far from you as the portals allow
        let best = C.bossPortals[0], bd = -1;
        for (const q of C.bossPortals) { const d = Math.hypot(q[0] - S.pos.x, q[1] - S.pos.y); if (d > bd) { bd = d; best = q; } }
        b.pos.set(best[0], best[1]); b.modeT = C.bossPortal;
        setMode(b, 'portal', { x: best[0], z: best[1] });
      }
      break;
    case 'portal':
      b.modeT -= dt;
      if (b.modeT <= 0) { b.mode = 'emerge'; b.modeT = C.bossEmerge; pushAttack('ring', b.pos.x, b.pos.y); emitEvent('boss_move', { mode: 'emerge' }); }
      break;
    case 'emerge':
      b.modeT -= dt;
      if (b.modeT <= 0) {
        b.wp = nearestStop(b); b.cd = C.bossEmergeCd; S.invuln = Math.max(S.invuln, C.bossEmergeGrace);
        setMode(b, 'return');
      }
      break;
    case 'return': {
      const [wx, wz] = C.bossRoute[b.wp];
      if (steer(b, wx, wz, C.bossReturnSpeed, dt) < 0.35) b.mode = 'patrol';
      break;
    }
  }
}

// ---------- attacks ----------
// ring: a shockwave expanding from (ox, oz) after its tell. strike: a slam on where you stood, live for a short window.
// sweep: both lanterns as one rotating bar through him (phase 2+). Every attack belongs to the world you were in when called.
// Timings from tuning (campaign.ring / campaign.strike); the telegraphs (campaignfx/warden.js) read the same numbers.
const ringSpeed = () => T.campaign.ring.speed * T.difficulty.ring;

function pushSweep(b, phase) {
  const ang0 = Math.atan2(S.pos.y - b.pos.y, S.pos.x - b.pos.x);          // starts aimed at you
  campaign.attacks.push({ kind: 'sweep', realm: S.realm, age: 0, hit: false, ox: b.pos.x, oz: b.pos.y, ang0, dir: b.n % 2 ? 1 : -1, w: T.campaign.sweepSpeed[phase], r: 0 });
}
export const sweepAngle = a => a.ang0 + a.dir * a.w * Math.max(0, a.age - T.campaign.sweepDelay);
function pushAttack(kind, ox, oz) {
  campaign.attacks.push({ kind, realm: S.realm, age: 0, hit: false, x: S.pos.x, z: S.pos.y, ox, oz, r: 0 });
}

// Advance one attack; returns true if it hit you this step.
function attackHits(a, dt) {
  const C = T.campaign;
  a.age += dt;
  const RING_TELL = C.ring.tell;
  if (a.kind === 'ring' && a.age > RING_TELL) a.r += ringSpeed() * dt;   // keeps growing after a hit: the visuals draw it
  if (a.hit) return false;
  if (a.kind === 'ring') {
    if (a.age <= RING_TELL) return false;
    const prev = a.r - ringSpeed() * dt, dist = Math.hypot(S.pos.x - a.ox, S.pos.y - a.oz);
    return dist <= a.r + 0.4 && dist >= prev - 0.4 && exposed(a.realm);
  }
  if (a.kind === 'sweep') {
    if (a.age <= C.sweepDelay) return false;
    const th = sweepAngle(a), dx = S.pos.x - a.ox, dz = S.pos.y - a.oz;
    const along = dx * Math.cos(th) + dz * Math.sin(th), perp = -dx * Math.sin(th) + dz * Math.cos(th);
    return Math.abs(perp) < C.sweepHalf && Math.abs(along) < C.sweepLen && exposed(a.realm);
  }
  return a.age >= RING_TELL && a.age <= C.strike.end && Math.hypot(S.pos.x - a.x, S.pos.y - a.z) <= C.strike.r && exposed(a.realm);
}
const attackLife = a => (a.kind === 'ring' ? T.campaign.ring.life : a.kind === 'sweep' ? T.campaign.sweepDelay + T.campaign.sweepLife : T.campaign.strike.life);

// While walking his loop he calls an attack every few seconds, and keeps a few ghosts (and from phase 2 one Bell Imp) around.
function callAttack(b, phase) {
  const C = T.campaign;
  const kind = phase === 0 || rng.chance(0.5) ? 'ring' : 'strike';
  pushAttack(kind, b.pos.x, b.pos.y);
  b.cd = C.bossAttackCd[phase] * T.difficulty.bossCd;
  b.n++;
  if (b.n % C.bossCornerEvery[phase] === 0) {              // every Nth attack: charge to the next corner in the fixed order
    b.mode = 'charge'; b.modeT = C.bossCharge; b.target = C.bossCorners[b.corner++ % C.bossCorners.length];
    emitEvent('boss_move', { mode: 'charge', x: b.target[0], z: b.target[1] });
  }
  const addCap = Math.max(1, Math.round(C.bossAddCap * T.difficulty.count * T.difficulty.bossAdds));
  if (world.enemies.length < addCap) {
    const room = Math.min(addCap, addCap + 3 - world.enemies.length);
    const bell = phase >= 1 && !world.enemies.some(e => e.kind === 'bell');
    for (let i = 0; i < room; i++) spawnEnemy({ wisp: false, kind: bell && i === 0 ? 'bell' : undefined, realm: i % 2, pos: new THREE.Vector2(Math.cos(i) * 4, Math.sin(i) * 3) });
  }
}

export function tick(dt) {
  const b = campaign.boss; if (!b || b.hp <= 0) return null;
  const phase = bossPhase(), C = T.campaign;
  moveBoss(b, dt, phase);
  const gearHurt = gears.tick(dt, b, phase);
  if (phase === 2 && !bossIntangible(b)) {                  // phase 3: he changes worlds on his own, with a tell first
    b.flipT -= dt;
    if (b.flipT <= C.bossFlipTell && !b.flipTold) { b.flipTold = true; emitEvent('boss_flip', { tell: true }); }
    if (b.flipT <= 0) { b.realm = 1 - b.realm; b.flipT = C.bossFlip; b.flipTold = false; emitEvent('boss_flip', { tell: false, realm: b.realm }); }
  }
  if (b.mode === 'patrol') {                                // he only calls attacks while walking his loop
    b.cd -= dt;
    if (b.cd <= 0) callAttack(b, phase);
  }
  for (const a of campaign.attacks) if (attackHits(a, dt)) { a.hit = true; return 'hurt'; }
  campaign.attacks = campaign.attacks.filter(a => a.age < attackLife(a));
  return gearHurt ? 'hurt' : null;
}

// ---------- taking hits ----------
// A dash through him in his world: one hp, and he flips world. Returns false (no hit), true, or 'dead'.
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
    emitEvent('boss_defeated', {}); Sfx.bossMusic(false);
    campaign.pending = 'clear';
    return 'dead';
  }
  if (bossPhase() > before) startRage(b, bossPhase());
  return true;
}
// A phase change: he stops, cannot be hurt, rears up and barks one line (the game freezes for it), then flies out.
function startRage(b, phase) {
  b.mode = 'rage'; b.vel.set(0, 0); b.decoys = []; b.target = null; campaign.attacks = [];
  emitEvent('boss_phase', { phase: phase + 1 });
  b.modeT = T.campaign.bossRage;                            // with no bark (story off, bots) the rage animation still plays this long
  let shown = false;                                        // playScene runs the callback at once when it declines to show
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

export const hudLine = (lv, c) => (campaign.boss ? `${lv.name}  ${c.boss.replace('{hp}', campaign.boss.hp)}` : lv.name);
export function snapshot() {
  const b = campaign.boss;
  return { boss: b ? { hp: b.hp, realm: b.realm, mode: b.mode, x: b.pos.x, z: b.pos.y, phase: bossPhase() + 1, decoys: b.decoys.filter(d => !d.hit).length, gears: campaign.gears.length } : null };
}
