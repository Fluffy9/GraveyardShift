// Optional mouse aim (src/mouseaim.js): off by default, switched on in the pause menu's SETTINGS tab, remembered.
const { test, expect, boot, step, startRun, snap } = require('./boot');
const { copy, menuTab } = require('./copy');

const toScreen = (page, x, z) => page.evaluate(([a, b]) => { const p = window.__GS.toScreen(a, b); return { x: p.x ?? p[0], y: p.y ?? p[1] }; }, [x, z]);

test('MOUSE-01 off by default: the cursor does not steer the dash', async ({ page }) => {
  await boot(page);
  await startRun(page, { x: 0, z: 0 });                   // faces up the screen (-z)
  const t = await toScreen(page, 6, 0);
  await page.mouse.move(t.x, t.y);
  await step(page, 0.1);
  await page.keyboard.press('Space');
  await step(page, 0.4);
  const s = await snap(page);
  expect(s.pos[0]).toBeCloseTo(0, 1);                     // straight up, not toward the cursor
  expect(s.pos[1]).toBeLessThan(-3);
});

test('MOUSE-02 with it on, SPACE and a left click dash toward the cursor', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('gs.mouseaim', '1'));
  await boot(page);
  await startRun(page, { x: 0, z: 0 });                   // arena centre, so every target is well inside the screen
  let t = await toScreen(page, 6, 0);                     // due east
  await page.mouse.move(t.x, t.y);
  await step(page, 0.1);
  await page.keyboard.press('Space');
  await step(page, 0.4);
  let s = await snap(page);
  expect(s.pos[0]).toBeGreaterThan(4);                    // dashed east ...
  expect(Math.abs(s.pos[1])).toBeLessThan(0.6);           // ... not north
  await page.evaluate(() => { window.__GS.S.dashCd = 0; });
  t = await toScreen(page, s.pos[0] - 5, s.pos[1]);       // now due west of where we landed
  await page.mouse.move(t.x, t.y);
  await step(page, 0.1);
  await page.mouse.click(t.x, t.y);
  await step(page, 0.4);
  const s2 = await snap(page);
  expect(s2.pos[0]).toBeLessThan(s.pos[0] - 3);
  expect(Math.abs(s2.pos[1] - s.pos[1])).toBeLessThan(0.8);
});

test('MOUSE-03 the Settings tab toggles it and the choice is remembered', async ({ page }) => {
  await boot(page);
  await startRun(page);
  await page.keyboard.press('Escape');
  const panel = page.locator('#overlay .menu-panel');
  await panel.getByRole('tab', { name: menuTab('settings') }).click();
  const sw = panel.locator('[data-mouseaim]');
  await expect(sw).toHaveText(copy.menu.settings.mouseAimOff);
  await sw.click();
  await expect(panel.locator('[data-mouseaim]')).toHaveText(copy.menu.settings.mouseAimOn);
  expect(await page.evaluate(() => localStorage.getItem('gs.mouseaim'))).toBe('1');
  await expect(page.locator('body')).toHaveClass(/mouseaim/);
  await panel.locator('[data-mouseaim]').click();
  await expect(panel.locator('[data-mouseaim]')).toHaveText(copy.menu.settings.mouseAimOff);
  expect(await page.evaluate(() => localStorage.getItem('gs.mouseaim'))).toBe('0');
});

test('MOUSE-DOC title screen and How To Play mention mouse aim (desktop only on the title)', async ({ page }) => {
  await boot(page);
  const chip = page.locator('.title-chips .kit-tile.kb', { hasText: 'CLICK' });
  await expect(chip).toBeVisible();
  await page.evaluate(() => document.body.classList.add('touch'));
  await expect(chip).toBeHidden();
  const fs = require('fs');
  expect(fs.readFileSync(require('path').join(__dirname, '..', 'src/instructions.gen.json'), 'utf8')).toMatch(/Mouse aim/i);
});
