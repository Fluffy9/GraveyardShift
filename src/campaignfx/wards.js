// The Last Ward: pillar models follow their health (intact / damaged / broken), sparks fly while raiders chew on one,
// and a billboarded health bar floats over every damaged pillar (green, amber, red; flashes white when hit).
import * as THREE from 'three';
import { scene, camera } from '../render.js';
import { TUNING } from '../tuning.js';
import { on } from '../sim/events.js';
import { setWardState } from '../sets.js';
import { fxSparks } from '../vfx.js';
import { campaign } from '../campaign/state.js';

const seen = [];                                     // last frame's { state, hp, spark } per pillar
on('level_started', () => { seen.length = 0; });
on('ot_stage_started', () => { seen.length = 0; });
on('ward_destroyed', e => { const w = campaign.wards[e.id]; if (w) fxSparks(null, w.x, 1.4, w.z, { n: 40, color: 0xff9a3c }); });

// ---------- health bars ----------
const bars = [];
function bar(i) {
  if (bars[i]) return bars[i];
  const g = new THREE.Group(); g.visible = false; g.renderOrder = 50; scene.add(g);
  const mk = (w, color, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.16), new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, depthWrite: false })); m.position.z = z; m.renderOrder = 50 + z * 100; g.add(m); return m; };
  const edge = mk(1.5, 0x120e1a, 0), back = mk(1.38, 0x3a2a44, 0.001), fill = mk(1.38, 0x6fe08a, 0.002);
  return (bars[i] = { g, edge, back, fill, flash: 0 });
}
const OK = new THREE.Color(0x6fe08a), MID = new THREE.Color(0xf2b35a), LOW = new THREE.Color(0xe0484f), HIT = new THREE.Color(0xffffff);
function tickBars(dt) {
  const max = TUNING.campaign.wardHp;
  campaign.wards.forEach((w, i) => {
    const b = bar(i), prev = seen[i];
    if (prev && w.hp < prev.hp) b.flash = 1;
    b.flash = Math.max(0, b.flash - dt * 4);
    if (!w.alive || w.hp >= max - 0.01) return;
    const f = Math.max(0, Math.min(1, w.hp / max));
    b.g.visible = true;
    b.g.position.set(w.x, 2.6, w.z); b.g.quaternion.copy(camera.quaternion);
    b.fill.scale.x = Math.max(0.001, f); b.fill.position.x = -0.69 * (1 - f);
    b.fill.material.color.copy(f > 0.5 ? OK : f > 0.25 ? MID : LOW).lerp(HIT, b.flash * 0.7);
    b.g.scale.setScalar(1.35 * (1 + b.flash * 0.15));
  });
}

export function tick(t, dt, lv) {
  for (const b of bars) if (b) b.g.visible = false;
  if (lv?.kind !== 'wards') return;
  tickBars(dt);
  campaign.wards.forEach((w, i) => {
    const state = !w.alive ? 'broken' : w.hp > 50 ? 'intact' : 'damaged';
    const prev = seen[i];
    if (!prev || prev.state !== state) setWardState(i, state);
    if (prev && w.hp < prev.hp && t - (prev.spark || 0) > 0.3) { fxSparks(null, w.x, 1.0, w.z, { n: 5, color: 0xffb85b }); prev.spark = t; }
    seen[i] = { state, hp: w.hp, spark: prev?.spark || 0 };
  });
}
