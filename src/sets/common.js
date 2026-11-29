// Shared pieces for the court sets: the per-court groups, the ground-texture painter, boundary runs, and the
// per-frame hook each court uses for its own animation (tickSets runs them).
import * as THREE from 'three';
import { scene, toonRamp } from '../render.js';
import { inst } from '../assets.js';
import { churchyard } from '../level.js';
import { flicker } from '../vfx.js';

export const sets = { old_churchyard: churchyard };
export const group = id => {
  if (!sets[id]) { sets[id] = new THREE.Group(); sets[id].name = 'set:' + id; scene.add(sets[id]); }
  return sets[id];
};

// per-frame animation hooks: fn(t, realm)
export const frameHooks = [];
export const onFrame = fn => { frameHooks.push(fn); };

// Paint a 32 x 32 m ground texture (384 px, 12 px per metre) centred on z = -1, with a seeded random.
export function groundTexture(seed, paint) {
  const N = 384, px = N / 32, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d');
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  paint({ g, N, px, cx: N / 2, cy: N / 2 + 1 * px, rnd });
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// integer hash to 0..1, for stable per-tile variation
export const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };

// Shared colours for the lighting pass.
export const WARM = 0xffb85b, EMBER = 0xff9a3c, TEAL = 0x5ff0d8, VIOLET = 0x9b7bff, LAV = 0xb9a1e8;
export const flickerAll = (g, kind, match = () => true) => g.traverse(o => { if (o.isPointLight && match(o)) flicker(o, kind); });
// Shared helpers ---------------------------------------------------------------------------------------------------
export function groundPlane(tex, size = 32, z = -1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshToonMaterial({ map: tex, gradientMap: toonRamp }));
  m.rotation.x = -Math.PI / 2; m.position.z = z; m.receiveShadow = true;
  return m;
}
// a run of boundary bays (pillar + module) between two points; skip(mx, mz) leaves a bay open, skipPost(x, z) drops a pillar
export function boundary(g, mod, x0, z0, x1, z1, { skip, skipPost, scale = 1 } = {}) {
  const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / 3.2), ry = Math.atan2(-(z1 - z0), x1 - x0);
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
    if (!skipPost || !skipPost(x, z)) inst('pillar', x, z, 0, 1, g);
    if (i < n) {
      const mx = x + (x1 - x0) / n / 2, mz = z + (z1 - z0) / n / 2;
      if (!skip || !skip(mx, mz)) inst(mod, mx, mz, ry, (len / n) / 3.2 * scale, g);
    }
  }
}
