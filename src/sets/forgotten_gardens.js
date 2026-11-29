// L2: Forgotten Gardens.
import * as THREE from 'three';
import { COL } from '../config.js';
import { inst } from '../assets.js';
import { glow, flicker, fxFireflies, fxPetals, fxSwirl } from '../vfx.js';
import { sets, group, groundPlane, boundary, groundTexture, onFrame, WARM, TEAL } from './common.js';
import { GARDEN_NS_PORTALS } from '../levels/registry.js';

// L2: Forgotten Gardens. Twin portal arches straddle the east/west wrap aperture (|z| <= 2.5); the mosaic centre is
// open; conservatory and fountain to the north, gate to the south; planting stays outside the combat lanes.
export function build() {
  const g = group('forgotten_gardens');
  g.add(groundPlane(gardenGround()));
  const FX = 11.6, FZ = 9.6, AZ = 8.0;
  const NS = GARDEN_NS_PORTALS;                                   // x centres of the north-south portals
  const nearNS = x => NS.some(c => Math.abs(x - c) < 3.4);
  const side = { skip: (x, z) => Math.abs(z) < 3.3, skipPost: (x, z) => Math.abs(z) < 3.3 };
  // north and south runs leave room for the conservatory door / gate and the north-south portal arches
  boundary(g, 'balustrade', -FX, -FZ, FX, -FZ, { skip: x => Math.abs(x) < 2.6 || nearNS(x), skipPost: x => nearNS(x) });
  boundary(g, 'balustrade', -FX, FZ, FX, FZ, { skip: x => Math.abs(x) < 1.7 || nearNS(x), skipPost: x => nearNS(x) });
  boundary(g, 'balustrade', -FX, -FZ, -FX, FZ, side);
  boundary(g, 'balustrade', FX, -FZ, FX, FZ, side);
  // east-west portals
  inst('portal_arch', -10.85, 0, Math.PI / 2, 1, g);
  inst('portal_arch', 10.85, 0, -Math.PI / 2, 1, g);
  for (const s of [-1, 1]) {
    const L = new THREE.PointLight(0x9b7bff, 9, 6, 1.6); L.position.set(s * 10.2, 1.6, 0); g.add(L);
    g.add(portalPool(s * 10.25, 0, false));
  }
  // north-south portals: arches face the court; the south pair is see-through so it never hides the player
  for (const x of NS) {
    inst('portal_arch', x, -AZ - 0.65, 0, 1, g);
    const south = inst('portal_arch', x, AZ + 0.65, Math.PI, 1, g);
    south.traverse(o => {
      if (!o.isMesh) return;
      o.material = o.material.clone();
      const glowing = o.material.emissive && o.material.emissive.getHex();
      o.material.transparent = true; o.material.opacity = glowing ? 0.35 : 0.55; o.material.depthWrite = false;
    });
    g.add(portalPool(x, -AZ, true)); g.add(portalPool(x, AZ, true));
    const L = new THREE.PointLight(0x9b7bff, 8, 6, 1.6); L.position.set(x, 1.6, -AZ + 0.3); g.add(L);
  }
  inst('conservatory', 0, -13.1, 0, 0.9, g);
  const cl = new THREE.PointLight(COL.amber, 14, 9, 1.6); cl.position.set(0, 2.2, -10.4); g.add(cl);
  // the fountain is the solid centrepiece where the paths cross (collision: level.solids)
  inst('fountain', 0, 0, 0.4, 1.0, g);
  const fl = new THREE.PointLight(0x4fe0c8, 6, 5, 1.6); fl.position.set(0, 2.4, 0.6); g.add(fl);
  inst('gate', 0, FZ, 0, 1, g);
  for (const s of [-1, 1]) {
    // glowing spirit-blooms instead of lamps: cool teal / violet light
    for (const [x, z, c, sc] of [[s * 2.4, FZ + 0.2, 0x4fe0c8, 1.1], [s * 11.0, -8.6, 0x8f7cff, 1.3], [s * 11.0, 8.7, 0x4fe0c8, 1.3], [s * 12.7, -1.0 * s, 0x8f7cff, 1.1]]) {
      inst('glowbloom', x, z, x * 0.7, sc, g);
      const L = new THREE.PointLight(c, 11, 7, 1.5); L.position.set(x, 1.5, z); g.add(L);
    }
    inst('weeping_angel', s * 3.3, 10.5, s * -0.25, 1, g);
    inst('bench', s * 2.6, -10.9, s * -0.5, 0.9, g);
    inst('urn', s * 2.75, -9.95, 0, 0.9, g);
    inst('flowerbed', s * 1.6, -8.8, 0, 0.7, g);
    inst('topiary', s * 10.05, -4.0, 0, 0.9, g);
    inst('topiary', s * 10.05, 4.0, 0, 0.9, g);
    inst('hedge', s * 12.9, -6.3, Math.PI / 2, 1, g);
    inst('hedge', s * 12.9, 6.3, Math.PI / 2, 1, g);
    inst('rosebush', s * 12.8, -10.4, s, 1, g);
    inst('rosebush', s * 10.4, 10.6, s * 2, 0.9, g);
    inst('rosebush', s * 13.0, 8.8, s * 0.5, 1, g);
  }
  inst('willow', -13.7, -9.4, 0.3, 1, g);
  inst('willow', 13.9, -8.9, 2.1, 0.95, g);
  inst('rubble', -12.6, -7.6, 0.5, 0.8, g);
  g.visible = false;
}

