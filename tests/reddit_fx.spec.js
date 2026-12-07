// RD-18: Reddit flourishes are cosmetic: off outside Reddit; arrow rate scales with real votes and comments (bounded); meme callouts only on
// chain milestones; "PASSED u/name" uses real board rows (score-first challenges only), once per rival; failures never throw.
const { test, expect, boot } = require('./boot');
test('RD-18 Reddit flourishes', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(async () => {
    const G = window.__GS, fx = G.overtime.redditFx, out = {}, P = { x: 0, y: 0 };
    out.localOff = fx.redditPop(P, { combo: 5, score: 100, banished: 5 }, () => 0, 1e9);
    out.low = fx.chance({ score: 0, comments: 0 }); out.mid = fx.chance({ score: 25, comments: 9 }); out.cap = fx.chance({ score: 1e9, comments: 1e9 });
    out.memeAt = fx.MILESTONES.map(c => !!fx.meme(c, () => 0)); out.memeNone = [1, 2, 5, 6, 11, 12].map(c => fx.meme(c, () => 0));
    out.gold = fx.meme(16, () => 0); out.mid8 = fx.meme(8, () => 0);
    G.overtime.useService({ kind: 'reddit', getDaily: async () => ({ postStats: { score: 100, comments: 50 } }), getLeaderboard: async () => ({ rows: [] }) });
    fx.setRivals([{ userName: 'bob', result: { tuple: [500] } }, { userName: 'al!ce', result: { tuple: [300] } }, { userName: 'zed', result: { tuple: [0] } }], 'chain');
    const q = a => { let i = 0; return () => a[i++ % a.length]; };
    out.arrow = fx.redditPop(P, { combo: 1, score: 10, banished: 2 }, q([0.01, 0.5, 0.5]), 2e9);
    out.pass1 = fx.redditPop(P, { combo: 1, score: 350, banished: 3 }, () => 0.9, 3e9);          // passes alice (300)
    out.pass1again = fx.redditPop(P, { combo: 1, score: 360, banished: 4 }, () => 0.9, 4e9);       // nothing new
    out.pass2 = fx.redditPop(P, { combo: 1, score: 600, banished: 5 }, () => 0.9, 5e9);          // passes bob: front page
    out.milestone = fx.redditPop(P, { combo: 8, score: 610, banished: 6 }, () => 0, 6e9);
    out.throttled = fx.redditPop(P, { combo: 16, score: 620, banished: 7 }, () => 0, 6e9 + 5000);  // inside the 10 s window
    fx.setRivals([{ userName: 'bob', result: { tuple: [5] } }], 'hunt');                              // kills-first board: no pass callouts
    out.noRivals = fx.redditPop(P, { combo: 1, score: 99999, banished: 9 }, () => 0.99, 7e9);
    out.early = document.querySelectorAll('.pop .rdm').length;                                       // held back: not yet shown
    await new Promise(r => setTimeout(r, 800));
    out.texts = [...document.querySelectorAll('.pop .rdm')].map(e => e.textContent);
    G.overtime.useService({ kind: 'reddit', getDaily: async () => { throw new Error('down'); } });
    out.safe = (() => { try { return fx.redditPop(null, {}, () => 0, 8e9) === null; } catch (e) { return false; } })();
    return out;
  });
  expect(r.localOff).toBeNull();
  expect(r.low).toBeCloseTo(0.07, 3); expect(r.mid).toBeGreaterThan(r.low); expect(r.cap).toBe(0.4);
  expect(r.mid8).toBeTruthy(); expect(r.memeAt.every(Boolean)).toBe(true); expect(r.memeNone).toEqual([null, null, null, null, null, null]); expect(['GOLD, KIND STRANGER!', 'FRONT PAGE MATERIAL', 'EDIT: THANKS FOR THE GOLD']).toContain(r.gold);
  expect(r.arrow).toBe('arrow'); expect(r.pass1).toBe('pass'); expect(r.pass1again).toBeNull(); expect(r.pass2).toBe('pass');
  expect(r.milestone).toBe('meme'); expect(r.throttled).not.toBe('meme'); expect(r.noRivals).toBeNull();
  expect(r.texts).toEqual(expect.arrayContaining(['PASSED U/ALCE', 'PASSED U/BOB']));
  expect(r.early).toBe(0);
  expect(r.safe).toBe(true);
});
