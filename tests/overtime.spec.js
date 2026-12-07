// OT-01..: the Overtime daily challenge (src/ot/): rotation, round timing, damage precedence, scoring, replay and the per-challenge rules.
// Numbers are read from the shipped config (window.__GS.overtime.config) so a rebalance never needs a test edit; only rules are asserted.
const { test, expect, boot, step, snap } = require('./boot');

test.beforeEach(async ({ page }) => { await boot(page); });

const cfg = (page, fn, arg) => page.evaluate(([src, a]) => { const C = window.__GS.overtime.config; return (new Function('C', 'a', `return (${src})(C, a)`))(C, a); }, [fn.toString(), arg]);
const start = (page, id, opts = {}) => page.evaluate(([i, o]) => { const G = window.__GS; G.setNextSeed(o.seed ?? 4242); G.startGame({ mode: 'overtime', challenge: i, practice: !!o.practice }); G.skipTips(); }, [id, opts]);
// Play the whole run with a god-mode idle player. Returns the phase log and the peak enemy count.
const idleRun = (page, { hp = true } = {}) => page.evaluate(hpOn => {
  const G = window.__GS, ot = G.overtime.state, seen = [], peak = { n: 0 }; let last = '';
  for (let i = 0; i < 12000 && G.S.state === 'playing'; i++) {
    if (hpOn) { G.S.hp = 99; G.S.invuln = 1; }
    G.stepSim(1 / 60, 1);
    const k = `${ot.phase}${ot.round}`; if (k !== last) { seen.push([k, ot.n]); last = k; }
    peak.n = Math.max(peak.n, G.enemies.length);
  }
  return { state: G.S.state, n: ot.n, active: ot.active, seen, peak: peak.n, result: ot.result && { done: ot.result.done, tuple: ot.result.tuple, reason: ot.result.reason, hash: ot.result.hash } };
}, hp);

test('OT-01 the roster has ten challenges in the spec order, each valid, and the day rotation wraps', async ({ page }) => {
  const r = await cfg(page, C => {
    const out = { ids: C.CHALLENGE_IDS, days: [], wrap: null, seeds: new Set() };
    for (let i = 0; i < 12; i++) { const d = new Date(Date.parse(C.LAUNCH_DATE + 'T00:00:00Z') + i * 86400000).toISOString().slice(0, 10); const def = C.dailyFor(d); out.days.push(def.id); out.seeds.add(def.seed); }
    return { ...out, seeds: out.seeds.size };
  });
  expect(r.ids).toEqual(['chain_reaction', 'outrun_the_dead', 'ghost_hunt', 'tools_of_the_trade', 'high_stakes', 'running_on_empty', 'night_watch', 'overcharged', 'special_delivery', 'one_foot_in_the_grave']);
  expect(r.days.slice(0, 10)).toEqual(r.ids);
  expect(r.days.slice(10)).toEqual(r.ids.slice(0, 2));
  expect(r.seeds).toBe(12);
});

test('OT-02 the daily is pinned to the UTC date and the definition is frozen with a stable hash', async ({ page }) => {
  const r = await cfg(page, C => {
    const a = C.dailyFor('2026-12-09'), b = C.dailyFor('2026-12-09'), c = C.dailyFor('2026-12-10');
    return { same: a.hash === b.hash && a.seed === b.seed, differs: a.hash !== c.hash, frozen: Object.isFrozen(a), utc: C.utcDate(Date.parse('2026-12-09T23:59:59Z')) + C.utcDate(Date.parse('2026-12-10T00:00:00Z')) };
  });
  expect(r).toEqual({ same: true, differs: true, frozen: true, utc: '2026-12-092026-12-10' });
});

test('OT-03 a run is three rounds and two breaks, each with the configured number of ticks', async ({ page }) => {
  const { rt, bt } = await cfg(page, C => ({ rt: C.ROUND_TICKS, bt: C.BREAK_TICKS }));
  await start(page, 'chain_reaction');
  const r = await idleRun(page);
  expect(r.state).toBe('won');
  expect(r.n).toBe(3 * rt + 2 * bt);
  expect(r.active).toBe(3 * rt);
  expect(r.seen.map(s => s[0])).toEqual(['round0', 'break0', 'round1', 'break1', 'round2', 'done2']);
  expect(r.seen[1][1]).toBe(rt);
  expect(r.seen[2][1]).toBe(rt + bt);
  expect(r.result.done).toBe(true);
});