// Portal pool: the arches face east/west, so from the top-down camera their membranes are edge-on. A glowing swirl on
// the floor across the wrap aperture is what reads as "portal" from above; the arch frames it.
const pools = [];
function portalPool(x, z, alongX) {
  const W = 56, H = 100, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x + 0.5) / W * 2 - 1, v = (y + 0.5) / H * 2 - 1, r = Math.hypot(u, v);
    if (r > 1) continue;
    const a = Math.atan2(v, u), band = (Math.sin(a * 2 + r * 9) + 1) / 2;   // two-arm swirl
    const k = r > 0.86 ? 3 : band > 0.62 ? 2 : band > 0.3 ? 1 : 0;
    const col = [[60, 40, 120], [125, 107, 255], [185, 161, 232], [239, 224, 255]][k];
    const i = (y * W + x) * 4; img.data.set([...col, r > 0.86 ? 230 : 150 + k * 30], i);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.04, z); m.renderOrder = 1;
  if (alongX) m.rotation.z = Math.PI / 2;                             // north-south portals: aperture runs along x
  pools.push(m); return m;
}
onFrame(t => { for (const p of pools) if (p.parent?.visible) p.material.opacity = 0.8 + 0.2 * Math.sin(t * 3); });

// garden floor: lawn with drifts of wildflowers, narrow pebble paths and a flagstone apron under the fountain
const gardenGround = () => groundTexture(23, ({ g, N, px, cx, cy, rnd }) => {
  const W = (x, z) => [cx + x * px, cy + z * px];
  g.fillStyle = '#3d5639'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 9000; i++) {                               // grass blades
    g.fillStyle = ['#44613f', '#385035', '#4b6a43', '#3a5a3d', '#52704a', '#33492f'][Math.floor(rnd() * 6)];
    const x = Math.floor(rnd() * N), y = Math.floor(rnd() * N);
    g.fillRect(x, y, 1, 2 + Math.floor(rnd() * 2));
  }
  // pebble paths: east-west between the portals, gate to conservatory, and a walk through each north-south portal pair
  const onPath = (x, z) => (Math.abs(z - 0.35 * Math.sin(x * 0.45)) < 0.75 && Math.abs(x) < 15) || (Math.abs(x - 0.25 * Math.sin(z * 0.6)) < 0.65 && z > -10.2 && z < 16)
    || GARDEN_NS_PORTALS.some(c => Math.abs(x - c - 0.3 * Math.sin(z * 0.5)) < 0.55 && Math.abs(z) < 8.6);   // north-south portal walks
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {      // packed-earth bed under the pebbles
    const wx = (x - cx) / px, wz = (y - cy) / px;
    if (onPath(wx, wz)) { g.fillStyle = (x + y) % 5 ? '#4a4336' : '#433c31'; g.fillRect(x, y, 1, 1); }
  }
  for (let i = 0; i < 26000; i++) {
    const x = (rnd() - 0.5) * 32, z = (rnd() - 0.5) * 32 - 1;
    if (!onPath(x, z)) continue;
    const [u, v] = W(x, z), w = 2 + Math.floor(rnd() * 3), h = 2 + Math.floor(rnd() * 2);
    g.fillStyle = '#2f3a2e'; g.fillRect(Math.round(u), Math.round(v) + 1, w, h);
    g.fillStyle = ['#7a7182', '#8a8090', '#6c6474', '#9a90a0'][Math.floor(rnd() * 4)]; g.fillRect(Math.round(u), Math.round(v), w, h);
  }
  // flagstone apron around the fountain where the paths cross
  const R = 2.3;
  for (let y = -R * px; y <= R * px; y++) for (let x = -R * px; x <= R * px; x++) {
    const r = Math.hypot(x, y) / px; if (r > R) continue;
    const a = Math.atan2(y, x), ring = Math.floor(r / 0.6), seg = Math.floor((a / (2 * Math.PI) + 1) * (6 + ring * 5) + ring * 0.5);
    const grout = (r / 0.6) % 1 < 0.12 || ((a / (2 * Math.PI) + 1) * (6 + ring * 5) + ring * 0.5) % 1 < 0.08;
    g.fillStyle = grout ? '#3a3540' : ['#7a7182', '#857b8c', '#6f6778'][(seg * 7 + ring) % 3];
    g.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1);
  }
  // wildflower drifts: clustered, denser toward the edges, never on the paths or mosaic
  const flowers = ['#c45a7a', '#d98ac4', '#efe0ff', '#ffe29a', '#b9a1e8', '#f07f95'];
  for (let k = 0; k < 70; k++) {
    const fx = (rnd() - 0.5) * 30, fz = (rnd() - 0.5) * 28 - 1, col = flowers[Math.floor(rnd() * flowers.length)];
    const edge = Math.max(Math.abs(fx) / 10, Math.abs(fz + 0) / 8);
    const n = 6 + Math.floor((0.4 + edge) * 16 * rnd());
    for (let i = 0; i < n; i++) {
      const x = fx + (rnd() - 0.5) * 2.2, z = fz + (rnd() - 0.5) * 1.6;
      if (onPath(x, z) || Math.hypot(x, z) < R + 0.2) continue;
      const [u, v] = W(x, z);
      g.fillStyle = col; g.fillRect(Math.round(u), Math.round(v), 2, 2);
      g.fillStyle = '#2c4029'; g.fillRect(Math.round(u) + 1, Math.round(v) + 2, 1, 1);
    }
  }
  for (let i = 0; i < 160; i++) {                                // fallen petals
    g.fillStyle = ['#c45a7a', '#d98ac4', '#e0a8b8'][Math.floor(rnd() * 3)];
    g.fillRect(Math.floor(rnd() * N), Math.floor(rnd() * N), 1, 1);
  }
});

