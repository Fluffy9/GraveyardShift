// Boot / E2E-02, PAUSE-01, RESET-01: session-level behavior driven through the real keyboard.
const { test, expect, boot, step, startRun, quiet, addEnemy, setState, snap, countFinishCalls } = require('./boot');
const K = require('./constants');
const { copy, snippet } = require('./copy');

test.beforeEach(async ({ page }) => { await boot(page); });

test('E2E-02 boot shows the title; Enter picks a shift and starts; Space crosses and HUD follows; R restarts', async ({ page }) => {
  // title (no pageerror is enforced by the auto fixture)
  await expect(page.locator('body')).toHaveClass(/ready/);
  const overlay = page.locator('#overlay');
  await expect(overlay).toHaveClass(/show/);
  await expect(overlay.locator('[role=img]')).toHaveAttribute('aria-label', copy.titleScreen.ariaLabel);
  await expect(overlay.locator('.flavor')).toContainText(snippet(copy.titleScreen.flavor));
  // Start control uses key/gesture icons; assert structure + suffix from copy.
  const start = overlay.locator('.title-start');
  await expect(start).toContainText(copy.titleScreen.startSuffix);
  await expect(start.locator('.spr-key_enter')).toBeVisible();
  expect((await snap(page)).state).toBe('title');

  // Enter opens the play-style select; Left wraps from Night Shift to Overtime; Enter clocks in
  await page.keyboard.press('Enter');
  expect((await snap(page)).state).toBe('select');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  expect((await snap(page)).state).toBe('brief');            // Overtime shows today's challenge first; Enter plays it
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__GS.S.state === 'playing');
  expect(await page.evaluate(() => window.__GS.S.mode)).toBe('overtime');
  await expect(overlay).not.toHaveClass(/show/);
  await quiet(page);                            // skip tutorial freezes + random spawns
  await step(page, 1 / 60);
  await expect(page.locator('#realm span')).toHaveClass(/spr-tag_living/);
  await expect(page.locator('#score')).toHaveText('000000');

  await page.keyboard.press('Space');
  await step(page, 1 / 60);
  expect((await snap(page)).realm).toBe(1);
  await expect(page.locator('#realm span')).toHaveClass(/spr-tag_spirit/);

  // dirty the run, then restart from the pause menu
  await setState(page, { score: 700, combo: 3, hp: 1 });
  await step(page, 1 / 60);
  await expect(page.locator('#score')).toHaveText('000700');
  await page.keyboard.press('KeyP'); await page.locator('[data-action="restart"]').click();
  await quiet(page);
  await step(page, 1 / 60);
  const s = await snap(page);
  expect(s).toMatchObject({ state: 'playing', realm: 0, hp: K.START_HP, score: 0, combo: 0 });
  await expect(page.locator('#realm span')).toHaveClass(/spr-tag_living/);
  await expect(page.locator('#score')).toHaveText('000000');
  await expect(page.locator('#hearts .spr-heart')).toHaveCount(3);
});

test('PAUSE-01 pausing mid-dash freezes the simulation; resuming finishes the dash', async ({ page }) => {
  await startRun(page);
  await addEnemy(page, 5, 4, 1);               // an active chaser that would move if time ran
  await page.keyboard.press('Space');
  await step(page, 0.06);
  const before = await snap(page);
  expect(before.dashRemaining).toBeGreaterThan(0);

  await page.keyboard.press('Escape');
  expect((await snap(page)).state).toBe('paused');
  await expect(page.locator('#overlay .menu-panel')).toBeVisible();
  await step(page, 2);
  const frozen = await snap(page);
  expect(frozen.state).toBe('paused');
  expect({ ...frozen, state: 'playing' }).toEqual(before);   // elapsed, pos, dash, cooldown, enemies all identical

  await page.keyboard.press('KeyP');           // resume
  expect((await snap(page)).state).toBe('playing');
  await step(page, 0.2);
  const after = await snap(page);
  expect(after.dashRemaining).toBe(0);
  expect(after.pos[1]).toBeCloseTo(-K.DASH_DISTANCE, 2);
  expect(after.elapsed).toBeGreaterThan(before.elapsed);
});

test('RESET-01 restart after death resets state, HP, realm, score, combo and enemies', async ({ page }) => {
  await startRun(page);
  await countFinishCalls(page);
  // build up some state: a kill (score + combo), a cross, then die
  await addEnemy(page, 0, -2.5, 1);
  await page.keyboard.press('Space');
  await step(page, 0.25);
  expect(await snap(page)).toMatchObject({ score: 100, combo: 1, realm: 1 });
  await setState(page, { hp: 1 });
  await addEnemy(page, 0, -5.2, 1);            // on top of the player
  await page.evaluate(() => { window.__old = window.__GS.enemies[0]; });
  await step(page, 0.5);
  expect((await snap(page)).state).toBe('lost');

  await page.waitForTimeout(650);                 // results ignore keys for 0.6 s
  await page.keyboard.press('KeyR');
  const s = await snap(page);
  expect(s).toMatchObject({
    state: 'playing', realm: 0, hp: K.START_HP, score: 0, combo: 0, banished: 0, crossed: false,
    elapsed: 0, dashCd: 0, dashRemaining: 0, invuln: 0, projectiles: 0,
  });
  // back at the start; today's stage may nudge it off an obstacle, so allow a tile (the stage depends on the UTC date)
  expect(Math.hypot(s.pos[0] - K.START_POS[0], s.pos[1] - K.START_POS[1])).toBeLessThanOrEqual(1.5);
  // a fresh opening wave from the director (tick 0), none left over from before
  await step(page, 1 / 60);
  expect((await snap(page)).enemies.length).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__GS.enemies.includes(window.__old))).toBe(false);
  await expect(page.locator('#overlay')).not.toHaveClass(/show/);
});

test('RESET-01b the pause menu restarts mid-run, and R alone does nothing', async ({ page }) => {
  await startRun(page);
  await setState(page, { score: 900, combo: 4, hp: 2, realm: 1 });
  await addEnemy(page, 3, 3, 0);
  await page.keyboard.press('KeyR');                                   // too easy to hit by accident: no longer restarts
  expect(await snap(page)).toMatchObject({ state: 'playing', score: 900, combo: 4, hp: 2 });
  await page.keyboard.press('KeyP'); await page.locator('[data-action="restart"]').click();
  expect(await snap(page)).toMatchObject({ state: 'playing', realm: 0, hp: K.START_HP, score: 0, combo: 0 });
  await step(page, 1 / 60);
  expect((await snap(page)).enemies.length).toBeGreaterThan(0);
});