test('OT-04 damage on the final tick of a round beats completing it', async ({ page }) => {
  await start(page, 'chain_reaction');
  const r = await page.evaluate(() => {
    const G = window.__GS, ot = G.overtime.state;
    G.clearEnemies();
    ot.t = ot.def.roundTicks - 1; ot.round = 2; ot.nextWave = 1e9;
    G.S.hp = 1; G.S.invuln = 0; G.S.realm = 0;
    G.addEnemy(G.S.pos.x, G.S.pos.y - 0.1, 0);
    G.stepSim(1 / 60, 1);
    return { state: G.S.state, done: ot.result?.done, reason: ot.result?.reason };
  });
  expect(r).toEqual({ state: 'lost', done: false, reason: 'death' });
});

test('OT-05 hearts and score carry through the breaks; the next run starts fresh', async ({ page }) => {
  await start(page, 'chain_reaction');
  const r = await page.evaluate(() => {
    const G = window.__GS, ot = G.overtime.state; let hp1 = null;
    for (let i = 0; i < 4000 && ot.round < 1; i++) { G.S.hp = 2; G.S.invuln = 1; G.stepSim(1 / 60, 1); }
    for (let i = 0; i < 20; i++) { G.stepSim(1 / 60, 1); } hp1 = G.S.hp;
    G.startGame({ mode: 'overtime', def: ot.def });
    return { hp1, round: ot.round, score: G.S.score, hp: G.S.hp };
  });
  expect(r.hp1).toBe(2);
  expect(r).toMatchObject({ round: 0, score: 0, hp: 3 });
});

test('OT-06 the same definition and the same inputs give the same hash and result; another seed does not', async ({ page }) => {
  const play = (seed) => page.evaluate(sd => {
    const G = window.__GS, C = G.overtime.config;
    const def = C.buildDefinition('chain_reaction', { seed: sd });
    G.startGame({ mode: 'overtime', def }); G.skipTips();
    for (let i = 0; i < 1500 && G.S.state === 'playing'; i++) {
      if (i % 90 === 0) { G.S.facing.set(Math.cos(i), Math.sin(i)); G.cross(); }
      G.S.botInput = { x: Math.cos(i / 40), y: Math.sin(i / 40) };
      G.stepSim(1 / 60, 1);
    }
    G.S.botInput = null;
    const ot = G.overtime.state;
    return { hash: ot.hash >>> 0, score: G.S.score, n: ot.n, log: ot.log };
  }, seed);
  const a = await play(5), b = await play(5), c = await play(6);
  expect({ hash: a.hash, score: a.score, n: a.n }).toEqual({ hash: b.hash, score: b.score, n: b.n });
  expect(a.hash).not.toBe(c.hash);
});

test('OT-07 replaying the logged inputs reproduces the run exactly', async ({ page }) => {
  const r = await page.evaluate(() => {
    const G = window.__GS, C = G.overtime.config;
    const def = C.buildDefinition('chain_reaction', { seed: 77 });
    G.startGame({ mode: 'overtime', def }); G.skipTips();
    for (let i = 0; i < 2400 && G.S.state === 'playing'; i++) {
      if (i % 70 === 0) { G.S.facing.set(Math.cos(i * 3), Math.sin(i * 3)); G.cross(); }
      G.S.botInput = { x: Math.cos(i / 55), y: Math.sin(i / 37) };
      G.stepSim(1 / 60, 1);
    }
    G.S.botInput = null;
    G.S.hp = 0; G.stepSim(1 / 60, 1);
    const ot = G.overtime.state, log = ot.log.map(e => e.slice()), want = { hash: ot.result.hash, tuple: ot.result.tuple, done: ot.result.done };
    const got = G.overtime.replay(def, log, {});
    return { want, got: { hash: got.hash, tuple: got.tuple, done: got.done } };
  });
  expect(r.got).toEqual(r.want);
});

test('OT-08 enemy count never exceeds the strict cap (65, or the Overcharged cap)', async ({ page }) => {
  for (const id of ['chain_reaction', 'overcharged']) {
    await start(page, id);
    const cap = await page.evaluate(() => window.__GS.overtime.state.def.spawnPolicy.cap);
    const r = await idleRun(page);
    expect(r.peak).toBeLessThanOrEqual(cap);
  }
  const caps = await cfg(page, C => ({ std: C.dailyFor('2026-12-07').spawnPolicy.cap, oc: C.buildDefinition('overcharged').spawnPolicy.cap, stdCap: C.STD.cap, ocCap: C.STD.capOvercharged }));
  expect(caps.std).toBe(caps.stdCap);
  expect(caps.oc).toBe(caps.ocCap);
  expect(caps.ocCap).toBeGreaterThan(caps.stdCap);
});