export function fx() {
  const g = sets.forgotten_gardens;
  g.traverse(o => { if (o.isPointLight && (o.color.getHex() === 0x4fe0c8 || o.color.getHex() === 0x8f7cff)) { flicker(o, 'magic'); glow(g, o.position.x, 1.35, o.position.z, { color: o.color.getHex(), size: 2.2, kind: 'magic' }); } });
  for (const [x, z, sx, sz] of [[-10.25, 0, 0.35, 1], [10.25, 0, 0.35, 1], ...GARDEN_NS_PORTALS.flatMap(x => [[x, -8, 1, 0.35], [x, 8, 1, 0.35]])])
    fxSwirl(g, x, 0.15, z, { rate: 12, color: 0xefe0ff, color2: 0x7d6bff, r: 1.9, rise: 1.3, w: 2.2, sx, sz, life: 1.8 });            // portal swirls
  glow(g, 0, 2.2, -10.6, { color: WARM, size: 4.5, kind: 'window', opacity: 0.4 });                            // conservatory
  fxSwirl(g, 0, 1.0, 0, { rate: 4, color: TEAL, r: 0.7, rise: 0.8, w: 1.4, life: 1.6 });                           // fountain mist
  fxFireflies(g, 0, -1, { n: 18, area: [22, 17], color: 0x9fe8a8, y: 0.5 });
  fxPetals(g, { rate: 2.5, colors: [0xd98ac4, 0xc45a7a, 0xf6d1a5, 0xefe0ff], wind: 0.2 });
}
export const light = { hemi: 0xb8d6d0, hemiI: 1.35, moon: 0xb8e0ff, moonI: 1.0 };
