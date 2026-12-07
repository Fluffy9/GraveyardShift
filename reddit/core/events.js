// Server-side scoring from gameplay events (leaderboard integrity, MVP scope).
// The client never sends a score. It sends the input log plus a short event list (see src/ot/director.js `note`):
//   ['k', tick, combo]  banish      ['h', tick]  heart lost      ['b', tick, n]  souls banked      ['w', tick, milli]  pillar health
// and where the run ended. This module recomputes the whole ranking tuple from those and enforces challenge-specific limits.
// IMPORTANT: this is PLAUSIBILITY checking. It rejects impossible runs and quarantines suspicious ones, but an event list can be fabricated
// to be self-consistent, so a pass is not proof of fair play. Authoritative proof needs a headless replay (post-MVP, see reddit/DEVELOPMENT.md).
import { BUDGET } from '../../src/ot/config.js';
import { ROUNDS } from '../../src/ot/config.js';
import { tupleFor, depositQuarters } from '../../src/ot/score.js';
import { TUNING as T } from '../../src/tuning.js';
import { AppError } from './errors.js';

export const EVENT_LIMITS = Object.freeze({
  maxEvents: 6000, maxBank: 99,
  minHitGapTicks: 60,            // invulnerability after a hit is 1.1 s at this tier; 1.0 s is the floor we accept
  minDashGapTicks: 6,            // dash cooldown floor 0.12 s
  comboSlackTicks: 30,           // hit-stop and frame rounding on top of the 3 s combo window
  wardPillars: 4, wardMilliEach: 100000,
});
// Soft limits: crossing one does not reject the run, it holds it for review (quarantine). Engineering defaults, tune from real data.
export const SUSPICION = Object.freeze({ killShareOfBound: 0.97, killsPerSecondWindow: 24, bestChain: 100, noInputDone: true });

const bad = m => { throw new AppError('INVALID_INPUT', m); };
const int = v => Number.isInteger(v);
const WINDOW = Math.round(T.combo.window * 60) + EVENT_LIMITS.comboSlackTicks;

export function layout(def) {
  const R = def.roundTicks, B = def.breakTicks, span = R + B, total = R * ROUNDS + B * (ROUNDS - 1);
  const at = n => { const r = Math.min(ROUNDS - 1, Math.floor(n / span)), off = n - r * span; return { r, off, inRound: off < R }; };
  return { R, B, span, total, at, active: n => { const { r, off } = at(n); return r * R + Math.min(off, R); } };
}

// The most ghosts that could have spawned in round r by round-offset `off` (upper bound used for the kill-count plausibility check).
// Measured: the game lets a dash hit a ghost in its spawn windup, so a kill can land the tick after a wave appears.
export function spawnBound(def, r, off) {
  const o = def.roundOverrides[r], R = def.roundTicks, scale = R / 3600, pol = def.spawnPolicy;
  const usable = off;                                    // a ghost can be dashed through while it is still winding up, so no windup allowance
  if (pol.formations) return BUDGET.formationAt.filter(sec => Math.round(sec * 60 * scale) <= usable).length * BUDGET.size;
  const every = Math.max(1, Math.round(o.waveEverySec * 60 * (R === 3600 ? 1 : scale))), waves = Math.floor(usable / every) + 1;
  return waves * (pol.hunt ? o.rangedAsk + o.meleeAsk : o.wave);
}

