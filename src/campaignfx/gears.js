// Falling gears: a bronze circle marks the landing spot and fills as the gear drops, spinning, onto it.
import * as THREE from 'three';
import { scene } from '../render.js';
import { S } from '../state.js';
import { TUNING } from '../tuning.js';
import { PROTOS } from '../assets.js';
import { on } from '../sim/events.js';
import { Sfx } from '../sfx.js';
import { fxSparks } from '../vfx.js';
import { TELE, teleMaterial } from './telegraph.js';

const BRONZE = new THREE.Color(0xe2a24a);
const pool = [];
function gearFor(i) {
  while (pool.length <= i) {
    const g = new THREE.Group(), ring = new THREE.Mesh(TELE, teleMaterial());
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; ring.renderOrder = 3; g.add(ring);
    const spin = new THREE.Group(), body = PROTOS.bell_gear ? PROTOS.bell_gear.clone(true) : new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 10), new THREE.MeshBasicMaterial({ color: 0xb98a4a }));
    body.scale.setScalar(2.4); spin.add(body); g.add(spin);
    g.userData = { ring, spin }; scene.add(g); pool.push(g);
  }
  return pool[i];
}

on('gear_land', e => {
  fxSparks(null, e.x, 0.5, e.z, { n: 30, color: 0xe2a24a });
  if (e.kills) fxSparks(null, e.x, 0.9, e.z, { n: 14 * e.kills, color: 0xffffff });
  Sfx.crack(); S.shake = Math.max(S.shake, 0.22);                      // a visual kick only
});

export function tick(list) {
  const K = TUNING.campaign.gear;
  list.forEach((gr, i) => {
    const g = gearFor(i), { ring, spin } = g.userData, u = ring.material.uniforms;
    g.visible = true;
    g.position.set(gr.x, 0, gr.z);
    const k = Math.min(1, gr.age / K.fall), out = Math.max(0, (gr.age - K.fall - K.linger + 0.3) / 0.3);
    spin.position.y = gr.landed ? 0.15 : 0.15 + 10 * (1 - k * k);
    spin.rotation.set(gr.landed ? 0 : Math.sin(gr.age * 5) * 0.25, gr.age * (gr.landed ? 0 : 7), 0);
    spin.scale.setScalar(1 - out);
    const size = 4; ring.scale.set(size, size, 1); u.size.value = size; u.color.value.copy(BRONZE);
    u.r.value = K.radius; u.w.value = 0.14; u.fill.value = gr.landed ? 1 : k;
    u.alpha.value = gr.landed ? Math.max(0, 0.9 - (gr.age - K.fall) * 3) : 0.55 + 0.4 * Math.abs(Math.sin(gr.age * 12)) * k;
  });
  hideFrom(list.length);
}
export function hideFrom(n) { for (let i = n; i < pool.length; i++) pool[i].visible = false; }
