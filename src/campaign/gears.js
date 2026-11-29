// Falling gears (Bell Tower): the tower sheds gears on a timer that quickens with each Warden phase (and runs fast while
// he is away). A landing crushes every ghost under it, whichever world it is in, pops decoys, and hurts you unless you dash.
import { TUNING as T } from '../tuning.js';
import { S, world } from '../state.js';
import { removeEnemy } from '../entities.js';
import { emitEvent } from '../sim/events.js';
import { rng } from '../sim/rng.js';
import { campaign, exposed } from './state.js';

export const gearHooks = { kill: null };                       // set by game.js: crush an enemy (scores like a banish)
const clampN = (v, m) => Math.max(-m, Math.min(m, v));

export function clear() { campaign.gears = []; campaign.gearCd = 0; }
export function init() { campaign.gears = []; campaign.gearCd = T.campaign.gear.every[0] * T.difficulty.gears; }

function spawnGear() {
  const K = T.campaign.gear;
  let x, z;
  if (rng.chance(K.near)) { const a = rng.range(0, Math.PI * 2), r = rng.range(0.8, 2.6); x = S.pos.x + Math.cos(a) * r; z = S.pos.y + Math.sin(a) * r; }   // lands close to you
  else { x = rng.range(-8, 8); z = rng.range(-6, 6); }
  campaign.gears.push({ x: clampN(x, 9), z: clampN(z, 7), age: 0, landed: false });
  emitEvent('gear_drop', { x, z });
}

// Returns true if the gear hit the player.
function landGear(g) {
  const K = T.campaign.gear;
  g.landed = true;
  let kills = 0;
  for (const e of [...world.enemies]) if (!e.dead && Math.hypot(e.pos.x - g.x, e.pos.y - g.z) <= K.radius) { kills++; if (gearHooks.kill) gearHooks.kill(e); else removeEnemy(e); }
  const b = campaign.boss;
  if (b) for (const d of b.decoys) if (!d.hit && Math.hypot(d.pos.x - g.x, d.pos.y - g.z) <= K.radius) d.hit = true;
  emitEvent('gear_land', { x: g.x, z: g.z, kills });
  return Math.hypot(S.pos.x - g.x, S.pos.y - g.z) <= K.radius && exposed();
}

// One step of the gear timer and every gear in the air. `b` is the Warden (his mode pauses or quickens the timer).
// Returns true if a gear landed on you this step.
export function tick(dt, b, phase) {
  const K = T.campaign.gear;
  let hurt = false;
  if (b.mode !== 'rage') campaign.gearCd -= dt;
  if (campaign.gearCd <= 0) { spawnGear(); campaign.gearCd = (b.mode === 'away' ? K.awayEvery : K.every[phase] * T.difficulty.bossCd) * T.difficulty.gears; }
  for (const g of campaign.gears) { g.age += dt; if (!g.landed && g.age >= K.fall && landGear(g)) hurt = true; }
  campaign.gears = campaign.gears.filter(g => g.age < K.fall + K.linger);
  return hurt;
}