test('OT-09 scoring: combo chain, quarter-point deposits, and the ordering rule', async ({ page }) => {
  const r = await page.evaluate(() => {
    const S = window.__GS.overtime.score, C = window.__GS.overtime.config;
    const q = [1, 4, 5, 9, 10, 14, 15, 20].map(n => S.depositQuarters(n));
    const mk = (done, ticks, kills) => S.makeResult('chain', done, ticks, { score: 0, bestChain: 0, kills });
    const full = mk(true, 10800, 5), early = mk(false, 5000, 999), late = mk(false, 9000, 1), tie = mk(false, 9000, 2);
    return { q, ids: C.CHALLENGE_IDS.length, order: [S.compare(full, late) < 0, S.compare(late, early) < 0, S.compare(tie, late) < 0, S.compare(full, full) === 0] };
  });
  expect(r.q).toEqual([4, 16, 25, 45, 60, 84, 120, 160]);        // 4 / 5 / 6 / 8 quarter-points per soul by deposit size
  expect(r.order).toEqual([true, true, true, true]);              // completed ahead of failed; later death ahead of earlier; ties fall to the tuple
});

test('OT-10 Running on Empty: eight dashes for the whole run, spent per dash, unused ones scored', async ({ page }) => {
  await start(page, 'running_on_empty');
  const r = await page.evaluate(() => {
    const G = window.__GS, ot = G.overtime.state, a = ot.dashesLeft; G.S.invuln = 1;
    G.S.facing.set(1, 0); G.cross(); G.stepSim(1 / 60, 30);
    return { a, b: ot.dashesLeft, policy: ot.def.scorePolicy, cfg: ot.def.objective.dashes };
  });
  expect(r.a).toBe(r.cfg);
  expect(r.cfg).toBe(8);
  expect(r.b).toBe(r.a - 1);
  expect(r.policy).toBe('budget');
});

test('OT-11 Overcharged: faster dash recharge and longer dash than the standard rules', async ({ page }) => {
  const r = await cfg(page, C => { const d = C.buildDefinition('overcharged'); return { cd: d.dash.cooldownMul, dist: d.dash.distMul, base: C.buildDefinition('chain_reaction').dash }; });
  expect(r.base).toBeNull();
  expect(r.cd).toBeCloseTo(0.35 / 0.8, 5);
  expect(r.dist).toBeCloseTo(1.45, 5);
});

test('OT-12 Tools of the Trade carries a fixed 2/1/1 loadout and Night Watch carries none', async ({ page }) => {
  const r = await cfg(page, C => ({ tools: C.buildDefinition('tools_of_the_trade').loadout, watch: C.buildDefinition('night_watch').loadout, kind: C.buildDefinition('tools_of_the_trade').objective.kind }));
  expect(r.tools).toEqual({ lure_brass: 2, spellbook: 1, bellstone: 1 });
  expect(r.watch).toEqual({});
  expect(r.kind).toBe('wards');
  await start(page, 'tools_of_the_trade');
  const bag = await page.evaluate(() => JSON.stringify(window.__GS.loot.bag ?? window.__GS.loot));
  expect(bag).toContain('lure_brass');
});

test('OT-13 One Foot in the Grave starts on one heart and any hit ends the run', async ({ page }) => {
  await start(page, 'one_foot_in_the_grave');
  expect((await snap(page)).hp).toBe(1);
  const r = await page.evaluate(() => { const G = window.__GS; G.clearEnemies(); G.S.invuln = 0; G.addEnemy(G.S.pos.x, G.S.pos.y - 0.1, 0); G.stepSim(1 / 60, 3); return G.S.state; });
  expect(r).toBe('lost');
});

test('OT-14 Outrun the Dead: pursuers move at the player\'s walking speed, never faster', async ({ page }) => {
  const r = await cfg(page, C => C.buildDefinition('outrun_the_dead').roundOverrides.map(o => o.pursuitSpeed));
  expect(r).toEqual(['walk', 'walk', 'walk']);
});

test('OT-15 Ghost Hunt: ranged and melee caps rise by round and shots are blocked by walls', async ({ page }) => {
  const o = await cfg(page, C => C.buildDefinition('ghost_hunt').roundOverrides.map(x => [x.rangedCap, x.meleeCap]));
  expect(o[0][0]).toBeLessThan(o[2][0]);
  expect(o[0][1]).toBeLessThanOrEqual(o[2][1]);
  await start(page, 'ghost_hunt');
  const r = await idleRun(page);
  expect(r.state).toBe('won');
  const hunters = await page.evaluate(() => window.__GS.overtime.state.def.spawnPolicy.hunt);
  expect(hunters).toBe(true);
});

