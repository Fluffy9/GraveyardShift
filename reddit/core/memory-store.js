// In-memory Store with the same semantics the Devvit redis adapter provides, plus fault injection for the RD tests.
// Every operation yields to the event loop, so concurrent callers genuinely interleave. update() is optimistic (version check and
// retry), the same shape as redis watch / multi / exec.
const tick = () => new Promise(r => setImmediate(r));
export function memoryStore({ now = Date.now } = {}) {
  const kv = new Map(), ver = new Map(), lex = new Map();
  const faults = { failNext: 0, failMatch: null, calls: 0 };
  const gate = async (op, key) => {
    faults.calls++;
    await tick();
    if (faults.failNext > 0 && (!faults.failMatch || faults.failMatch(op, key))) { faults.failNext--; throw new Error('store unavailable'); }
  };
  const live = k => { const e = kv.get(k); if (!e) return null; if (e.exp && e.exp <= now()) { kv.delete(k); return null; } return e; };
  const bump = k => ver.set(k, (ver.get(k) || 0) + 1);
  const L = k => { if (!lex.has(k)) lex.set(k, []); return lex.get(k); };
  const lowerBound = (a, m) => { let lo = 0, hi = a.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (a[mid] < m) lo = mid + 1; else hi = mid; } return lo; };
  return {
    faults,
    async get(k) { await gate('get', k); const e = live(k); return e ? e.v : null; },
    async set(k, v, { nx = false, ttlMs = 0 } = {}) {
      await gate('set', k);
      if (nx && live(k)) return false;
      kv.set(k, { v: String(v), exp: ttlMs ? now() + ttlMs : 0 }); bump(k); return true;
    },
    async del(k) { await gate('del', k); kv.delete(k); bump(k); },
    // atomic read-modify-write: fn(current|null) returns the next value (string) or undefined to leave it untouched
    async update(k, fn) {
      for (let i = 0; i < 50; i++) {
        await gate('update', k);
        const seen = ver.get(k) || 0, e = live(k), next = fn(e ? e.v : null);
        await tick();
        if ((ver.get(k) || 0) !== seen) continue;
        if (next !== undefined) { kv.set(k, { v: String(next), exp: e ? e.exp : 0 }); bump(k); }
        return next === undefined ? (e ? e.v : null) : String(next);
      }
      throw new Error('update contention');
    },
    async scan(prefix) { await gate('scan', prefix); return [...kv.keys()].filter(k => k.startsWith(prefix) && live(k)); },
    async lexAdd(k, m) { await gate('lexAdd', k); const a = L(k), i = lowerBound(a, m); if (a[i] !== m) a.splice(i, 0, m); },
    async lexRem(k, m) { await gate('lexRem', k); const a = L(k), i = lowerBound(a, m); if (a[i] === m) a.splice(i, 1); },
    async lexPage(k, after, limit) { await gate('lexPage', k); const a = L(k); const i = after == null ? 0 : lowerBound(a, after + '\u0000'); return a.slice(i, i + limit); },
    async lexCountBelow(k, prefix) { await gate('lexCountBelow', k); return lowerBound(L(k), prefix); },
    async lexCount(k) { await gate('lexCount', k); return L(k).length; },
  };
}
