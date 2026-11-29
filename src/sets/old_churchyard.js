// L1 and Overtime: The Old Churchyard.
import { inst } from '../assets.js';
import { glow, fxEmbers, fxFireflies, fxPetals } from '../vfx.js';
import { sets, group, boundary, WARM } from './common.js';

// L1 / Overtime: the Old Churchyard keeps its layout; this adds the south gate, mourners by the chapel,
// ruined boundary walls outside the fence, and small memorials on the grass beds.
export function build() {
  const g = group('old_churchyard');
  inst('gate', 0, 9.6, 0, 1, g);
  for (const s of [-1, 1]) {
    inst('statue_mourner', s * 3.5, -10.5, s * -0.25, 1, g);
    inst('candles', s * 2.75, -10.05, s * 0.6, 1, g);
    inst('urn', s * 3.7, 10.7, 0, 1, g);
    inst('urn', s * 10.7, -8.7, s * 0.4, 0.9, g);
  }
  inst('wall_ruin', -12.75, -3.6, Math.PI / 2, 1, g);
  inst('wall_ruin', 12.75, 1.4, -Math.PI / 2 + 0.08, 1, g);
  inst('wall_ruin', -8.1, -11.4, 0.05, 1, g);
  inst('wall_ruin', 8.4, -11.3, Math.PI - 0.1, 1, g);
  inst('rubble', -12.8, -0.6, 0.4, 1, g);
  inst('rubble', 12.8, 4.3, 2.2, 1, g);
  inst('rubble', -6.0, -11.7, 1.1, 0.9, g);
  inst('rubble', 6.2, 11.1, -0.7, 0.9, g);
  for (const [x, z, r] of [[-8.7, -4.7, 0.3], [9.3, 2.7, 1.2], [-9.1, 6.5, 2.0], [7.7, -7.9, 0.8]]) inst('candles', x, z, r, 1, g);
}

export function fx() {
  const g = sets.old_churchyard, d = group('old_churchyard');
  for (const [x, z] of [[-9.6, -7.4], [9.6, -7.4], [-9.6, 7.6], [9.6, 7.6], [-2.2, 9.7], [2.2, 9.7]]) {   // lamp heads
    glow(g, x, 2.12, z, { color: WARM, size: 2.2, kind: 'lamp' }); fxEmbers(g, x, 2.3, z, { rate: 0.6, up: 0.4 });
  }
  glow(g, 0, 2.9, -10.1, { color: WARM, size: 4.5, kind: 'window', opacity: 0.45 });                           // chapel window
  for (const [x, z] of [[-2.75, -10.05], [2.75, -10.05], [-8.7, -4.7], [9.3, 2.7], [-9.1, 6.5], [7.7, -7.9]]) {  // candle clusters
    glow(d, x, 0.6, z, { color: WARM, size: 1.1, kind: 'candle' }); fxEmbers(d, x, 0.65, z, { rate: 0.5, up: 0.3, life: 1.0 });
  }
  fxFireflies(g, 0, -1, { n: 14, area: [22, 17], color: 0xffd27a, y: 0.6 });
  fxPetals(g, { rate: 1.2, colors: [0xe08a3c, 0xc4503a, 0xb96d48], wind: 0.35 });                                // falling leaves
}
export const light = { hemi: 0xc9b6e6, hemiI: 1.45, moon: 0xc9b8ff, moonI: 1.1 };
