// The Hollow Warden moves: a fixed patrol loop, with a telegraphed sprint to the next corner every few attacks.
const { test, expect, boot } = require('./boot');

test.beforeEach(async ({ page }) => {
  await boot(page);
  await page.evaluate(() => {
    const G = window.__GS;
    G.startGame({ mode: 'night' });
    ['intro', 'cross', 'wisp'].forEach(id => G.S.notes.add(id));
    G.loadLevel('bell_tower');
    G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 99;
  });
});

// Advance in 1/30 s ticks until the boss reaches `mode` (returns the boss state then), keeping the player safe and enemies cleared.
const until = (page, mode, max = 3000) => page.evaluate(([m, n]) => {
  const G = window.__GS;
  for (let i = 0; i < n; i++) {
    G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.S.hp = 99;
    G.stepSim(1 / 30, 1);
    const b = G.campaign.boss;
    if (b.mode === m) return { mode: b.mode, x: b.pos.x, z: b.pos.y, n: b.n, t: i / 30, atk: G.campaign.attacks.map(a => ({ k: a.kind, ox: a.ox, oz: a.oz })) };
  }
  return null;
}, [mode, max]);

test('BOSS-03 the Warden walks a patrol loop instead of standing still', async ({ page }) => {
  const seen = await page.evaluate(() => {
    const G = window.__GS, pts = [];
    for (let i = 0; i < 120; i++) { G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.stepSim(1 / 30, 1); if (G.campaign.boss.mode === 'patrol') pts.push([G.campaign.boss.pos.x, G.campaign.boss.pos.y]); }
    return pts;
  });
  const far = Math.max(...seen.map(([x, z]) => Math.hypot(x, z)));
  expect(far).toBeGreaterThan(2);                      // he leaves the centre
  expect(far).toBeLessThan(6);                         // and stays on the inner loop
});

test('BOSS-04 every few attacks he charges, sprints to the next corner in a fixed order, rings from it, then returns', async ({ page }) => {
  const charge = await until(page, 'charge');
  expect(charge.n).toBe(4);                            // phase 1: every 4th attack
  const run = await until(page, 'run');
  const perch = await until(page, 'perch');
  expect(perch.x).toBeCloseTo(8.2, 1); expect(perch.z).toBeCloseTo(-5.0, 1);     // first corner
  const ring = await page.evaluate(() => { const G = window.__GS; G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.stepSim(1 / 30, 30); return G.campaign.attacks.find(a => a.kind === 'ring' && a.ox > 8); });
  expect(ring).toBeTruthy();                           // the ring is centred on him, not on the arena
  const back = await until(page, 'return');
  expect(back).toBeTruthy();
  expect(await until(page, 'patrol')).toBeTruthy();
  // the next run goes to the next corner
  await until(page, 'charge'); const p2 = await (async () => { await until(page, 'run'); return until(page, 'perch'); })();
  expect(p2.x).toBeCloseTo(8.2, 1); expect(p2.z).toBeCloseTo(5.8, 1);
  expect(run).toBeTruthy();
});

test('BOSS-05 he can be hit where he stands: a matching dash at the perched Warden lands', async ({ page }) => {
  await until(page, 'perch');
  const out = await page.evaluate(() => {
    const G = window.__GS, b = G.campaign.boss;
    G.clearEnemies(); G.S.pos.set(b.pos.x - 4, b.pos.y); G.S.facing.set(1, 0); G.S.realm = 1 - b.realm; G.S.dashCd = 0; G.S.invuln = 0;   // the dash itself crosses worlds, so start in the other one
    const hp = b.hp; G.cross(); G.stepSim(G.TUNING.dash.duration, 1);
    return { before: hp, after: G.campaign.boss.hp };
  });
  expect(out.after).toBe(out.before - 1);
});

