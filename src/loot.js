// Found items and world pickups for Night Shift.
//   Pickups   dropped by banished ghosts: Heart, Ward Bubble, Soul Draw, Stillwater, Parcel (a found item). Realm-bound: you can only
//             collect one while standing in its realm, the other realm shows a faint ring where it lies.
//   Items     kept in the bag (3 in total, any mix): three decoy lanterns, the Spellbook turret and the Bellstone. Each placed
//             item shows its reach as a ring on the floor; while you pick one in the bag a ring around you previews it.
//   Bubble    absorbs the next hit (the Flowers relic and the Ward Bubble pickup).
// Drops use their own rng stream (seeded from the run seed) so they never shift the gameplay sequence. Rigs and their motion come from
// src/items.js. This module has no dependency on game.js / campaign.js (they call in); `hooks` carries the few things it needs back.
import * as THREE from 'three';
import { COL } from './config.js';
import { TUNING as T } from './tuning.js';
import { scene } from './render.js';
import { PROTOS } from './assets.js';
import { ITEMS, PICKUPS } from './items.js';
import { S, world } from './state.js';
import { createRng } from './sim/rng.js';
import { emitEvent } from './sim/events.js';
import { emit } from './particles.js';
import { Sfx } from './sfx.js';
import { copy, fmt } from './copy.js';

export const ITEM_ORDER = ['lure_paper', 'lure_brass', 'lure_spirit', 'spellbook', 'bellstone'];
const isLure = id => id.startsWith('lure_');
const emptyInv = () => Object.fromEntries(ITEM_ORDER.map(k => [k, 0]));

export const loot = { inv: emptyInv(), bubble: 0, freeze: 0, magnet: 0, swift: 0, pickups: [], lures: [], turrets: [], pity: 0, preview: null };
// set by game.js: walk(from, to, realm) -> Vector2 obeying walls; popup(pos, html); toast(html, secs)
export const hooks = { walk: (a, b) => b, popup: () => {}, toast: () => {}, canUse: () => true, used: () => {} };

const lootRng = createRng(7);
const group = new THREE.Group(); group.name = 'loot'; scene.add(group);
let nextId = 1;
const get = n => PROTOS[n].clone(true);
const SCALE = { pickup: 2.2, lure: 1.7, turret: 1.8 };      // the models are small next to a ghost; the world reads at about this size

// ---------- bubble ----------
const bubbleMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 2), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.24, depthWrite: false }));
const bubbleRim = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 1), new THREE.MeshBasicMaterial({ color: 0xefe0ff, wireframe: true, transparent: true, opacity: 0.35, depthWrite: false }));
bubbleMesh.visible = bubbleRim.visible = false; scene.add(bubbleMesh, bubbleRim);

export function giveBubble() { if (loot.bubble) return false; loot.bubble = 1; emitEvent('bubble_gained', {}); return true; }
// Called by takeHit: true when the bubble soaked the hit.
export function soakHit() {
  if (!loot.bubble) return false;
  loot.bubble = 0; S.invuln = Math.max(S.invuln, T.player.bubbleInvuln); S.shake = Math.max(S.shake, 0.2); S.flash = 0.25;
  emit(S.pos.x, 0.8, S.pos.y, { n: 30, color: 0x9fd8ff, speed: 4.5, up: 1.5, life: 0.6, spread: 1 });
  emit(S.pos.x, 0.8, S.pos.y, { n: 10, color: 0xffffff, speed: 2, up: 3, life: 0.5, size: 2 });
  hooks.popup(S.pos, copy.bag.popped, false); Sfx.pop();
  emitEvent('bubble_popped', {});
  return true;
}

