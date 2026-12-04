// LOOT-01..: found items and world pickups (src/loot.js): the Ward Bubble, pickups, decoy lanterns, the Spellbook turret,
// the Bellstone, Stillwater, drops and the bag. Level setup mirrors spirits.spec.js; stepping is sim-only and deterministic.
const { test, expect, boot, step } = require('./boot');
const { copy } = require('./copy');

test.beforeEach(async ({ page }) => { await boot(page); });

async function arena(page, level = 'old_churchyard') {
  await page.evaluate(lv => {
    const G = window.__GS;
    G.loadLevel(lv);
    G.skipTips('all');
    G.S.spawnClock = 1e9; G.clearEnemies(); G.S.hp = 2; G.S.invuln = 0; G.S.realm = 0;
    G.S.pos.set(0, 4); G.S.facing.set(0, -1);
    G.director.phase = 'hold';
  }, level);
}
const stat = page => page.evaluate(() => { const G = window.__GS; return { hp: G.S.hp, bubble: G.loot.bubble, invuln: G.S.invuln, inv: { ...G.loot.inv }, freeze: G.loot.freeze }; });

test('LOOT-01 the Ward Bubble absorbs exactly one hit, keeps your chain, then pops', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.combo = 4; G.S.comboTimer = 9; G.loot.bubble = 1; G.addEnemy(0, 3.9, 0); });
  await step(page, 0.1);
  let s = await stat(page);
  expect(s).toMatchObject({ hp: 2, bubble: 0 });
  expect(s.invuln).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__GS.S.combo)).toBe(4);
  expect(await page.evaluate(() => window.__GS.events.history.filter(e => e.type === 'bubble_popped').length)).toBe(1);
  await page.evaluate(() => { const G = window.__GS; G.S.invuln = 0; G.enemies[0].pos.set(0, 3.95); });   // no bubble left: the next hit costs a heart
  await step(page, 0.1);
  expect((await stat(page)).hp).toBe(1);
});

test('LOOT-02 pickups: heart heals (never past full), shield bubbles, parcel fills the bag up to three', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.addPickup('heart', 0, 4.2, 0); G.addPickup('shield', 0.2, 4.2, 0); G.addPickup('parcel', -0.2, 4.2, 0, 'lure_brass'); });
  await step(page, 0.1);
  let s = await stat(page);
  expect(s).toMatchObject({ hp: 3, bubble: 1 }); expect(s.inv.lure_brass).toBe(1);
  // at full hearts a Heart stays on the ground; a full stack leaves the Parcel alone
  await page.evaluate(() => { const G = window.__GS; G.grant('lure_brass', 5); G.addPickup('heart', 0, 4.2, 0); G.addPickup('parcel', 0, 4.1, 0, 'lure_brass'); });
  await step(page, 0.2);
  s = await stat(page);
  expect(s.hp).toBe(3); expect(s.inv.lure_brass).toBe(3);
  expect(await page.evaluate(() => window.__GS.loot.pickups.filter(p => !p.taken).length)).toBe(2);   // heart and parcel stay on the ground
});

test('LOOT-03 a pickup lies in one realm: you collect it only while standing in that realm', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => window.__GS.addPickup('parcel', 0, 4.2, 1, 'bellstone'));
  await step(page, 0.2);
  expect((await stat(page)).inv.bellstone).toBe(0);
  await page.evaluate(() => { window.__GS.S.realm = 1; });
  await step(page, 0.2);
  expect((await stat(page)).inv.bellstone).toBe(1);
});

test('LOOT-04 drops are deterministic per seed and scale with the tier', async ({ page }) => {
  const run = (tier, seed) => page.evaluate(([t, sd]) => {
    const G = window.__GS; G.setTier(t); G.setNextSeed(sd); G.startGame({ mode: 'night' });
    const out = [];
    for (let i = 0; i < 300; i++) { const p = G.dropFrom({ pos: { x: 0, y: 0 } }, { souls: true }); if (p) { out.push(p.kind + (p.item ? ':' + p.item : '')); G.loot.pickups.length = 0; } }
    return out;
  }, [tier, seed]);
  const a = await run(3, 1234), b = await run(3, 1234), dusk = await run(1, 1234), dead = await run(5, 1234);
  expect(a).toEqual(b);
  expect(a.length).toBeGreaterThan(15); expect(a.length).toBeLessThan(90);          // roughly 1 in 10
  expect(dead.length).toBeGreaterThan(dusk.length);          // hard tiers drop more (and Fleet Foot only appears there)
  for (const k of ['heart', 'parcel']) expect(a.some(x => x.startsWith(k))).toBe(true);
});

