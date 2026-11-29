// Tutorial tips: the first time something happens in Night Shift (the shift starts, a wisp appears, a new spirit
// shows up) the Caretaker explains it, and the game freezes (state 'tutorial') until the tip is dismissed.
// Overtime and unattended runs (bots, replays) skip them. Text lives in ui.json under "tips".
import { isTouchUI, TIP_DISMISS_MS } from './config.js';
import { S, world } from './state.js';
import { copy } from './copy.js';
import { showTip, hideNote } from './hud.js';

// `modes` limits a tip to listed run modes. Both night wisp sightings share id 'wisp'.
const TIPS = [
  { id: 'intro', at: 0, modes: ['night'], mood: 'happy', html: () => copy.tips.intro },
  { id: 'cross', at: 2, modes: ['night'], when: () => !S.crossed, html: () => isTouchUI() ? copy.tips.crossTc : copy.tips.crossKb },
  { id: 'wisp', at: 0, modes: ['night'], mood: 'curious', when: () => world.enemies.some(e => e.wisp && e.spawn <= 0), html: () => copy.tips.wisp },
  // first sighting of each campaign spirit
  ...['moth', 'bloom', 'choir', 'bell'].map(k => ({ id: k, at: 0, modes: ['night'], mood: 'concerned', when: () => world.enemies.some(e => e.kind === k && e.spawn <= 0), html: () => copy.tips[k] })),
];
// Every tip id, in order (tests and the bot mark them seen to keep runs uninterrupted).
export const TIP_IDS = TIPS.map(t => t.id);
let activeTip = null, tipShownAt = 0;
// Returns true if a tip just froze the game, so the caller can stop this tick.
export function checkTips() {
  for (const tip of TIPS) {
    if (S.notes.has(tip.id) || (tip.modes && !tip.modes.includes(S.mode)) || S.elapsed < tip.at || (tip.when && !tip.when())) continue;
    S.notes.add(tip.id);
    if (S.botInput || S.botAim) { tip.then?.(); continue; }   // unattended runs skip tutorials
    activeTip = tip; tipShownAt = performance.now();
    S.state = 'tutorial'; showTip(tip.html(), tip.mood);
    return true;
  }
  return false;
}
// Called by input on any key / tap. Ignores presses for TIP_DISMISS_MS so a tip can't be skipped unread.
export function dismissTip() {
  if (S.state !== 'tutorial' || performance.now() - tipShownAt < TIP_DISMISS_MS) return false;
  S.state = 'playing'; hideNote();
  const tip = activeTip; activeTip = null; tip?.then?.();
  return true;
}

// A new run: no tip is showing.
export function resetTips() { activeTip = null; }
