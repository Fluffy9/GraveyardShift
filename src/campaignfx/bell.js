// Bell Imp: a flickering wind-up circle (the reach of the coming wave), then the expanding shockwave band.
import * as THREE from 'three';
import { S, world } from '../state.js';
import { TUNING } from '../tuning.js';
import { telePool } from './telegraph.js';

const BELL = new THREE.Color(0x9fd4ff);
const pulses = telePool(0.07);

export function tick(t) {
  const K = TUNING.spirits.bell, size = (K.waveMax + 1) * 2;
  let n = 0;
  for (const e of world.enemies) {
    if (e.kind !== 'bell' || e.spawn > 0) continue;
    const mine = e.realm === S.realm;
    if (e.pulse) {
      const m = pulses.get(n++), u = m.material.uniforms;
      m.visible = true; m.scale.set(size, size, 1); m.position.set(e.pulse.x, 0.07, e.pulse.z); u.size.value = size;
      u.color.value.copy(BELL); u.r.value = e.pulse.r; u.w.value = K.band * 2; u.fill.value = 0;
      u.alpha.value = (mine ? 0.85 : 0.2) * (1 - Math.pow(e.pulse.r / K.waveMax, 3));
    }
    if (e.charge > 0) {
      const m = pulses.get(n++), u = m.material.uniforms;
      m.visible = true; m.scale.set(size, size, 1); m.position.set(e.pos.x, 0.07, e.pos.y); u.size.value = size;
      u.color.value.copy(BELL); u.r.value = K.waveMax; u.w.value = 0.06; u.fill.value = e.charge * 0.25;
      u.alpha.value = (mine ? 0.7 : 0.15) * (0.5 + 0.5 * Math.abs(Math.sin(t * 14)));
    }
  }
  pulses.hideFrom(n);
}