// ---------- lifecycle ----------
function dispose(list) { for (const x of list) group.remove(x.node); list.length = 0; }
export function resetLoot(seed = 1) {
  dispose(loot.pickups); dispose(loot.lures); dispose(loot.turrets);
  loot.inv = emptyInv(); loot.bubble = 0; loot.freeze = 0; loot.magnet = 0; loot.swift = 0; loot.pity = 0; nextId = 1;
  lootRng.seed(((seed >>> 0) ^ 0x51ed1007) >>> 0);
}
export function clearLootField() { dispose(loot.pickups); dispose(loot.lures); dispose(loot.turrets); loot.freeze = 0; loot.magnet = 0; loot.swift = 0; }
export const snapshotLoot = () => ({ inv: { ...loot.inv }, bubble: loot.bubble });
export function restoreLoot(s) {
  dispose(loot.pickups); dispose(loot.lures); dispose(loot.turrets); loot.freeze = 0; loot.magnet = 0; loot.swift = 0;
  loot.inv = s ? { ...s.inv } : emptyInv(); loot.bubble = s ? s.bubble : 0;
}
export const bagCount = () => ITEM_ORDER.reduce((n, k) => n + loot.inv[k], 0);
export const bagFull = () => bagCount() >= T.items.cap;
// How far an item reaches: a lantern's notice range, a turret's push radius.
export const itemRange = id => (isLure(id) ? T.items.lure[id].range : T.items[id].radius);

// ---------- entities ----------
function entity(def, model, pos, realm, extra = {}) {
  const id = nextId++, rig = def.build(get, id * 1.7, extra.opts), node = new THREE.Group();
  node.add(rig.root);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.4, 20), new THREE.MeshBasicMaterial({ color: realm ? COL.lavender : COL.amber, transparent: true, opacity: 0.45, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; node.add(ring);
  node.position.set(pos.x, 0, pos.y); node.scale.setScalar(extra.scale || 1); group.add(node);
  return { id, model, pos: pos.clone(), realm, rig, node, ring, ...extra };
}

// ---------- range rings ----------
// A thin ring at the item's reach plus a faint fill, in its world's colour. Lives in the item's node (scaled with it).
// A summoning circle: rows of glyphs laid round the item, bright at the heart and fading to nothing at the reach.
// Painted once per radius onto a canvas (white, tinted by the material) so it never reads as a boss warning ring.
const AREA_EDGE = new THREE.RingGeometry(0.975, 1, 96), AREA_PLANE = new THREE.PlaneGeometry(2, 2);
const GLYPH_PX = 40, GLYPH_ROW = 1.05, GLYPH_SIZE = 0.62, circleTex = new Map();
function glyphAlphabet(rand) {                                  // 16 little strokes-on-a-3x3-grid marks, made once
  const out = [];
  for (let g = 0; g < 16; g++) {
    const pts = [], n = 3 + Math.floor(rand() * 3);
    for (let i = 0; i < n; i++) pts.push([Math.floor(rand() * 3) - 1, Math.floor(rand() * 3) - 1]);
    out.push({ pts, dot: rand() < 0.4, ring: rand() < 0.25, bar: rand() < 0.3 });
  }
  return out;
}
function circleTexture(R) {
  const key = Math.round(R * 2) / 2;
  if (circleTex.has(key)) return circleTex.get(key);
  let seed = 7;  const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const alpha = glyphAlphabet(rand), size = Math.min(2048, Math.max(512, Math.round(2 * R * GLYPH_PX)));
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const c = cv.getContext('2d'), ppm = size / (2 * R), mid = size / 2;
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = '#fff';
  const fade = rho => Math.max(0, 1 - Math.pow(rho / R, 1.35));
  const circle = (rho, w) => { c.globalAlpha = Math.min(1, fade(rho) + 0.05); c.lineWidth = w; c.beginPath(); c.arc(mid, mid, rho * ppm, 0, Math.PI * 2); c.stroke(); };
  circle(R * 0.985, 1.5);
  for (let rho = R - GLYPH_ROW * 0.55, row = 0; rho > GLYPH_ROW * 0.9; rho -= GLYPH_ROW, row++) {
    circle(rho + GLYPH_ROW * 0.5, 1.5); circle(rho - GLYPH_ROW * 0.5, 1.5);
    const cell = GLYPH_SIZE * 1.25, count = Math.max(6, Math.floor(2 * Math.PI * rho / cell)), a0 = rand() * 6.28;
    for (let i = 0; i < count; i++) {
      const g = alpha[Math.floor(rand() * alpha.length)], th = a0 + i / count * Math.PI * 2, u = GLYPH_SIZE * ppm / 2;
      c.save(); c.translate(mid + Math.cos(th) * rho * ppm, mid + Math.sin(th) * rho * ppm); c.rotate(th + Math.PI / 2);
      c.globalAlpha = Math.min(1, fade(rho) * 1.1 + 0.04); c.lineWidth = 2.6;
      c.beginPath(); g.pts.forEach(([x, y], k) => (k ? c.lineTo(x * u, y * u) : c.moveTo(x * u, y * u))); c.stroke();
      if (g.dot) { c.beginPath(); c.arc(0, -u * 1.05, 2.6, 0, 7); c.fill(); }
      if (g.ring) { c.beginPath(); c.arc(0, 0, u * 1.15, 0, 7); c.stroke(); }
      if (g.bar) { c.beginPath(); c.moveTo(-u, u * 1.1); c.lineTo(u, u * 1.1); c.stroke(); }
      c.restore();
    }
  }
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
  circleTex.set(key, tex); return tex;
}
function areaMesh(color, r = 6) {
  const g = new THREE.Group();
  const edge = new THREE.Mesh(AREA_PLANE, new THREE.MeshBasicMaterial({ color, map: circleTexture(r), transparent: true, opacity: 0.5, depthWrite: false }));
  const fill = new THREE.Mesh(AREA_PLANE, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false })); fill.visible = false;
  const wave = new THREE.Mesh(AREA_EDGE, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
  for (const m of [edge, fill, wave]) { m.rotation.x = -Math.PI / 2; m.renderOrder = 2; g.add(m); }
  edge.position.y = 0.05; fill.position.y = 0.045; wave.position.y = 0.055;
  g.userData = { edge, fill, wave };
  return g;
}
function addArea(x, r) {
  const a = areaMesh(x.realm ? COL.lavender : COL.amber, r);
  a.scale.setScalar(r / x.node.scale.x); x.node.add(a); x.area = a; x.wave = -1;
}
// The bag preview: where the item would go and how far it would reach, while you choose.
const preview = areaMesh(0xffffff); preview.visible = false; scene.add(preview);

