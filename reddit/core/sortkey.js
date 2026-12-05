// Lossless ordering key for the leaderboard index. Ascending lexical order of the key equals the section 05 comparator
// (completed first, then later death, then each tuple field high to low), with integers only: nothing is packed into a float.
const W = 12, MAX = 10 ** W - 1, TICKS_W = 7, TICKS_MAX = 10 ** TICKS_W - 1, FIELDS = 6;
const pad = (n, w) => String(n).padStart(w, '0');
const inv = (v, max, w) => pad(max - v, w);
export function sortKey(result) {
  const { done, ticks, tuple } = result;
  if (!Number.isInteger(ticks) || ticks < 0 || ticks > TICKS_MAX) throw new RangeError('ticks out of range');
  if (!Array.isArray(tuple) || tuple.length > FIELDS) throw new RangeError('tuple shape');
  for (const v of tuple) if (!Number.isInteger(v) || v < 0 || v > MAX) throw new RangeError('tuple value out of range');
  const t = [...tuple]; while (t.length < FIELDS) t.push(0);
  return `${done ? '0' : '1'}${done ? pad(0, TICKS_W) : inv(ticks, TICKS_MAX, TICKS_W)}${t.map(v => inv(v, MAX, W)).join('')}`;
}
export const memberFor = (result, userId) => `${sortKey(result)}|${userId}`;
export const keyOf = member => member.slice(0, member.indexOf('|'));
export const userOf = member => member.slice(member.indexOf('|') + 1);