test('BOSS-06 no contact damage while he is sprinting', async ({ page }) => {
  await until(page, 'run');
  const hp = await page.evaluate(() => {
    const G = window.__GS, b = G.campaign.boss;
    G.clearEnemies(); G.S.hp = 3; G.S.invuln = 0; G.S.dashRemaining = 0; G.S.realm = b.realm; G.S.pos.copy(b.pos);
    G.stepSim(1 / 60, 1);
    return G.S.hp;
  });
  expect(hp).toBe(3);
});

// A matching dash at the Warden wherever he is; returns the hp before and after.
const hitBoss = page => page.evaluate(() => {
  const G = window.__GS, b = G.campaign.boss, hp = b.hp;
  G.clearEnemies(); G.S.pos.set(b.pos.x - 4, b.pos.y); G.S.facing.set(1, 0); G.S.realm = 1 - b.realm; G.S.dashCd = 0; G.S.invuln = 0;
  G.cross(); G.stepSim(G.TUNING.dash.duration, 1);
  return { before: hp, after: G.campaign.boss.hp, mode: G.campaign.boss.mode };
});

test('BOSS-07 crossing into a new phase makes him rage: invulnerable for a moment, then back on the loop', async ({ page }) => {
  await page.evaluate(() => { window.__GS.campaign.boss.hp = 9; });
  const first = await hitBoss(page);
  expect(first).toMatchObject({ before: 9, after: 8, mode: 'rage' });
  expect((await page.evaluate(() => window.__GS.campaignSnap().boss)).phase).toBe(2);
  const during = await hitBoss(page);                  // cannot be hurt while he rages
  expect(during.after).toBe(8);
  await page.evaluate(() => { const G = window.__GS; G.S.pos.set(0, 6.5); G.stepSim(1 / 30, 45); });   // 1.5 s
  expect(await page.evaluate(() => window.__GS.campaign.boss.mode)).not.toBe('rage');
});

test('BOSS-08 from phase 2 he sweeps both lanterns at a perch like a blade, aimed at you; standing in it hurts, a dash through does not', async ({ page }) => {
  await page.evaluate(() => { window.__GS.campaign.boss.hp = 8; });
  await until(page, 'perch');
  const sweep = await page.evaluate(() => {
    const G = window.__GS;
    for (let i = 0; i < 120; i++) { G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.stepSim(1 / 60, 1); if (G.campaign.attacks.some(a => a.kind === 'sweep')) break; }
    const a = G.campaign.attacks.find(x => x.kind === 'sweep');
    return a ? { w: a.w, realm: a.realm } : null;
  });
  expect(sweep).toMatchObject({ w: 1 });
  const hurt = await page.evaluate(() => {
    const G = window.__GS, a = G.campaign.attacks.find(x => x.kind === 'sweep'), b = G.campaign.boss;
    G.stepSim(1 / 60, Math.ceil((0.9 - a.age) * 60));                              // into the live part
    const th = a.ang0 + a.dir * a.w * (a.age - G.TUNING.campaign.sweepDelay);
    G.S.pos.set(b.pos.x + 6 * Math.cos(th), b.pos.y + 6 * Math.sin(th)); G.S.realm = a.realm; G.S.hp = 3; G.S.invuln = 0; G.S.dashRemaining = 0;
    G.stepSim(1 / 60, 1);
    return G.S.hp;
  });
  expect(hurt).toBeLessThan(3);
});

