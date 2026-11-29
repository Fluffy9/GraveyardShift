// Court sets: the scenery, floor, lights and particles of each level (one module per court in src/sets/, each with
// build(), fx() for its lighting/particle pass, and its ambient light mood). Props never sit on the combat floor and
// have no collision; gameplay geometry (walls, portals, pillars) lives in the level's own systems.
import * as THREE from 'three';
import { scene } from './render.js';
import { PROTOS } from './assets.js';
import { SPIRITS } from './spirits.js';
import { glow, emitter, fxEmberAt, tickVfx, vfxRandom } from './vfx.js';
import { rig } from './level.js';
import { S } from './state.js';
import { sets, frameHooks, WARM } from './sets/common.js';
import * as old_churchyard from './sets/old_churchyard.js';
import * as forgotten_gardens from './sets/forgotten_gardens.js';
import * as catacombs from './sets/catacombs.js';
import * as last_ward from './sets/last_ward.js';
import * as hollow_grounds from './sets/hollow_grounds.js';
import * as bell_tower from './sets/bell_tower.js';

export { setWardState } from './sets/last_ward.js';
export { bellKick, bellTowerWarden, bellTowerDecoys } from './sets/bell_tower.js';

// In level order. Every court is built first, then every lighting pass, in this order (the passes draw on vfxRandom).
const COURTS = { old_churchyard, forgotten_gardens, catacombs, last_ward, hollow_grounds, bell_tower };

export function tickSets(t, realm = 0) {
  tickVfx(t, realm);
  for (const p of previews) p.tick(t);
  for (const fn of frameHooks) fn(t, realm);
}

// dev/preview: drop an animated spirit into the scene (not gameplay)
const previews = [];
export function previewSpirit(id, x, z, phase = 0) { const s = SPIRITS[id].build(n => PROTOS[n].clone(true), phase); s.root.position.set(x, 0, z); scene.add(s.root); previews.push(s); return s; }

// The player's lantern: a halo and a thin ember trail while moving; lavender motes swirl around it in the spirit world.
function fxPlayer() {
  glow(rig.body, 0.42, 0.3, 0.14, { color: WARM, size: 1.4, kind: 'lamp', opacity: 0.6 });
  const wp = new THREE.Vector3();
  emitter(rig.player, 8, () => {
    if (S.state !== 'playing' && S.state !== 'tutorial') return;
    rig.lantern.getWorldPosition(wp);
    if (S.realm) { if (vfxRandom() < 0.6) fxEmberAt(wp.x, wp.y + 0.1, wp.z, { color: 0xd9c8ff, color2: 0x7d6bff, up: 0.6, life: 1.1 }); }
    else if (S.moving > 0.3 || vfxRandom() < 0.15) fxEmberAt(wp.x, wp.y + 0.15, wp.z, { up: 0.4 });
  });
}

export function buildSets() {
  for (const c of Object.values(COURTS)) c.build();
  for (const c of Object.values(COURTS)) c.fx();
  fxPlayer();
}
// Per-level ambient light mood (read by visuals.js; it blends toward the spirit-world tint on top).
export const LIGHT_PROFILES = Object.fromEntries(Object.entries(COURTS).map(([id, c]) => [id, c.light]));
export const lightProfile = { ...LIGHT_PROFILES.old_churchyard };
export let setEpoch = 0;   // bumps on every set change so the shadow map can refresh at once
export function showSet(id) {
  setEpoch++;
  for (const k in sets) sets[k].visible = (k === id);
  Object.assign(lightProfile, LIGHT_PROFILES[id] || LIGHT_PROFILES.old_churchyard);
}
