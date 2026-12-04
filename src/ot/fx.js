// Overtime's render-side extras (no gameplay state is written here): the bank ring on Hollow Grounds, the four Special Delivery shrines
// (only the active one is lit and accepts deposits), and the spark burst when souls are banked.
import * as THREE from 'three';
import { scene } from '../render.js';
import { PROTOS } from '../assets.js';
import { on } from '../sim/events.js';
import { fxSparks } from '../vfx.js';
import { shrineParts } from '../sets/hollow_grounds.js';
import { ot, activeShrine } from './director.js';
import { DELIVERY_SPOTS, SOUL } from './config.js';

const ring = (r0, r1, color) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.06; m.visible = false; scene.add(m); return m; };
const spots = DELIVERY_SPOTS.map(([x, z]) => {
  const model = PROTOS.soul_shrine ? PROTOS.soul_shrine.clone(true) : new THREE.Group();
  model.position.set(x, 0, z); model.visible = false; scene.add(model);
  const light = new THREE.PointLight(0x5ff0d8, 14, 7, 1.5); light.position.set(x, 1.6, z); light.visible = false; scene.add(light);
  const r = ring(SOUL.bank - 0.12, SOUL.bank, 0x5ff0d8), faint = ring(SOUL.bank - 0.06, SOUL.bank, 0x8b7b8d);
  r.position.set(x, 0.06, z); faint.position.set(x, 0.055, z);
  return { model, light, r, faint };
});
const centre = ring(SOUL.bank - 0.12, SOUL.bank, 0x5ff0d8); centre.position.set(0, 0.06, 0);
on('ot_banked', e => fxSparks(null, e.x, 1.2, e.z, { n: 30, color: 0x5ff0d8 }));

export function tick(t) {
  const souls = ot.on && ot.def?.objective.kind === 'souls', rotate = souls && ot.def.objective.shrine === 'rotate';
  for (const p of shrineParts) p.visible = !rotate;                       // the set's own centre shrine is hidden while the shrines move
  centre.visible = souls && !rotate;
  if (centre.visible) { centre.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; }
  const live = rotate ? activeShrine() : null;
  spots.forEach((s, i) => {
    const on_ = rotate && live[0] === DELIVERY_SPOTS[i][0] && live[1] === DELIVERY_SPOTS[i][1];
    s.model.visible = s.light.visible = s.r.visible = on_;
    s.faint.visible = rotate && !on_;
    if (on_) s.r.material.opacity = 0.55 + Math.sin(t * 5) * 0.3;
  });
}
