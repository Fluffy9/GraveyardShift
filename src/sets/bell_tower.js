// L6: The Bell Tower: the Great Bell, and the Warden rig and his two decoys (driven by campaignfx/warden.js).
import * as THREE from 'three';
import { COL } from '../config.js';
import { inst, PROTOS } from '../assets.js';
import { glow, fxEmbers, fxAsh, fxSwirl } from '../vfx.js';
import { sets, group, groundPlane, groundTexture, hash, onFrame, flickerAll, EMBER } from './common.js';
import { buildWarden } from '../warden.js';

// L6: The Bell Tower. Near-octagonal rooftop, flat circular ritual floor, wide outer ring; the Great Bell hangs in a
// recess north of the floor. Low parapets on the open sides keep the rooftop readable from the top-down camera.
let bell = null, warden = null, bellSwing = 0;
const decoys = [];                                                 // hollow copies for the Warden's last phase
export function bellKick() { bellSwing = 1; }                      // the Warden's shockwave rings the bell
export const bellTowerWarden = () => warden;
export const bellTowerDecoys = () => decoys;
onFrame(t => {
  if (bell && bell.parent?.parent?.visible) { bellSwing = Math.max(0, bellSwing - 0.012); bell.rotation.x = Math.sin(t * (0.9 + bellSwing * 4)) * (0.05 + bellSwing * 0.3); }
  if (warden && warden.root.visible && warden.root.parent?.visible) warden.tick(t);
  for (const d of decoys) if (d.root.visible && d.root.parent?.visible) d.tick(t + 1.7);
});
export function build() {
  const g = group('bell_tower');
  g.add(groundPlane(bellGround()));
  const oct = [[-9, -9.6], [9, -9.6], [11.6, -7.2], [11.6, 7.2], [9, 9.6], [-9, 9.6], [-11.6, 7.2], [-11.6, -7.2]];
  // north: tower wall bays either side of the bell recess
  for (const [x, kind] of [[-7.4, 'tower_window'], [-4.4, 'broken_clock'], [4.4, 'tower_window'], [7.4, 'tower_window']]) inst(kind, x, -9.9, 0, 0.94, g);
  for (const s of [-1, 1]) inst('tower_window', s * 2.95, -11.3, -s * Math.PI / 2, 0.85, g);
  inst('tower_window', 0, -12.7, 0, 1, g);
  const frame = inst('bell_frame', 0, -10.5, 0, 0.92, g);
  const pivot = new THREE.Group(); pivot.position.set(0, 4.45, -10.5); g.add(pivot);
  bell = new THREE.Group(); pivot.add(bell);
  const b = inst('great_bell', 0, 0, 0, 0.92, bell); b.position.y = -3.1;
  const cl = inst('bell_clapper', 0, 0, 0, 0.92, bell); cl.position.y = -3.0;
  // rooftop edges: parapets along every edge except the north, gap at the south for the entrance
  for (let i = 1; i < oct.length; i++) {
    const [x0, z0] = oct[i], [x1, z1] = oct[(i + 1) % oct.length];
    const len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 3.2)), ry = Math.atan2(-(z1 - z0), x1 - x0);
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      if (Math.abs(z - 9.6) < 0.1 && Math.abs(x) < 1.8) continue;
      inst((i + k) % 4 === 2 ? 'parapet_broken' : 'parapet', x, z, ry, (len / n) / 3.2, g);
    }
  }
  for (const [x, z, r] of [[-11.6, 7.2, 0.6], [11.6, 7.2, -0.6], [-1.9, 9.7, 0], [1.9, 9.7, 0], [-11.6, -7.2, 2.4], [11.6, -7.2, -2.4]]) inst('gargoyle', x, z, r, 0.9, g);
  for (const s of [-1, 1]) {
    inst('weeping_angel', s * 3.7, -9.2, s * -0.3, 1, g);
    inst('ritual_banner', s * 5.9, -9.25, 0, 1.1, g);
    inst('candles', s * 2.4, -8.6, s, 1, g);
    inst('candles', s * 9.4, -8.3, s * 2, 1, g);
    inst('bell_gear', s * 10.2, 3.0, s, 1, g);
    inst('rubble', s * 7.2, 9.0, s * 0.8, 0.9, g);
  }
  for (const [x, z] of [[-10.4, -7.8], [10.4, -7.8], [-10.4, 7.8], [10.4, 7.8]]) {
    inst('signal_brazier', x, z, 0, 1, g);
    const L = new THREE.PointLight(0xff9a3c, 12, 7.5, 1.6); L.position.set(x, 2.2, z); g.add(L);
  }
  const bl = new THREE.PointLight(COL.amber, 10, 8, 1.6); bl.position.set(0, 2.6, -7.9); g.add(bl);
  warden = buildWarden(n => PROTOS[n].clone(true));
  g.add(warden.root);
  for (let i = 0; i < 2; i++) { const d = buildWarden(n => PROTOS[n].clone(true), { decoy: true }); g.add(d.root); decoys.push(d); }
  const wl = new THREE.PointLight(0x9b7bff, 8, 7, 1.6); wl.position.set(0, 3.0, 0.5); warden.root.add(wl);
  g.visible = false;
}