// A pickup left in the world. `item` is the bag item a Parcel holds.
export function addPickup(kind, x, z, realm = S.realm, item = null) {
  const p = entity(PICKUPS[kind], kind, new THREE.Vector2(x, z), realm, { kind, item, life: T.items.pickupLife, scale: SCALE.pickup });
  loot.pickups.push(p); emitEvent('pickup_spawned', { id: p.id, kind, item, realm });
  return p;
}
// Display name for a ground pickup (Parcels show the bag item inside).
export function pickupName(p) {
  if (!p) return '';
  if (p.kind === 'parcel' && p.item && copy.items[p.item]) return copy.items[p.item].name;
  return copy.items[p.kind]?.name || PICKUPS[p.kind]?.name || p.kind;
}
// Nearest untaken same-realm pickup within `radius` metres, or null.
export function nearestPickup(radius = T.items.pickupLabel) {
  let best = null, bd = radius;
  for (const p of loot.pickups) {
    if (p.taken || p.realm !== S.realm) continue;
    const d = p.pos.distanceTo(S.pos);
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}
function pickWeighted(table) {
  const keys = Object.keys(table); let total = 0; for (const k of keys) total += table[k];
  let r = lootRng() * total; for (const k of keys) { r -= table[k]; if (r <= 0) return k; }
  return keys[keys.length - 1];
}
// Roll a drop for a banished ghost. ctx.souls: the level collects souls (Soul Draw only makes sense there).
export function dropFrom(e, ctx = {}) {
  if (S.mode !== 'night') return null;                      // Overtime has no random pickups
  const D = T.items.drop, p = (D.base + loot.pity) * (T.difficulty.loot ?? 1);
  if (lootRng() >= p) { loot.pity += D.pity; return null; }
  loot.pity = 0;
  const w = { ...D.weights };
  if (S.hp >= T.player.maxHp) w.heart *= 0.2;
  if (loot.bubble) w.shield *= 0.2;
  if (!ctx.souls) w.magnet = 0;
  const kind = pickWeighted(w);
  return addPickup(kind, e.pos.x, e.pos.y, S.realm, kind === 'parcel' ? pickWeighted(D.parcel) : null);
}

function collect(p) {
  const L = copy.bag;
  switch (p.kind) {
    case 'heart': if (S.hp >= T.player.maxHp) return false; S.hp += 1; hooks.popup(p.pos, L.heart, false); break;
    case 'shield': if (!giveBubble()) return false; hooks.popup(p.pos, L.shield, false); break;
    case 'magnet': loot.magnet = T.items.magnet.time; hooks.popup(p.pos, L.magnet, false); break;
    case 'swift': loot.swift = T.items.swift.time; S.flash = 0.25; hooks.popup(p.pos, L.swift, true); break;
    case 'hourglass': loot.freeze = Math.max(loot.freeze, T.items.hourglass.time); S.flash = 0.3; hooks.popup(p.pos, L.hourglass, true); break;
    case 'parcel':
      if (bagFull()) { if (!p.fullShown) { p.fullShown = true; hooks.popup(p.pos, L.full, false); } return false; }
      loot.inv[p.item] += 1; hooks.popup(p.pos, fmt(L.got, { item: copy.items[p.item].name }), true); break;
  }
  emit(p.pos.x, 0.5, p.pos.y, { n: 16, color: COL.amber, speed: 2.5, up: 2.5, life: 0.6 });
  Sfx.pickup(); emitEvent('pickup_collected', { id: p.id, kind: p.kind, item: p.item });
  return true;
}

// ---------- using items ----------
export function useItem(id) {
  if (S.state !== 'playing' || !(loot.inv[id] > 0) || !hooks.canUse()) return false;      // Overtime: no item use between rounds
  const I = T.items;
  if (isLure(id)) {
    if (loot.lures.length >= I.lure.maxActive) { hooks.toast(copy.bag.tooMany, 1.5); return false; }
    const to = S.pos.clone().addScaledVector(S.facing, I.lure.offset), pos = hooks.walk(S.pos.clone(), to, S.realm);
    const L = entity(ITEMS[id], id, pos, S.realm, { hp: I.lure[id].hp, max: I.lure[id].hp, range: I.lure[id].range, scale: SCALE.lure });
    addArea(L, I.lure[id].range);
    loot.lures.push(L);
    emit(pos.x, 0.5, pos.y, { n: 12, color: COL.amber, speed: 1.5, up: 2, life: 0.5 });
  } else {
    const k = id === 'spellbook' ? I.spellbook : I.bellstone;
    const t = entity(ITEMS[id], id, S.pos, S.realm, { opts: { demo: false }, scale: SCALE.turret, life: k.life, next: id === 'spellbook' ? 0.5 : 0.2 });
    addArea(t, k.radius);
    loot.turrets.push(t);
  }
  loot.inv[id] -= 1; Sfx.drop(); emitEvent('item_used', { id, realm: S.realm }); hooks.used(id);
  return true;
}
// test / bot helper
export function grant(id, n = 1) { loot.inv[id] = (loot.inv[id] || 0) + Math.max(0, Math.min(n, T.items.cap - bagCount())); }

// ---------- lures ----------
// The lure a ghost is drawn to: the nearest in its realm inside the lure's notice range (shielded Choirs ignore them).
export function lureFor(e) {
  if (!loot.lures.length || (e.kind === 'choir' && e.shield > 0)) return null;
  let best = null, bd = Infinity;
  for (const l of loot.lures) {
    if (l.realm !== e.realm) continue;
    const d = l.pos.distanceTo(e.pos);
    if (d < l.range && d < bd) { bd = d; best = l; }
  }
  return best;
}
export function hurtLure(l, amount) {
  if (l.hp <= 0) return;
  l.hp -= amount; l.hit = 0.15;
  if (l.hp <= 0) {
    emit(l.pos.x, 0.5, l.pos.y, { n: 22, color: 0xffb85b, speed: 3, up: 3, life: 0.7 });
    emit(l.pos.x, 0.5, l.pos.y, { n: 8, color: 0xffffff, speed: 2, up: 4, life: 0.4, size: 2 });
    emitEvent('lure_broken', { id: l.id, model: l.model });
  }
}

// ---------- knockback (spellbook pulse, bellstone toll) ----------
function pulseAt(t, radius, push, stun) {
  for (const e of world.enemies) {
    if (e.ward || e.spawn > 0 || e.dead) continue;       // turrets reach ghosts in both worlds
    const dx = e.pos.x - t.pos.x, dz = e.pos.y - t.pos.y, d = Math.hypot(dx, dz);
    if (d > radius) continue;
    const k = push * (0.45 + 0.55 * (1 - d / radius)), nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0;
    e.kb = (e.kb || new THREE.Vector2()).add(new THREE.Vector2(nx * k, nz * k));     // glided over a few frames by tickKnock, never teleported
    e.stun = Math.max(e.stun || 0, stun); if (e.pulse) e.pulse = null;
  }
  for (const b of world.projectiles) if (b.pos.distanceTo(t.pos) < radius) b.life = 0;
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; emit(t.pos.x + Math.cos(a) * 0.5, 0.3, t.pos.y + Math.sin(a) * 0.5, { n: 1, color: 0x5ff0d8, speed: 5, up: 0.4, life: 0.5, grav: 0, vx: Math.cos(a) * 4, vz: Math.sin(a) * 4 }); }
  t.rig.fire(); t.wave = 0;            // the range ring sends a wave out to its edge
}


