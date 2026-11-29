// Level kind "wards" (The Last Ward): five waves of raiders walk to the nearest standing pillar and chew on it.
// Clear every wave with at least one pillar standing; every pillar left pays a bonus.
import * as THREE from 'three';
import { TUNING as T } from '../tuning.js';
import { S, world } from '../state.js';
import { spawnEnemy } from '../entities.js';
import { emitEvent } from '../sim/events.js';
import { rng } from '../sim/rng.js';
import { WARD_SPOTS } from '../levels/registry.js';
import { campaign } from './state.js';

// n: raiders in the wave (scaled by tier count), arriving in groups of `size`, `intra` s apart inside a group and `gap` s between groups.
const WAVE = [
  { n: 12, size: 4, gap: 2.5, intra: 0.18, speed: 1.3, dps: 5 },
  { n: 20, size: 5, gap: 1.8, intra: 0.18, speed: 1.5, dps: 6 },
  { n: 30, size: 6, gap: 1.8, intra: 0.18, speed: 1.7, dps: 7 },
  { n: 38, size: 6, gap: 1.6, intra: 0.18, speed: 1.85, dps: 8 },
  { n: 46, size: 7, gap: 1.5, intra: 0.16, speed: 2.0, dps: 9 },
];
const ATTACK_WINDUP = 0.45;                      // s a raider stands at a pillar before it starts doing damage

export function clear() { campaign.wards = []; }

export function init() {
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

export function tick(dt) {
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
      e.ward = true; e.wardSpeed = w.speed * T.difficulty.wardSpeed; e.dps = w.dps * T.difficulty.wardDps; e.atk = ATTACK_WINDUP;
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

// Raider AI (called per raider by the enemy update): walk to the nearest standing pillar, wind up, then drain it.
export function driveWard(e, dt) {
  const live = campaign.wards.filter(w => w.alive);
  if (!live.length) return;
  live.sort((a, b) => (a.x - e.pos.x) ** 2 + (a.z - e.pos.y) ** 2 - ((b.x - e.pos.x) ** 2 + (b.z - e.pos.y) ** 2) || a.id - b.id);
  const t = live[0];
  const dir = new THREE.Vector2(t.x - e.pos.x, t.z - e.pos.y);
  const d = dir.length() || 1;
  e.pos.addScaledVector(dir.multiplyScalar(1 / d), e.wardSpeed * dt);
  if (d >= T.campaign.wardAttack) { e.atk = ATTACK_WINDUP; return; }
  e.atk = Math.max(0, (e.atk ?? ATTACK_WINDUP) - dt);
  if (e.atk > 0) return;
  t.hp = Math.max(0, t.hp - e.dps * dt);
  if (t.hp <= 0 && t.alive) { t.alive = false; emitEvent('ward_destroyed', { id: t.id }); }
}

export const hudLine = (lv, c) => `${lv.name}  ${c.wards.replace('{n}', campaign.wards.filter(w => w.alive).length)}`;
export const snapshot = () => ({ wards: campaign.wards.map(w => w.hp) });
