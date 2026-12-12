// Optional mouse aim (desktop). Off by default; turned on in the pause menu's SETTINGS tab and remembered.
// While on, the dash goes toward the cursor (SPACE or left click) and the player faces it.
// Overtime logs the dash direction (S.facing) with every dash, so a mouse-aimed run replays exactly like a keyboard one.
import * as THREE from 'three';
import { canvas, camera } from './render.js';
import { S } from './state.js';

const KEY = 'gs.mouseaim';
let on = false;
try { on = localStorage.getItem(KEY) === '1'; } catch (e) {}
const mouse = { x: 0, y: 0, has: false };
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.7), hit = new THREE.Vector3();
const _d = new THREE.Vector2();

function paint() { document.body.classList.toggle('mouseaim', on); }
paint();

export const mouseAimOn = () => on;
export function setMouseAim(v) {
  on = !!v;
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
  paint();
}
export function setMouse(x, y) { mouse.x = x; mouse.y = y; mouse.has = true; }
export function clearMouse() { mouse.has = false; }

/** True when a real mouse has been seen and the player turned mouse aim on (never for bots, replays or touch). */
export const aimActive = () => on && mouse.has && !S.botInput && !S.botAim;

/** Turn S.facing toward the cursor. Leaves it alone when the cursor is on top of the player. */
export function aimFacing() {
  if (!aimActive()) return false;
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  ndc.set((mouse.x - r.left) / r.width * 2 - 1, -((mouse.y - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  if (!ray.ray.intersectPlane(plane, hit)) return false;
  _d.set(hit.x - S.pos.x, hit.z - S.pos.y);
  if (_d.lengthSq() < 0.09) return false;
  S.facing.copy(_d.normalize());
  return true;
}