test('LOOT-05 a lantern decoy draws ghosts off the player and breaks when bitten through', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; G.grant('lure_paper'); G.S.pos.set(0, 6); G.S.facing.set(0, -1); G.useItem('lure_paper'); G.addEnemy(5, 0, 0); });
  const before = await page.evaluate(() => ({ lure: window.__GS.loot.lures[0].pos.toArray(), e: window.__GS.enemies[0].pos.toArray() }));
  await step(page, 1.0);
  const mid = await page.evaluate(() => { const G = window.__GS, l = G.loot.lures[0], e = G.enemies[0]; return { gap: e.pos.distanceTo(l.pos), hp: l.hp, toPlayer: e.pos.distanceTo(G.S.pos) }; });
  expect(mid.gap).toBeLessThan(Math.hypot(before.e[0] - before.lure[0], before.e[1] - before.lure[1]) - 1.5);   // walked toward the lantern
  await step(page, 6);
  const end = await page.evaluate(() => ({ lures: window.__GS.loot.lures.length, broke: window.__GS.events.history.filter(e => e.type === 'lure_broken').length }));
  expect(end).toEqual({ lures: 0, broke: 1 });                                                                    // paper lantern: ~3 s of biting
});

test('LOOT-06 lanterns: tiers hold longer, two at a time, other-realm ghosts and shielded Choirs ignore them', async ({ page }) => {
  await arena(page, 'catacombs');
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; ['lure_paper', 'lure_brass', 'lure_spirit'].forEach(k => G.grant(k)); });   // the bag holds three in total
  const ok = await page.evaluate(() => { const G = window.__GS; return [G.useItem('lure_paper'), G.useItem('lure_brass'), G.useItem('lure_spirit')]; });
  expect(ok).toEqual([true, true, false]);                                                                         // max two in play
  const hp = await page.evaluate(() => window.__GS.loot.lures.map(l => l.max));
  expect(hp[1]).toBeGreaterThan(hp[0]);
  const t = await page.evaluate(() => { const G = window.__GS, l = G.loot.lures[0], lp = l.pos;
    const other = G.addEnemy(lp.x + 3, lp.y, 1), shielded = G.addEnemy(lp.x - 3, lp.y, 0, false, 'choir'), plain = G.addEnemy(lp.x, lp.y + 3, 0);
    return { other: G.loot.lures.length, ids: [other.id, shielded.id, plain.id] }; });
  await step(page, 0.5);
  const moved = await page.evaluate(ids => {
    const G = window.__GS, l = G.loot.lures[0]; const d = id => G.enemies.find(e => e.id === id).pos.distanceTo(l.pos);
    return ids.map(d);
  }, t.ids);
  expect(moved[0]).toBeGreaterThan(2.5);          // other realm: barely drifts
  expect(moved[1]).toBeGreaterThan(2.5);          // shielded Choir: heads for the player, not the lantern
  expect(moved[2]).toBeLessThan(2.4);             // an ordinary ghost closes in on it
});

test('LOOT-07 the Spellbook turret shoves ghosts back and stuns them, then expires', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; G.grant('spellbook'); G.S.pos.set(0, 4); G.useItem('spellbook'); G.S.pos.set(0, 8); G.addEnemy(0, 2.2, 0); });
  const d0 = await page.evaluate(() => window.__GS.enemies[0].pos.distanceTo(window.__GS.loot.turrets[0].pos));
  await step(page, 0.7);
  const d1 = await page.evaluate(() => window.__GS.enemies[0].pos.distanceTo(window.__GS.loot.turrets[0].pos));
  expect(d1).toBeGreaterThan(d0 + 1);
  expect(await page.evaluate(() => window.__GS.events.history.filter(e => e.type === 'turret_pulse').length)).toBeGreaterThanOrEqual(1);
  await step(page, 10);
  expect(await page.evaluate(() => window.__GS.loot.turrets.length)).toBe(0);
});