// Knockback is spread over ~0.25 s: each tick the ghost covers a share of what is left of its shove (an exponential ease-out).
const KNOCK_RATE = 12, _kv = new THREE.Vector2();
function tickKnock(dt) {
  const f = 1 - Math.exp(-KNOCK_RATE * dt);
  for (const e of world.enemies) {
    if (!e.kb) continue;
    const rest = e.kb.lengthSq() < 4e-4;
    _kv.copy(e.kb).multiplyScalar(rest ? 1 : f);
    e.pos.copy(hooks.walk(e.pos.clone(), _kv.add(e.pos), e.realm));
    if (rest) e.kb = null; else e.kb.multiplyScalar(1 - f);
  }
}
// Is this spot inside a live turret's reach (Spellbook, Bellstone)? Ghosts that respect the barrier cannot hurt anyone standing in it.
export function inBarrier(pos) {
  for (const t of loot.turrets) if (t.life > 0 && t.pos.distanceTo(pos) < T.items[t.model].radius) return true;
  return false;
}

// ---------- per-tick ----------
const _v = new THREE.Vector2();
export function tickLoot(dt) {
  const I = T.items;
  tickKnock(dt);
  loot.freeze = Math.max(0, loot.freeze - dt); loot.magnet = Math.max(0, loot.magnet - dt); loot.swift = Math.max(0, loot.swift - dt);
  for (const p of [...loot.pickups]) {
    p.life -= dt;
    if (p.life <= 0) { group.remove(p.node); loot.pickups.splice(loot.pickups.indexOf(p), 1); continue; }
    if (!p.taken && p.realm === S.realm && p.pos.distanceTo(S.pos) < I.pickupRadius && collect(p)) { p.rig.fire(); p.life = Math.min(p.life, 0.3); p.taken = true; }
  }
  for (const l of [...loot.lures]) {
    if (l.hit > 0) l.hit -= dt;
    if (l.hp <= 0) { group.remove(l.node); loot.lures.splice(loot.lures.indexOf(l), 1); }
  }
  for (const t of [...loot.turrets]) {
    t.life -= dt;
    if (t.model === 'spellbook') {
      t.next -= dt;
      if (t.next <= 0 && t.life > 0.3) { t.next = I.spellbook.interval; pulseAt(t, I.spellbook.radius, I.spellbook.push, I.spellbook.stun); Sfx.pulse(); emitEvent('turret_pulse', { id: t.id }); }
    } else if (t.next !== null) {
      t.next -= dt;
      if (t.next <= 0) { t.next = null; pulseAt(t, I.bellstone.radius, I.bellstone.push, I.bellstone.stun); Sfx.toll(); S.shake = Math.max(S.shake, 0.25); emitEvent('bellstone_tolled', { id: t.id }); }
    }
    if (t.life <= 0) { group.remove(t.node); loot.turrets.splice(loot.turrets.indexOf(t), 1); }
  }
  // Soul Draw is applied by campaign.tickSouls (it reads loot.magnet)
}

