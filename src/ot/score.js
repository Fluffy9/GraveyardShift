// Overtime ranking (spec section 05). A result is { done, ticks, stats }; stats feeds the challenge's ordered tuple.
// Completed runs rank ahead of failed ones; failed runs rank by active ticks survived, then by the challenge metric.
// Tuples are compared field by field (all descending), never packed into one number. Exact ties share a rank.
import { SCORE_POLICIES, SOUL } from './config.js';

// High Stakes weight in quarter-points per soul for a deposit of n (integer arithmetic only)
export const depositQuarters = n => { for (const [min, q] of SOUL.tiers) if (n >= min) return n * q; return 0; };

export function tupleFor(policy, st) {
  return SCORE_POLICIES[policy].map(k => Math.round(st[k] ?? 0));
}
export const makeResult = (policy, done, ticks, st) => ({ done: !!done, ticks, tuple: tupleFor(policy, st), policy });

// -1 when a ranks ahead of b, 1 when behind, 0 for an exact gameplay tie
export function compare(a, b) {
  if (a.done !== b.done) return a.done ? -1 : 1;
  if (!a.done && a.ticks !== b.ticks) return a.ticks > b.ticks ? -1 : 1;
  const n = Math.max(a.tuple.length, b.tuple.length);
  for (let i = 0; i < n; i++) { const x = a.tuple[i] ?? 0, y = b.tuple[i] ?? 0; if (x !== y) return x > y ? -1 : 1; }
  return 0;
}
export const better = (a, b) => compare(a, b) < 0;
// Standard competition ranking ("1224"): ties share a rank, ordering inside a tie is only for display
export function rankRows(rows) {
  const sorted = [...rows].sort((a, b) => compare(a.result, b.result) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  let rank = 0;
  return sorted.map((r, i) => { if (i === 0 || compare(sorted[i - 1].result, r.result) !== 0) rank = i + 1; return { ...r, rank }; });
}
// Display value of the primary metric for a policy (quarter-points show as x.25 steps)
export function primaryText(policy, result) {
  const v = result.tuple[0];
  return policy === 'stakes' ? (v / 4).toFixed(2).replace(/\.?0+$/, '') : policy === 'wards' ? String(Math.round(v / 1000)) : String(v);
}