test('LOOT-08 the Bellstone tolls once: a wide shove that also clears shots', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; G.grant('bellstone'); G.S.pos.set(0, 4); G.useItem('bellstone'); G.S.pos.set(0, 9); G.addEnemy(3, 4, 0); G.addProjectile(1.5, 4, -1, 0, 0); });
  await step(page, 0.5);
  const o = await page.evaluate(() => { const G = window.__GS; return { d: G.enemies[0].pos.distanceTo(G.loot.turrets[0]?.pos ?? { x: 0, y: 4, distanceTo: 0 }), shots: G.projectiles.length, tolls: G.events.history.filter(e => e.type === 'bellstone_tolled').length }; });
  expect(o.tolls).toBe(1); expect(o.shots).toBe(0);
  await step(page, 3);
  expect(await page.evaluate(() => window.__GS.loot.turrets.length)).toBe(0);
});

test('LOOT-09 Stillwater freezes the active realm\'s ghosts and shots, then releases them', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; G.addPickup('hourglass', 0, 4.1, 0); G.addEnemy(6, 0, 0); G.addProjectile(-6, 0, 1, 0, 0); });
  await step(page, 0.1);
  const a = await page.evaluate(() => ({ e: window.__GS.enemies[0].pos.toArray(), b: window.__GS.projectiles[0].pos.toArray() }));
  await step(page, 1.5);
  const b = await page.evaluate(() => ({ e: window.__GS.enemies[0].pos.toArray(), b: window.__GS.projectiles[0].pos.toArray() }));
  expect(b).toEqual(a);
  await step(page, 2.5);
  const c = await page.evaluate(() => window.__GS.enemies[0].pos.toArray());
  expect(c).not.toEqual(a.e);
});

test('LOOT-10 the bag: I opens it and freezes the sim, 1-5 use an item, a retry restores what you carried in', async ({ page }) => {
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.S.hp = 9; G.grant('spellbook', 2); G.grant('lure_paper', 1); });
  await page.keyboard.press('KeyI');
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('bag');
  expect(await page.locator('.bag-row').count()).toBe(5);
  await expect(page.locator('.bag-row[data-item="bellstone"]')).toBeDisabled();
  const t0 = await page.evaluate(() => window.__GS.S.elapsed);
  await step(page, 0.5);                                                        // frozen while the bag is open
  expect(await page.evaluate(() => window.__GS.S.elapsed)).toBe(t0);
  await page.keyboard.press('Digit4');                                          // Spellbook
  const s = await stat(page);
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  expect(s.inv.spellbook).toBe(1);
  expect(await page.evaluate(() => window.__GS.loot.turrets.length)).toBe(1);
  await page.keyboard.press('Tab'); await page.keyboard.press('Escape');       // Tab opens, Escape closes
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  // retry restores the inventory the level was entered with
  await page.evaluate(() => { const G = window.__GS; G.retryLevel(); });
  expect((await stat(page)).inv.spellbook).toBe(0);
});

test('LOOT-11 the bag button shows in Night Shift and Overtime, with a count', async ({ page }) => {
  await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
  await arena(page);
  await page.evaluate(() => { window.__GS.grant('spellbook', 2); window.__GS.stepSim(1 / 60, 1); });
  await expect(page.locator('#bagbtn')).toBeVisible();
  await expect(page.locator('#bagbtn')).toHaveText(/BAG 2/);
  await page.locator('#bagbtn').click();
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('bag');
  await page.keyboard.press('Escape');
  await page.evaluate(() => { window.__GS.startGame({ mode: 'overtime' }); window.__GS.stepSim(1 / 60, 1); });
  await expect(page.locator('#bagbtn')).toBeVisible();
});

test('LOOT-12 Soul Draw pulls scattered souls back to you in a souls level', async ({ page }) => {
  await arena(page, 'hollow_grounds');
  test.skip((await page.evaluate(() => window.__GS.campaign.level.kind)) !== 'souls', 'level order changed');
  await page.evaluate(() => {                                                         // take a hit while carrying 3 souls: they scatter round you
    const G = window.__GS, s = G.campaign.souls;
    G.S.hp = 9; G.S.pos.set(5, 3); G.S.invuln = 0; s.next = 1e9; s.carried = 3; G.addEnemy(5, 3.05, 0);
  });
  await step(page, 0.05);
  expect(await page.evaluate(() => ({ orbs: window.__GS.campaign.souls.orbs.length, carried: window.__GS.campaign.souls.carried }))).toEqual({ orbs: 3, carried: 0 });
  await page.evaluate(() => { const G = window.__GS; G.clearEnemies(); G.campaign.souls.lock = 0; G.addPickup('magnet', 5, 3.1, 0); });
  await step(page, 0.1);
  expect(await page.evaluate(() => window.__GS.loot.magnet)).toBeGreaterThan(3);
  await step(page, 0.8);
  expect(await page.evaluate(() => window.__GS.campaign.souls.carried)).toBe(3);      // all three flew in and were carried
});

