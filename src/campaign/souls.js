// Level kind "souls" (Hollow Grounds): banished ghosts drop souls; carry them to the shrine in the middle to bank them.
// Getting hit scatters what you carry. Carrying souls makes you a little faster (speedBonus).
import * as THREE from 'three';
import { TUNING as T } from '../tuning.js';
import { S, world } from '../state.js';
import { scene } from '../render.js';
import { spawnEnemy } from '../entities.js';
import { emitEvent } from '../sim/events.js';
import { rng } from '../sim/rng.js';
import { PROTOS } from '../assets.js';
import { loot } from '../loot.js';
import { campaign, level } from './state.js';

const fresh = () => ({ carried: 0, banked: 0, orbs: [], lock: 0 });

function orbMesh(x, z) {
  const m = PROTOS.soul_orb ? PROTOS.soul_orb.clone(true) : new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xb9a1e8 }));
  m.position.set(x, 0.1, z); m.userData.soul = true; scene.add(m); return m;
}

export function clear() {
  for (const o of campaign.souls.orbs) scene.remove(o.node);
  campaign.souls = fresh();
}

export function init() {
  campaign.souls = { ...fresh(), next: T.campaign.soulSpawn.first };
  // opening spawns stay off the shrine: a near trio to bank quickly, then six around the perimeter
  for (const [x, z] of [[-3.6, 2.4], [3.6, 2.4], [0, -4.2]]) spawnEnemy({ wisp: false, realm: 1, pos: new THREE.Vector2(x, z) });
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5; spawnEnemy({ wisp: false, realm: i % 2, pos: new THREE.Vector2(Math.cos(a) * 8.2, Math.sin(a) * 6.2) }); }
}

export const speedBonus = () => (campaign.level?.kind === 'souls'
  ? T.campaign.soulSpeed * Math.min(campaign.souls.carried, T.campaign.soulSpeedCap) : 0);

// A banished ghost leaves its soul where it fell.
export function onBanish(e) {
  if (level()?.kind !== 'souls' || S.hp <= 0) return;
  campaign.souls.orbs.push({ x: e.pos.x, z: e.pos.y, node: orbMesh(e.pos.x, e.pos.y), id: e.id });
}

// Getting hit throws every carried soul out in a ring around you, and you can't pick them back up for a moment.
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

export function tick(dt) {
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
  }
  if (s.banked >= T.campaign.soulGoal) return 'clear';
  s.next -= dt;
  if (s.next <= 0 && world.enemies.length < T.campaign.soulCap) {
    const edge = rng.int(4);
    const p = new THREE.Vector2(rng.range(-1, 1) * 8, rng.range(-1, 1) * 6);
    if (edge === 0) p.x = -8; else if (edge === 1) p.x = 8; else if (edge === 2) p.y = -6; else p.y = 6;
    const K = T.campaign.soulSpawn, burst = campaign.t > K.pairsAfter ? 2 : 1;
    // after the opening, some of the arrivals are Lantern Moths: faster souls to chase down
    for (let i = 0; i < burst && world.enemies.length < T.campaign.soulCap; i++) spawnEnemy({ wisp: false, kind: campaign.t > K.mothsAfter && rng.chance(K.mothChance) ? 'moth' : undefined, pos: p.clone() });
    s.next = Math.max(K.gapMin, K.gap - campaign.t * K.gapDrop) / T.difficulty.count;
  }
  return null;
}

export const hudLine = (lv, c) => `${lv.name}  ${c.souls.replace('{have}', campaign.souls.banked).replace('{need}', T.campaign.soulGoal)}`;
export const snapshot = () => ({ souls: { carried: campaign.souls.carried, banked: campaign.souls.banked, orbs: campaign.souls.orbs.length } });
