// Store adapter over the Devvit Redis client (@devvit/web/server `redis`). UNVERIFIED against a live install: written from the 0.15.6 type
// definitions (get/set{nx,expiration}/del, watch+multi+exec transactions, zAdd/zRange by 'lex'/zRank/zCard). The platform spike in
// reddit/DEVELOPMENT.md must exercise every method here before ranked release.
export function devvitStore(redis) {
  const lexMin = m => `[${m}`;
  return {
    async get(k) { const v = await redis.get(k); return v === undefined ? null : v; },
    async set(k, v, { nx = false, ttlMs = 0 } = {}) {
      const opts = {}; if (nx) opts.nx = true; if (ttlMs) opts.expiration = new Date(Date.now() + ttlMs);
      const r = await redis.set(k, String(v), opts);
      return nx ? r === 'OK' : true;                                       // with nx the reply is empty when the key already existed
    },
    async del(k) { await redis.del(k); },
    // optimistic read-modify-write: watch / multi / exec, retried when another writer got in between
    async update(k, fn) {
      for (let i = 0; i < 20; i++) {
        const txn = await redis.watch(k), cur = await redis.get(k), next = fn(cur === undefined ? null : cur);
        if (next === undefined) { await txn.unwatch(); return cur === undefined ? null : cur; }
        await txn.multi(); await txn.set(k, String(next));
        const res = await txn.exec();
        if (res && res.length) return String(next);
      }
      throw new Error('update contention');
    },
    async scan(prefix) {                                                     // key listing is not a redis primitive here: the index of run keys is kept by the caller
      throw new Error('scan is not available on Devvit redis; maintain an explicit key index before enabling cleanup/reconcile');
    },
    async lexAdd(k, m) { await redis.zAdd(k, { member: m, score: 0 }); },
    async lexRem(k, m) { await redis.zRem(k, [m]); },
    async lexPage(k, after, limit) {
      const rows = await redis.zRange(k, after == null ? '-' : `(${after}`, '+', { by: 'lex', limit: { offset: 0, count: limit } });
      return rows.map(r => r.member);
    },
    async lexCountBelow(k, prefix) {
      const first = await redis.zRange(k, lexMin(prefix), '+', { by: 'lex', limit: { offset: 0, count: 1 } });
      if (!first.length) return redis.zCard(k);
      return (await redis.zRank(k, first[0].member)) ?? 0;
    },
    async lexCount(k) { return redis.zCard(k); },
  };
}