test('LOOT-13 the bag panel fits inside the viewport on desktop, small windows and landscape phones', async ({ page }) => {
  await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
  await arena(page);
  await page.evaluate(() => { const G = window.__GS; G.grant('lure_paper'); G.grant('spellbook', 3); });
  for (const [w, h] of [[1280, 720], [640, 360], [844, 390], [568, 320]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => { const G = window.__GS; if (G.S.state !== 'bag') G.openBag(); });
    // the layout follows the resize a frame or two later, so wait for the panel to settle inside the viewport
    await expect.poll(async () => {
      const r = await page.locator('.bag-panel').boundingBox();
      return r && r.y >= -1 && r.y + r.height <= h + 1 && r.x >= -1 && r.x + r.width <= w + 1;
    }, { message: `${w}x${h}: bag panel inside the viewport`, timeout: 3000 }).toBe(true);
    await page.evaluate(() => window.__GS.closeBag());
  }
});

test('BAG-HUD carried items are listed on screen with their key and count, and tapping one uses it', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips(); G.grant('bellstone'); G.grant('bellstone'); G.stepSim(1 / 30, 2); });
  const bar = page.locator('#itembar .it');
  await expect(bar).toHaveCount(1);
  await expect(bar.first()).toContainText('x2');
  await bar.first().dispatchEvent('click');
  await page.evaluate(() => window.__GS.stepSim(1 / 30, 2));
  await expect(bar.first()).toContainText('x1');
});

test('BAG-PAUSE the pause menu has a BAG tab listing items; picking one resumes play and uses it', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips(); G.grant('bellstone', 2); G.stepSim(1 / 30, 2); G.S.state = 'playing'; });
  await page.keyboard.press('KeyP');
  await page.locator('[data-tab="bag"]').click();
  const row = page.locator('.menu-pane [data-use="bellstone"]');
  await expect(row).toContainText('x2');
  await row.click();
  expect(await page.evaluate(() => ({ s: window.__GS.S.state, n: window.__GS.loot.inv.bellstone }))).toEqual({ s: 'playing', n: 1 });
});

test('SWIFT-01 Fleet Foot only drops on the hard tiers and boosts the dash for a while', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const G = window.__GS, w = {};
    for (const t of [1, 3, 4, 5]) { G.setTier(t); w[t] = G.TUNING.items.drop.weights.swift; }
    G.setTier(4); G.startGame({ mode: 'night' }); G.skipTips(); G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 99;
    G.S.pos.set(0, 0); G.S.facing.set(1, 0); G.cross(); G.stepSim(1 / 60, 20); const plain = G.S.pos.x; G.stepSim(1 / 60, 90);
    G.loot.swift = 5; G.S.pos.set(-5, 0); G.S.dashCd = 0; G.S.facing.set(1, 0); G.cross(); const cd = G.S.dashCd; G.stepSim(1 / 60, 20); const fast = G.S.pos.x + 5;
    G.setTier(3);
    return { w, plain, fast, cd };
  });
  expect(r.w).toEqual({ 1: 0, 3: 0, 4: 2, 5: 3 });
  expect(r.fast).toBeGreaterThan(r.plain * 1.2);
  expect(r.cd).toBeLessThan(0.8);
});