export function scoreFromEvents(def, log, events, end) {
  const L = layout(def), hearts = def.hearts, kind = def.objective.kind, policy = def.scorePolicy;
  if (!end || typeof end.done !== 'boolean' || !int(end.tick) || end.tick < 0 || end.tick > L.total) bad('Run end malformed');
  if (!Array.isArray(events) || events.length > EVENT_LIMITS.maxEvents) bad('Event list malformed or too large');
  if (!Array.isArray(log)) bad('Input log malformed');

  // ---- input log: dashes and items
  const dashRound = [0, 0, 0], itemRound = [{}, {}, {}], flags = [];
  let lastDash = -1e9;
  for (const [t, type, a] of log) {
    if (t > end.tick) bad('Input after the run ended');
    const { r, inRound } = L.at(t);
    if (type === 'd') {
      if (t - lastDash < EVENT_LIMITS.minDashGapTicks) bad('Dashes closer together than the cooldown allows');
      lastDash = t; if (inRound) dashRound[r]++;
    } else if (type === 'i') {
      if (!inRound) bad('Item used outside a round');
      if (!(a in def.loadout)) bad('Item not in this challenge\'s loadout');
      itemRound[r][a] = (itemRound[r][a] || 0) + 1;
      if (itemRound[r][a] > def.loadout[a]) bad('More items used than the loadout holds');
    }
  }
  if (kind === 'budget') for (let r = 0; r < ROUNDS; r++) if (dashRound[r] > def.objective.dashes) bad('More dashes than the round allows');

  // ---- events
  let prevTick = 0, kills = 0, score = 0, best = 0, combo = 0, lastKillTick = -1e9, lastHitTick = -1e9, hits = 0, banked = 0, weighted = 0, ward = null, wardAt = -1;
  const killsByRound = [0, 0, 0], killTicks = [];
  for (const e of events) {
    if (!Array.isArray(e) || !int(e[1]) || e[1] < prevTick || e[1] > end.tick) bad('Event ticks out of order or beyond the end');
    prevTick = e[1]; const t = e[1], { r, off, inRound } = L.at(t);
    switch (e[0]) {
      case 'k': {
        if (e.length !== 3 || !int(e[2]) || e[2] < 1 || e[2] > 10000) bad('Kill event malformed');
        if (!inRound) bad('Kill during a break');
        const fresh = combo === 0 || t - lastKillTick > WINDOW || lastHitTick > lastKillTick || L.at(lastKillTick).r !== r;
        if (e[2] !== 1 && (fresh || e[2] !== combo + 1)) bad('Combo does not follow from the previous kill');
        combo = e[2]; best = Math.max(best, combo); lastKillTick = t; kills++; killsByRound[r]++; killTicks.push(t);
        score += T.combo.baseScore * combo;
        if (killsByRound[r] > spawnBound(def, r, off)) bad('More kills than ghosts that could have spawned');
        break;
      }
      case 'h': {
        if (e.length !== 2) bad('Hit event malformed');
        if (!inRound) bad('Hit during a break');
        if (t - lastHitTick < EVENT_LIMITS.minHitGapTicks) bad('Hits closer together than invulnerability allows');
        hits++; lastHitTick = t; combo = 0;
        if (hits > hearts) bad('More hits than hearts');
        break;
      }
      case 'b': {
        if (kind !== 'souls') bad('Souls banked in a challenge without souls');
        if (e.length !== 3 || !int(e[2]) || e[2] < 1 || e[2] > EVENT_LIMITS.maxBank) bad('Deposit malformed');
        if (L.at(t).off > L.R) bad('Deposit outside a round');
        banked += e[2];
        if (banked > kills) bad('More souls banked than ghosts banished');
        if (def.objective.shrine === 'center') weighted += depositQuarters(e[2]);
        break;
      }
      case 'w': {
        if (kind !== 'wards') bad('Ward event in a challenge without pillars');
        if (e.length !== 3 || !int(e[2]) || e[2] < 0 || e[2] > EVENT_LIMITS.wardPillars * EVENT_LIMITS.wardMilliEach) bad('Ward event malformed');
        if (ward !== null && e[2] > ward) bad('Pillar health went up');
        ward = e[2]; wardAt = t;
        break;
      }
      default: bad('Unknown event');
    }
  }

  // ---- how the run ended must agree with the events
  const dying = hits === hearts;
  let ticks;
  if (end.done) {
    if (end.tick !== L.total) bad('A completed run must reach the last tick');
    if (dying) bad('A completed run cannot have lost every heart');
    if (kind === 'wards' && (ward === null || ward <= 0 || wardAt !== L.total)) bad('A completed ward run must report standing pillars at the end');
    ticks = L.R * ROUNDS;
  } else if (end.reason === 'wards') {
    if (kind !== 'wards' || ward !== 0 || wardAt !== end.tick) bad('Pillar loss not supported by the events');
    ticks = L.active(end.tick) - 1;
  } else if (end.reason === 'death') {
    if (!dying || lastHitTick !== end.tick) bad('Death not supported by the events');
    ticks = L.active(end.tick);
  } else bad('Unknown run end');
  if (kind === 'wards' && ward === null) ward = 0;

  // ---- budget scoring: unused dashes of the rounds that were completed
  const completedRounds = end.done ? ROUNDS : L.at(end.tick).r;
  let unused = 0;
  if (kind === 'budget') for (let r = 0; r < completedRounds; r++) unused += def.objective.dashes - dashRound[r];

  const stats = { score, bestChain: best, kills, hp: Math.max(0, hearts - hits), unusedDashes: unused, banked, weighted, wardMilli: ward ?? 0 };
  const result = { done: end.done, ticks, tuple: tupleFor(policy, stats).map(v => Math.max(0, v)) };

  // ---- suspicion (held for review, not rejected)
  const totalBound = [0, 1, 2].reduce((a, r) => a + spawnBound(def, r, L.R - 1), 0);
  if (totalBound > 0 && kills >= SUSPICION.killShareOfBound * totalBound && kills > 20) flags.push('kills_near_spawn_bound');
  for (let i = 0, j = 0; i < killTicks.length; i++) { while (killTicks[i] - killTicks[j] >= 60) j++; if (i - j + 1 > SUSPICION.killsPerSecondWindow) { flags.push('kill_burst'); break; } }
  if (best >= SUSPICION.bestChain) flags.push('very_long_chain');
  if (end.done && log.length === 0) flags.push('completed_without_input');
  return { result, stats, flags };
}
