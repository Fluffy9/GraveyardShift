// Hollow Grounds: dropped souls bob and spin, carried souls orbit the player, banking flashes the shrine.
import { scene } from '../render.js';
import { S } from '../state.js';
import { PROTOS } from '../assets.js';
import { on } from '../sim/events.js';
import { fxSparks } from '../vfx.js';
import { campaign } from '../campaign/state.js';

on('souls_banked', () => fxSparks(null, 0, 1.2, 0, { n: 30, color: 0x5ff0d8 }));

const carried = [];
function carriedOrb(i) {
  while (carried.length <= i) { const o = PROTOS.soul_orb.clone(true); o.scale.setScalar(0.7); scene.add(o); carried.push(o); }
  return carried[i];
}

export function tick(t, lv) {
  const s = campaign.souls;
  for (const o of s?.orbs || []) if (o.node) { o.node.position.y = 0.1 + Math.sin(t * 3 + o.x) * 0.08; o.node.rotation.y = t * 2 + o.z; }
  const n = lv?.kind === 'souls' ? Math.min(12, s.carried) : 0;
  carried.forEach((o, i) => { o.visible = i < n; });
  for (let i = 0; i < n; i++) {
    const o = carriedOrb(i), a = t * 2.2 + i / n * Math.PI * 2, r = 0.75 + (i % 2) * 0.15;
    o.visible = true; o.position.set(S.pos.x + Math.cos(a) * r, 0.7 + Math.sin(t * 3 + i) * 0.12, S.pos.y + Math.sin(a) * r);
  }
}