test('BAG-CAP the bag holds 3 items in total; a parcel you have no room for stays on the floor', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips('all'); G.clearEnemies(); G.S.spawnClock = 1e9;
    G.grant('lure_paper', 2); G.grant('spellbook', 2);                       // only one spellbook fits
    const inv = { ...G.loot.inv };
    G.S.pos.set(0, 0); const p = G.addPickup('parcel', 0, 0, G.S.realm, 'bellstone'); G.stepSim(1 / 60, 10);
    const full = { bell: G.loot.inv.bellstone, left: G.loot.pickups.includes(p) };
    G.useItem('lure_paper'); G.stepSim(1 / 60, 10);                          // room again: the parcel is picked up
    return { inv, full, after: G.loot.inv.bellstone, total: Object.values(G.loot.inv).reduce((a, b) => a + b, 0) };
  });
  expect(r.inv).toMatchObject({ lure_paper: 2, spellbook: 1 });
  expect(r.full).toEqual({ bell: 0, left: true });
  expect(r.after).toBe(1); expect(r.total).toBe(3);
});

test('BAG-KEYS desktop: in the pause menu 1-5 place an item, and on the BAG tab arrows pick and Enter places', async ({ page }) => {
  await boot(page);
  await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips(); G.grant('lure_paper'); G.grant('spellbook'); G.stepSim(1 / 30, 2); G.S.state = 'playing'; });
  await page.keyboard.press('KeyP');
  await page.keyboard.press('Digit4');                                       // spellbook, from the PAUSE tab
  expect(await page.evaluate(() => [window.__GS.S.state, window.__GS.loot.turrets.length, window.__GS.loot.inv.spellbook])).toEqual(['playing', 1, 0]);
  await page.keyboard.press('KeyP');
  await page.locator('[data-tab="bag"]').click();
  expect(await page.evaluate(() => window.__GS.loot.preview)).toBe('lure_paper');   // the selected item's reach is previewed
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => [window.__GS.S.state, window.__GS.loot.lures.length, window.__GS.loot.preview])).toEqual(['playing', 1, null]);
});

test('ITEM-RANGE placed items show their reach on the floor, and the Spellbook clears its whole radius', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const G = window.__GS, T = G.TUNING.items; G.startGame({ mode: 'night' }); G.skipTips('all'); G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 99; G.S.invuln = 1e9;
    G.S.pos.set(0, 0); G.grant('spellbook'); G.grant('lure_brass');
    const near = G.addEnemy(1.5, 0, G.S.realm), edge = G.addEnemy(-(T.spellbook.radius - 0.4), 0, G.S.realm);
    G.useItem('spellbook'); G.stepSim(1 / 60, 60);   // the pulse lands at 0.5 s, then the shove glides out over a few frames
    const pushed = { near: near.pos.x, edge: edge.pos.x, stun: near.stun > 0 && edge.stun > 0 };
    G.stepManual(1 / 60, 2);
    const t = G.loot.turrets[0];
    G.S.facing.set(0, 1); G.useItem('lure_brass'); G.stepManual(1 / 60, 2);
    const l = G.loot.lures[0];
    const world = a => { const v = a.getWorldScale(new a.scale.constructor()); return v.x; };
    return { tArea: world(t.area), tR: T.spellbook.radius, lArea: world(l.area), lR: T.lure.lure_brass.range, ...pushed };
  });
  expect(r.tArea).toBeCloseTo(r.tR, 3); expect(r.lArea).toBeCloseTo(r.lR, 3);
  expect(r.near).toBeGreaterThan(3); expect(r.edge).toBeLessThan(-5.6); expect(r.stun).toBe(true);
});

test('ITEM-BOTH turrets push and stun ghosts in both worlds', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips('all'); G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 99; G.S.invuln = 1e9;
    G.S.pos.set(0, 0); G.S.realm = 0; G.grant('spellbook');
    const same = G.addEnemy(2, 0, 0), other = G.addEnemy(-2, 0, 1);
    G.useItem('spellbook'); G.stepSim(1 / 60, 60);   // the pulse lands at 0.5 s, then the shove glides out over a few frames
    return { same: same.pos.x, other: other.pos.x, stun: same.stun > 0 && other.stun > 0 };
  });
  expect(r.same).toBeGreaterThan(3); expect(r.other).toBeLessThan(-3); expect(r.stun).toBe(true);
});

