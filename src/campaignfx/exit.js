// Exit marker: amber ring on the floor, a glow and a rising swirl (one per exit position), shown once the exit opens.
import * as THREE from 'three';
import { scene } from '../render.js';
import { on } from '../sim/events.js';
import { glow, fxSwirl } from '../vfx.js';
import { campaign } from '../campaign/state.js';

const exits = {};
function exitMarker(x, z) {
  const key = x + ',' + z;
  if (exits[key]) return exits[key];
  const g = new THREE.Group(); g.visible = false; g.position.set(x, 0, z); scene.add(g);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 24), new THREE.MeshBasicMaterial({ color: 0xffb85b, transparent: true, opacity: 0.85, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), new THREE.MeshBasicMaterial({ color: 0xffb85b, transparent: true, opacity: 0.18, depthWrite: false }));
  inner.rotation.x = -Math.PI / 2; inner.position.y = 0.04; g.add(inner);
  glow(g, 0, 0.6, 0, { color: 0xffb85b, size: 3.2, kind: 'magic', opacity: 0.5 });
  fxSwirl(g, x, 0.1, z, { rate: 14, color: 0xffe29a, color2: 0xff9a3c, r: 1.1, rise: 1.4, w: 2.4, life: 1.6 });   // world coords
  return (exits[key] = { g, ring });
}

const hideAll = () => { for (const k in exits) exits[k].g.visible = false; };
on('level_started', hideAll);

export function tick(t, lv) {
  hideAll();
  if (!lv || campaign.phase !== 'exit') return;
  const ex = exitMarker(lv.exit[0], lv.exit[1]);
  ex.g.visible = true;
  ex.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.06); ex.ring.material.opacity = 0.7 + Math.sin(t * 3) * 0.15;
}