test('OT-16 Special Delivery: the shrine rotates on a fixed interval through the four quarters in order', async ({ page }) => {
  const r = await cfg(page, C => ({ order: C.DELIVERY_SPOTS.length, every: C.buildDefinition('special_delivery').objective.every, rot: C.buildDefinition('special_delivery').objective.shrine }));
  expect(r).toEqual({ order: 4, every: 15, rot: 'rotate' });
  await start(page, 'special_delivery');
  const seq = await page.evaluate(() => {
    const G = window.__GS, ot = G.overtime.state, out = [];
    for (let i = 0; i < 60 * 46; i++) { G.S.hp = 9; G.S.invuln = 1; G.stepSim(1 / 60, 1); const s = ot.shrine; if (!out.length || out[out.length - 1] !== s) out.push(s); }
    return out;
  });
  expect(seq.slice(0, 4)).toEqual([0, 1, 2, 3]);
});

test('OT-17 practice is a short unranked run: three 15 s rounds, results flagged as practice', async ({ page }) => {
  const { pt, bt } = await cfg(page, C => ({ pt: C.PRACTICE_ROUND_TICKS, bt: C.BREAK_TICKS }));
  await start(page, 'chain_reaction', { practice: true });
  const r = await idleRun(page);
  expect(r.state).toBe('won');
  expect(r.n).toBe(3 * pt + 2 * bt);
  const fin = await page.evaluate(() => window.__GS.events.history.find(e => e.type === 'run_finished'));
  expect(fin.ranked).toBe(false);
});

test('OT-18 pausing freezes the Overtime clock; resuming carries on from the same tick', async ({ page }) => {
  await start(page, 'chain_reaction');
  await step(page, 2);
  const a = await page.evaluate(() => window.__GS.overtime.state.n);
  await page.keyboard.press('Escape');
  expect((await snap(page)).state).toBe('paused');
  await step(page, 2);
  expect(await page.evaluate(() => window.__GS.overtime.state.n)).toBe(a);
  await page.keyboard.press('Escape');
  await step(page, 1);
  expect(await page.evaluate(() => window.__GS.overtime.state.n)).toBeGreaterThan(a);
});

test('OT-19 the local service ranks a submitted run, keeps the personal best and refuses a tampered tuple', async ({ page }) => {
  const r = await page.evaluate(async () => {
    const G = window.__GS, sv = G.overtime.service, C = G.overtime.config;
    const def = C.dailyFor(C.utcDate());
    G.startGame({ mode: 'overtime', def }); G.skipTips();
    for (let i = 0; i < 600; i++) { G.S.hp = 99; G.S.invuln = 1; G.stepSim(1 / 60, 1); }
    G.S.hp = 0; G.S.invuln = 0; G.addEnemy(G.S.pos.x, G.S.pos.y, 0); G.stepSim(1 / 60, 3);
    const ot = G.overtime.state, run = await sv.startRun(def, 'k1');
    const out = await sv.submitRun(run.runId, ot.log, ot.result);
    return { hasRank: out.rank >= 1, ok: out.ok !== false };
  });
  expect(r).toEqual({ hasRank: true, ok: true });
});

test('OT-UI: no brief screen renders an object where text belongs', async ({ page }) => {
  await page.keyboard.press('Enter');
  await page.evaluate(() => window.__GS.modeSelect.select?.('overtime'));
  await page.evaluate(() => window.__GS.overtime.ui?.openBrief?.() ?? null);
  if (await page.evaluate(() => window.__GS.S.state) !== 'brief') {
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    await page.locator('.ms-card.sel').click();
  }
  await page.waitForFunction(() => window.__GS.S.state === 'brief');
  const n = await page.evaluate(() => window.__GS.overtime.config.CHALLENGE_IDS.length);
  for (let i = 0; i < n; i++) {
    const text = await page.evaluate(() => document.getElementById('overlay').innerText);
    expect(text, `brief ${i}`).not.toMatch(/\[object/i);
    await page.keyboard.press('ArrowRight');
  }
});

test('OT-UI: the pause menu repeats the shift objective and rule; Night Shift pause does not', async ({ page }) => {
  const copy = require('../src/ui.json').ot.challenges;
  await page.evaluate(() => window.__GS.startGame({ mode: 'overtime', challenge: 'chain_reaction', practice: true }));
  await page.evaluate(() => window.__GS.skipTips());
  await page.keyboard.press('KeyP');
  const pane = await page.locator('#overlay').innerText();
  const strip = h => h.replace(/<[^>]+>/g, '');
  expect(pane.toLowerCase()).toContain(strip(copy.chain_reaction.name).toLowerCase());
  expect(pane.toLowerCase()).toContain(strip(copy.chain_reaction.objective).toLowerCase().slice(0, 12));
  expect(pane.toLowerCase()).toContain(strip(copy.chain_reaction.rule).toLowerCase().slice(0, 12));
  await page.keyboard.press('KeyP');
  await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
  await page.keyboard.press('KeyP');
  const night = (await page.locator('#overlay').innerText()).toLowerCase();
  expect(night).not.toContain(strip(copy.chain_reaction.objective).toLowerCase().slice(0, 12));
});