test('LOOT-LABEL a ground pickup shows its name when you stand close, and a Parcel names the item inside', async ({ page }) => {
  await arena(page);
  const tag = page.locator('#groundtag');
  // out of label range: no name
  await page.evaluate(() => { const G = window.__GS; G.addPickup('shield', 0, 0, 0); G.S.pos.set(0, 6); });
  await step(page, 0.05);
  await expect(tag).not.toHaveClass(/on/);
  // walk into label range (still outside auto-pickup): Ward Bubble name
  await page.evaluate(r => { window.__GS.S.pos.set(0, r * 0.6); }, await page.evaluate(() => window.__GS.TUNING.items.pickupLabel));
  await step(page, 0.05);
  await expect(tag).toHaveClass(/on/);
  await expect(tag).toHaveText(copy.items.shield.name);
  // Parcel shows the bag item it holds, not the word Parcel
  await page.evaluate(() => {
    const G = window.__GS;
    G.loot.pickups.length = 0;
    G.addPickup('parcel', 0, 4, 0, 'bellstone');
    G.S.pos.set(0, 4 + G.TUNING.items.pickupLabel * 0.5);
  });
  await step(page, 0.05);
  await expect(tag).toHaveText(copy.items.bellstone.name);
  // other realm: no label until you cross
  await page.evaluate(() => { window.__GS.S.realm = 1; });
  await step(page, 0.05);
  await expect(tag).not.toHaveClass(/on/);
});

test('ITEM-SMOOTH a turret shove glides the ghost away over a few frames instead of teleporting it', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips('all'); G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 99; G.S.invuln = 1e9;
    G.S.pos.set(0, 6); G.S.realm = 0; G.grant('spellbook');
    const e = G.addEnemy(2, 0, 0), start = e.pos.x, xs = [];
    G.S.pos.set(0, 0); G.useItem('spellbook');
    for (let i = 0; i < 90; i++) { G.stepSim(1 / 60, 1); xs.push(e.pos.x); }
    let jump = 0; for (let i = 1; i < xs.length; i++) jump = Math.max(jump, Math.abs(xs[i] - xs[i - 1]));
    return { moved: xs[xs.length - 1] - start, jump, frames: xs.filter((x, i) => i && Math.abs(x - xs[i - 1]) > 0.02).length };
  });
  expect(r.moved).toBeGreaterThan(1.5);                    // it really was shoved
  expect(r.jump).toBeLessThan(r.moved * 0.4);               // no single frame covers most of it
  expect(r.frames).toBeGreaterThan(5);                      // spread over several frames
});

test('ITEM-BARRIER nobody who respects the barrier can hurt you inside a turret\'s reach; outside it they can', async ({ page }) => {
  await boot(page);
  const run = (item, offset) => page.evaluate(([item, offset]) => {
    const G = window.__GS; G.startGame({ mode: 'night' }); G.skipTips('all'); G.clearEnemies(); G.S.spawnClock = 1e9; G.S.hp = 2; G.S.invuln = 0; G.S.realm = 0;
    G.S.pos.set(0, 0); G.grant(item); G.useItem(item);
    G.S.pos.set(offset, 0);                                     // stand at the turret, or well outside its radius
    G.addEnemy(offset + 0.3, 0, 0); G.addEnemy(offset - 0.3, 0.4, 0);
    G.stepSim(1 / 60, 150);
    return G.S.hp;
  }, [item, offset]);
  for (const item of ['spellbook', 'bellstone']) {
    expect(await run(item, 0), `${item}: inside`).toBe(2);
    const r = await page.evaluate(i => window.__GS.TUNING.items[i].radius, item);
    expect(await run(item, r + 3), `${item}: outside`).toBeLessThan(2);
  }
});

test('LOOT-WARD lanterns draw the raiders on the Last Ward off their pillars', async ({ page }) => {
  await arena(page, 'last_ward');
  const r = await page.evaluate(() => {
    const G = window.__GS; G.S.hp = 99; G.S.pos.set(0, 4); G.S.facing.set(0, -1); G.grant('lure_brass'); G.useItem('lure_brass');
    const lure = G.loot.lures[0], hp0 = lure.hp;
    const e = G.addEnemy(lure.pos.x + 2, lure.pos.y, 0); e.ward = true; e.wardSpeed = 1.2; e.dps = 1; e.atk = 1;
    const d0 = e.pos.distanceTo(lure.pos);
    G.stepSim(1 / 60, 90);
    return { d0, d1: e.pos.distanceTo(lure.pos), hp0, hp1: lure.hp };
  });
  expect(r.d1).toBeLessThan(r.d0);          // it walked to the lantern, not to a pillar
  expect(r.hp1).toBeLessThan(r.hp0);        // and gnaws it
});
