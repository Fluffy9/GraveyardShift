// Level kind "rounds" (L1-L3): the round director runs the waves; the campaign only shows the court name between rounds.
import { startLevel, director } from '../director.js';

export function init(lv) { startLevel({ id: lv.id, name: lv.name, rounds: lv.rounds }); }
export function clear() {}
export function tick() { return null; }             // the director reports the clear through onRoundsCleared()
export const hudLine = (lv) => (director.level ? null : lv.name);
export const snapshot = () => ({});