// rooftop stone with a muted ritual mosaic (rings, eight-point star, rune ticks) and a wide plain outer ring;
// beyond the octagon a dark drop to the distant cemetery
const bellGround = () => groundTexture(89, ({ g, N, px, cx, cy, rnd }) => {
  g.fillStyle = '#1b1628'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 260; i++) { g.fillStyle = ['#2a2238', '#231d33'][i % 2]; g.fillRect(Math.floor(rnd() * N), Math.floor(rnd() * N), 2, 3); }  // distant graves
  const inside = (x, z) => Math.abs(x) <= 11.7 && Math.abs(z) <= 9.7 && Math.abs(x) + Math.abs(z) <= 18.9;
  const flags = ['#5f5868', '#58516a', '#666070', '#524b5c'], ring = ['#6a6276', '#635b70', '#70687c'];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const wx = (x - cx) / px, wz = (y - cy) / px;
    if (!inside(wx, wz)) continue;
    const r = Math.hypot(wx, wz);
    let col;
    if (r < 7.4) {                                                   // circular ritual floor: concentric flag rings
      const ri = Math.floor(r / 0.95), n = Math.max(6, Math.round(2 * Math.PI * (ri + 0.5) * 0.95 / 1.0));
      const fa = ((Math.atan2(wz, wx) / (2 * Math.PI) + 1) * n + ri * 0.5) % n;
      const grout = (r / 0.95) % 1 < 0.08 || fa % 1 < 0.06;
      col = grout ? '#3a3346' : ring[Math.floor(hash(ri, Math.floor(fa)) * 3)];
    } else {                                                         // outer ring: square flags
      const i = Math.floor((x + 3) / 16), j = Math.floor(y / 22);
      const grout = (x + 3) % 16 < 1 || y % 22 < 1;
      col = grout ? '#3a3346' : flags[Math.floor(hash(i, j) * 4)];
    }
    g.fillStyle = col; g.fillRect(x, y, 1, 1);
  }
  // muted inlay: rings, eight-point star, rune ticks
  g.strokeStyle = 'rgba(201,160,70,0.55)'; g.lineWidth = 2;
  for (const r of [7.3, 6.4, 2.2]) { g.beginPath(); g.arc(cx, cy, r * px, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = 'rgba(201,160,70,0.35)';
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, r = (k % 2 ? 4.0 : 6.2) * px;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    g.lineTo(cx + Math.cos(a + 0.22) * 1.2 * px, cy + Math.sin(a + 0.22) * 1.2 * px);
    g.lineTo(cx + Math.cos(a - 0.22) * 1.2 * px, cy + Math.sin(a - 0.22) * 1.2 * px); g.fill();
  }
  g.fillStyle = 'rgba(201,160,70,0.6)';
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; g.fillRect(Math.round(cx + Math.cos(a) * 6.85 * px) - 1, Math.round(cy + Math.sin(a) * 6.85 * px) - 1, 3, 3); }
  for (let i = 0; i < 120; i++) {                                    // cracks and red ivy leaves at the edge
    const x = Math.floor(rnd() * N), y = Math.floor(rnd() * N), wx = (x - cx) / px, wz = (y - cy) / px;
    if (!inside(wx, wz) || Math.hypot(wx, wz) < 7.6) continue;
    g.fillStyle = rnd() < 0.5 ? '#a8344a' : '#2c2536'; g.fillRect(x, y, 2, 1);
  }
});

export function fx() {
  const g = sets.bell_tower;
  flickerAll(g, 'brazier', L => L.color.getHex() === 0xff9a3c);
  for (const [x, z] of [[-10.4, -7.8], [10.4, -7.8], [-10.4, 7.8], [10.4, 7.8]]) {
    glow(g, x, 1.7, z, { color: EMBER, size: 2.6, kind: 'brazier' });
    fxEmbers(g, x, 1.8, z, { rate: 9, color: 0xffd27a, spread: 0.4, up: 1.4, life: 2.4 });
  }
  fxAsh(g, { rate: 14, wind: 1.3 });
  if (warden) {
    fxSwirl(warden.rig, 0, 0.6, 0, { rate: 8, color: 0x8a6ad8, color2: 0x7de3ff, r: 1.9, rise: 1.6, w: 1.6, life: 2.4 });   // motes circling the Warden
    for (const sd of warden.sides) glow(sd.pivot, 0, -0.7, 0, { color: 0xffb85b, size: 1.6, kind: 'candle', opacity: 0.6 });
  }
}
export const light = { hemi: 0xa8b4f0, hemiI: 1.3, moon: 0xd8e0ff, moonI: 1.6 };
