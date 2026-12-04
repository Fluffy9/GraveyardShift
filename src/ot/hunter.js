// Ghost Hunt (Catacombs): evasive ranged ghosts. Each one keeps a medium range from the player, backs off when you close in, stops
// to telegraph a shot, and fires toward where you stand at release. They live in their own realm whatever world the player is in, so a
// realm barrier is cover and the other world is safe. All numbers are the P defaults in ot/config.js (HUNT).
import * as THREE from 'three';
import { TUNING as T } from '../tuning.js';
import { S } from '../state.js';
import { travel, segBlocked, blocked } from '../stage.js';
import { spawnProjectile } from '../entities.js';
import { emitEvent } from '../sim/events.js';
import { COL } from '../config.js';
import { HUNT } from './config.js';

const _to = new THREE.Vector2(), _step = new THREE.Vector2(), _h = new THREE.Vector2();
const RAD = 0.35;

// deterministic retreat heading: straight away first, then alternating 22.5 degree swings, then the sideways headings; the first one
// whose next 0.9 m is free (and stays inside the arena) wins. `side` is fixed per ghost, so there is no randomness here.
function pickHeading(e, away, d) {
  const base = Math.atan2(away.y, away.x), H = e.hunter;
  for (let k = 0; k <= 8; k++) {
    const swing = k === 0 ? 0 : Math.ceil(k / 2) * (Math.PI / 8) * ((k % 2 ? 1 : -1) * H.side);
    const a = base + swing;
    _h.set(Math.cos(a), Math.sin(a));
    const probe = e.pos.clone().addScaledVector(_h, 0.9);
    if (Math.abs(probe.x) > T.arena.x - 0.7 || Math.abs(probe.y) > T.arena.z - 0.7) continue;
    if (blocked(probe, e.realm, RAD)) continue;
    return _h.clone();
  }
  const a = base + (Math.PI / 2) * H.side;               // boxed in: slide along whatever is behind us
  return new THREE.Vector2(Math.cos(a), Math.sin(a));
}

export function driveHunter(e, dt, o) {
  const H = e.hunter, P = S.pos;
  _to.copy(P).sub(e.pos);
  const d = _to.length() || 0.001;
  H.cool -= dt;
  // winding up: stand still; a wall in the way cancels the shot and the ghost waits a beat before trying again
  if (H.wind > 0) {
    if (segBlocked(e.pos, P, e.realm, 0.15)) { H.wind = 0; e.charge = 0; H.cool = Math.max(H.cool, HUNT.lingerAfterBlock); return; }
    H.wind -= dt; e.charge = 1 - Math.max(0, H.wind) / HUNT.windup;
    if (H.wind <= 0) {
      e.charge = 0; H.cool = o.shotInterval;
      const dir = P.clone().sub(e.pos).normalize();       // aimed at where the player stands at release
      spawnProjectile(e.pos, dir, e.realm, e.realm ? COL.lavender : COL.amber, { speed: o.shotSpeed * T.player.speed, life: HUNT.shotLife, ot: true });
      emitEvent('ot_shot', { id: e.id, realm: e.realm });
    }
    return;
  }
  e.charge = 0;
  // movement
  let speed = 0, dir = null;
  H.commit = Math.max(0, H.commit - dt);
  if (d < HUNT.retreatBelow) {
    if (H.commit <= 0 || !H.heading) { H.heading = pickHeading(e, _to.clone().multiplyScalar(-1 / d), d); H.commit = 0.35; }
    dir = H.heading; speed = o.retreat * T.player.speed;
  } else if (d > HUNT.holdBelow) { H.heading = null; dir = _to.clone().multiplyScalar(1 / d); speed = HUNT.approach; }
  else H.heading = null;                                     // hold position
  if (dir && speed > 0) {
    const from = e.pos.clone();
    _step.copy(from).addScaledVector(dir, speed * dt);
    e.pos.copy(travel(from, _step, e.realm).pos);
    const moved = e.pos.distanceTo(from), want = speed * dt;
    // pinned against a wall or the arena edge: swap sides and commit to a sideways run, so it never pushes into the same spot forever
    H.stuck = moved < want * 0.25 ? H.stuck + dt : Math.max(0, H.stuck - dt * 2);
    if (H.stuck > 0.3) { H.stuck = 0; H.side = -H.side; H.heading = new THREE.Vector2(-_to.y / d * H.side, _to.x / d * H.side); H.commit = 0.7; }
  }
  // line of sight clear, in range and ready: start the telegraph
  if (H.cool <= 0 && d <= HUNT.fireRange && !segBlocked(e.pos, P, e.realm, 0.15)) H.wind = HUNT.windup;
}