// ---------- visuals (called from visuals.js each frame) ----------
const SHOWN = new Set(['playing', 'paused', 'tutorial', 'story', 'relic', 'bag', 'won', 'lost']);
export function updateLootVisuals(dt, t) {
  group.visible = SHOWN.has(S.state);
  const show = x => {
    const same = x.realm === S.realm;
    x.rig.root.visible = same; x.ring.visible = !same;
    return same;
  };
  for (const p of loot.pickups) {
    show(p); p.rig.tick(t);
    if (!p.taken) p.node.visible = p.life > I3() || Math.sin(t * 18) > -0.2;                           // blink out in the last seconds
  }
  for (const l of loot.lures) {
    show(l); l.rig.tick(t);
    l.rig.root.scale.setScalar(0.55 + 0.45 * Math.max(0.15, l.hp / l.max) + (l.hit > 0 ? 0.06 : 0));
  }
  for (const k of loot.turrets) { show(k); k.rig.tick(t); }
  for (const x of [...loot.lures, ...loot.turrets]) tickArea(x, dt, t);
  tickPreview(t);
  const b = loot.bubble > 0;
  bubbleMesh.visible = bubbleRim.visible = b;
  if (b) {
    const s = 1 + Math.sin(t * 3) * 0.03;
    bubbleMesh.position.set(S.pos.x, 0.85, S.pos.y); bubbleRim.position.copy(bubbleMesh.position);
    bubbleMesh.scale.setScalar(s); bubbleRim.scale.setScalar(s); bubbleRim.rotation.y = t * 0.6;
  }
}
const I3 = () => T.items.pickupFade;
function tickArea(x, dt, t) {
  if (!x.area) return;
  const same = x.realm === S.realm, { edge, fill, wave } = x.area.userData;
  const fading = x.life !== undefined ? Math.min(1, x.life / 0.6) : 1;                  // turrets fade out with their timer
  if (x.born === undefined) x.born = t;
  const ph = ((t * 0.22 + x.id * 0.37) % 1), beat = ph < 0.3 ? Math.sin(ph / 0.3 * Math.PI) : 0;   // swells for a moment every ~4.5 s
  const show = Math.max(beat, 1 - (t - x.born) / 2.2, x.wave >= 0 ? 1 - x.wave : 0, 0.08);        // ...and when placed or when it fires
  edge.material.opacity = (same || !isLure(x.model) ? 0.5 : 0.18) * Math.min(1, show) * fading; edge.rotation.z = t * 0.12 * (x.id % 2 ? 1 : -1);
  if (x.wave >= 0) {                                                                     // a pulse: white ring running out to the edge
    x.wave += dt / 0.35;
    const k = Math.min(1, x.wave);
    wave.scale.setScalar(Math.max(0.05, k)); wave.material.opacity = (same ? 0.8 : 0.25) * (1 - k);
    if (x.wave >= 1) x.wave = -1;
  } else wave.material.opacity = 0;
}
function tickPreview(t) {
  const id = loot.preview && (S.state === 'bag' || S.state === 'paused') ? loot.preview : null;
  preview.visible = !!id;
  if (!id) return;
  const r = itemRange(id), at = isLure(id) ? S.pos.clone().addScaledVector(S.facing, T.items.lure.offset) : S.pos;
  const { edge } = preview.userData, c = S.realm ? COL.lavender : COL.amber;
  edge.material.color.set(c); edge.material.opacity = 0.55; const m = circleTexture(r); if (edge.material.map !== m) { edge.material.map = m; edge.material.needsUpdate = true; } edge.rotation.z = t * 0.12;
  preview.position.set(at.x, 0, at.y); preview.scale.setScalar(r);
}