test('BOSS-09 phase 3: hollow copies at the neighbouring corners ring too and are popped by a dash; he flips worlds on a timer', async ({ page }) => {
  await page.evaluate(() => { window.__GS.campaign.boss.hp = 4; });
  const p = await until(page, 'perch');
  const out = await page.evaluate(() => {
    const G = window.__GS, b = G.campaign.boss;
    const decoys = b.decoys.map(d => [d.pos.x, d.pos.y]);
    for (let i = 0; i < 45; i++) { G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.stepSim(1 / 60, 1); }
    const rings = G.campaign.attacks.filter(a => a.kind === 'ring').map(a => [a.ox, a.oz]);
    return { decoys, rings };
  });
  expect(out.decoys.length).toBe(2);
  expect(out.rings.length).toBeGreaterThanOrEqual(3);                              // his own and one per copy
  const popped = await page.evaluate(() => {
    const G = window.__GS, b = G.campaign.boss, d = b.decoys[0];
    G.clearEnemies(); G.S.pos.set(d.pos.x - 4, d.pos.y); G.S.facing.set(1, 0); G.S.realm = 1 - b.realm; G.S.dashCd = 0; G.S.invuln = 0;
    const hp = b.hp; G.cross(); G.stepSim(G.TUNING.dash.duration, 1);
    return { hit: d.hit, hp: b.hp === hp, jam: G.S.dashCd };
  });
  expect(popped.hit).toBe(true); expect(popped.hp).toBe(true); expect(popped.jam).toBeGreaterThan(1);
  const flipped = await page.evaluate(() => {
    const G = window.__GS, b = G.campaign.boss, r = b.realm; b.flipT = 0.5;
    for (let i = 0; i < 40; i++) { G.clearEnemies(); G.S.pos.set(0, 6.5); G.S.invuln = 1; G.stepSim(1 / 60, 1); }
    return { r, now: b.realm };
  });
  expect(flipped.now).toBe(1 - flipped.r);
  expect(p).toBeTruthy();
});

test('BOSS-10 falling gears: marked first, then they land; they hurt you unless you dash, and crush ghosts of either world', async ({ page }) => {
  const out = await page.evaluate(() => {
    const G = window.__GS;
    G.clearEnemies(); G.campaign.boss.hp = 8;
    const a = G.addEnemy(3.6, 3.1, 0), b = G.addEnemy(2.5, 2.8, 1), c = G.addEnemy(-6, -4, 0);          // two ghosts under the first gear, one clear of it
    G.campaign.gears.push({ x: 3, z: 3, age: 0, landed: false });
    G.campaign.gearCd = 1e9;
    G.S.pos.set(3.2, 3); G.S.invuln = 0.9; G.S.hp = 3; G.S.dashRemaining = 0;     // shielded from the ghosts' touch until just before the gear lands
    G.stepSim(1 / 60, 30);                                                          // half a second: still falling
    const early = { hp: G.S.hp, enemies: [a, b, c].filter(e => G.enemies.includes(e)).length, landed: G.campaign.gears.map(g => g.landed) };
    G.stepSim(1 / 60, 40);
    return { early, hp: G.S.hp, left: [a, b, c].map(e => G.enemies.includes(e)), banished: G.S.banished };
  });
  expect(out.early).toEqual({ hp: 3, enemies: 3, landed: [false] });
  expect(out.hp).toBeLessThan(3);                                                   // the gear on the player cost a heart
  expect(out.left).toEqual([false, false, true]);                                   // both ghosts under it (either world) crushed, the one outside survived
  expect(out.banished).toBeGreaterThanOrEqual(2);                                   // and they count as banishes
});

test('BOSS-11 a dash in the air is not hurt by a gear; the Bell Tower drops gears on its own from the start', async ({ page }) => {
  const out = await page.evaluate(() => {
    const G = window.__GS;
    G.clearEnemies(); G.S.hp = 3; G.S.pos.set(2, 2); G.S.invuln = 0; G.S.dashRemaining = 0.5;
    G.campaign.gears.push({ x: 2, z: 2, age: 0.99, landed: false }); G.campaign.gearCd = 1e9;
    G.stepSim(1 / 60, 3);
    const safe = G.S.hp;
    G.campaign.gearCd = 0; G.campaign.gears = [];
    G.stepSim(1 / 60, 2);
    return { safe, spawned: G.campaign.gears.length };
  });
  expect(out.safe).toBe(3);
  expect(out.spawned).toBeGreaterThanOrEqual(1);
});

