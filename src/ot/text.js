// HUD strings for a run in progress (kept out of hud.js so it only has to ask "what do I print").
import { copy, fmt } from '../copy.js';
import { S } from '../state.js';
import { campaign } from '../campaign/state.js';
import { ot, remainingTicks, shrineCountdown, roundNumber } from './director.js';
import { BUDGET, ROUNDS, TICKS_PER_SEC } from './config.js';

export const mmss = ticks => { const s = Math.ceil(Math.max(0, ticks) / TICKS_PER_SEC); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const otClock = () => (ot.phase === 'round' || ot.phase === 'break' ? mmss(remainingTicks()) : '0:00');
export function otLabel() {
  const h = copy.ot.hud;
  if (ot.phase === 'break') return fmt(h.next, { n: roundNumber() + 1, s: Math.max(1, Math.ceil(remainingTicks() / TICKS_PER_SEC)) });
  const base = fmt(h.round, { n: roundNumber(), total: ROUNDS });
  const k = ot.def.objective.kind;
  let extra = '';
  if (k === 'wards') extra = fmt(h.pillars, { n: Math.round(campaign.wards.reduce((a, w) => a + Math.max(0, w.hp), 0)) });
  else if (k === 'souls') { const sc = shrineCountdown(); extra = sc == null ? fmt(h.souls, { c: campaign.souls.carried, b: ot.banked }) : fmt(h.shrine, { s: Math.ceil(sc) }) + ' ' + campaign.souls.carried + '/' + ot.banked; }
  else if (k === 'budget') extra = fmt(h.dashes, { n: ot.dashesLeft, max: ot.def.objective.dashes ?? BUDGET.dashes });
  else if (ot.def.scorePolicy === 'hunt') extra = fmt(h.kills, { n: S.banished });
  return extra ? `${base} ${extra}` : base;
}
