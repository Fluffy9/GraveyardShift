// Verification for submitted runs. MVP scope (leaderboard integrity): server-side PLAUSIBILITY validation. The server computes the ranking
// tuple itself from the input log and gameplay events (events.js); it never accepts client totals. A pass means "plausible", never "proven".
// Optional post-MVP replayer: when a headless replay of src/ot/replay.js exists, pass it here and results become 'verified' (authoritative).
import { AppError } from './errors.js';
import { scoreFromEvents } from './events.js';

export const LIMITS = Object.freeze({ maxLogEntries: 20000 });
const bad = m => { throw new AppError('INVALID_INPUT', m); };
const int = v => Number.isInteger(v);

export function validateLog(def, log) {
  const total = def.roundTicks * 3 + def.breakTicks * 2;
  if (!Array.isArray(log) || log.length > LIMITS.maxLogEntries) bad('Input log is malformed or too large');
  let prev = 0;
  for (const e of log) {
    if (!Array.isArray(e) || e.length !== 4) bad('Input log entry malformed');
    const [t, type, a, b] = e;
    if (!int(t) || t < 0 || t > total || t < prev) bad('Input log ticks out of order or out of range');
    prev = t;
    if (type === 'm') { if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a) > 1.0001 || Math.abs(b) > 1.0001) bad('Movement out of range'); }
    else if (type === 'd') { if (!Number.isFinite(a) || !Number.isFinite(b) || Math.hypot(a, b) > 1.0001) bad('Dash direction out of range'); }
    else if (type === 'i') { if (typeof a !== 'string' || a.length === 0 || a.length > 32) bad('Item id invalid'); }
    else bad('Unknown input type');
  }
}

const same = (a, b) => a.done === b.done && a.ticks === b.ticks && a.tuple.length === b.tuple.length && a.tuple.every((v, i) => v === b.tuple[i]);

// input = { log, events, end }. Returns { status: 'plausible' | 'quarantined' | 'verified', result, flags, corrected }.
export function makeVerifier({ replayer = null } = {}) {
  return {
    mode: replayer ? 'replay' : 'plausibility',
    async verify(def, input) {
      validateLog(def, input?.log);
      const { result, flags } = scoreFromEvents(def, input.log, input.events, input.end);
      if (!replayer) return { status: flags.length ? 'quarantined' : 'plausible', result, flags, corrected: false };
      let auth;
      try { auth = await replayer(def, input.log); } catch (e) { throw new AppError('INVALID_INPUT', 'The input log could not be replayed'); }
      const r = { done: !!auth.done, ticks: auth.ticks | 0, tuple: auth.tuple.map(v => v | 0) };
      return { status: 'verified', result: r, flags, corrected: !same(r, result) };
    },
  };
}