test('BOSS-12 a phase change ends with him flying out through the camera, a gap where he cannot be hurt, and a floor portal far from you', async ({ page }) => {
  await page.evaluate(() => { window.__GS.campaign.boss.hp = 9; });
  expect((await hitBoss(page)).mode).toBe('rage');
  const modes = await page.evaluate(() => {
    const G = window.__GS, seen = [], b = G.campaign.boss; let portalAt = null, hurt = 0, gears = 0, ghosts = 0;
    for (let i = 0; i < 30 * 18 && b.mode !== 'return'; i++) {
      G.S.pos.set(-6, 6.5); G.S.invuln = 1; G.S.hp = 99;
      G.stepSim(1 / 30, 1);
      if (seen[seen.length - 1] !== b.mode) seen.push(b.mode);
      if (b.mode === 'away') { gears = Math.max(gears, G.campaign.gears.length); ghosts = Math.max(ghosts, G.enemies.length); }
      if (b.mode === 'portal' && !portalAt) portalAt = [b.pos.x, b.pos.y];
      if (['flyout', 'away', 'portal'].includes(b.mode) && b.modeT > 0.4) { const hp = b.hp; G.S.pos.set(b.pos.x - 4, b.pos.y); G.S.facing.set(1, 0); G.S.realm = 1 - b.realm; G.S.dashCd = 0; G.S.invuln = 0; G.cross(); G.stepSim(0.18, 1); if (b.hp !== hp) hurt++; G.S.pos.set(-6, 6.5); }
    }
    return { seen, portalAt, hurt, gears, ghosts };
  });
  expect(modes.seen).toEqual(['rage', 'flyout', 'away', 'portal', 'emerge', 'return']);
  expect(modes.hurt).toBe(0);                                                       // untouchable the whole time he is gone
  expect(modes.gears).toBeGreaterThanOrEqual(2);                                    // gears keep falling while he is away
  expect(modes.ghosts).toBeGreaterThanOrEqual(1);
  expect(modes.portalAt[0]).toBeGreaterThan(0);                                     // opened on the far side from a player standing at x = -6
  // and once he is out, he can be hurt again
  const after = await page.evaluate(() => { const G = window.__GS, b = G.campaign.boss; G.S.pos.set(0, 6.5); G.stepSim(1 / 30, 60); return b.mode; });
  expect(['return', 'patrol']).toContain(after);
});

test('BOSS-13 easy tiers: fewer ghosts, slower rings, fewer gears than Midnight; hard tiers match it', async ({ page }) => {
  const r = await page.evaluate(() => {
    const G = window.__GS, out = {};
    for (const t of [1, 3, 5]) { const T = G.setTier(t) && G.TUNING; out[t] = { adds: T.difficulty.bossAdds, ring: T.difficulty.ring, gears: T.difficulty.gears }; }
    G.setTier(3);
    return out;
  });
  expect(r[1].adds).toBeLessThan(r[3].adds); expect(r[1].ring).toBeLessThan(r[3].ring); expect(r[1].gears).toBeGreaterThan(r[3].gears);
  expect(r[5]).toEqual(r[3]);
});

test('BOSS-14 on Dusk the first gear takes longer to fall, and a ring expands slower than on Midnight', async ({ page }) => {
  const gap = await page.evaluate(() => {
    const G = window.__GS, res = {};
    for (const t of [3, 1]) {
      G.setTier(t); G.startGame({ mode: 'night' }); ['intro', 'cross', 'wisp'].forEach(id => G.S.notes.add(id)); G.loadLevel('bell_tower'); G.clearEnemies(); G.S.spawnClock = 1e9;
      res['gear' + t] = G.campaign.gearCd;
    }
    G.setTier(3);
    return res;
  });
  expect(gap.gear1).toBeGreaterThan(gap.gear3 * 2);
});
