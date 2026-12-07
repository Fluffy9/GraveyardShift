const { test, expect } = require('@playwright/test');
test('OT-UI-board: many and long names stay inside their rows', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/'); await page.waitForFunction(() => window.__GS);
  await page.evaluate(() => {
    const G = window.__GS, C = G.overtime.config;
    const names = ['spooky_gravedigger_9000','a','Lantern-Keeper','xX_night_shift_Xx','mod_bot','tiny','ghostwriter42','another_long_name_here','ninth','tenth'];
    const def = C.dailyFor(C.utcDate());
    const key = `${def.id}:${def.version}:${def.date}`;
    const rows = names.map((n, i) => ({ id: 'r' + i, userName: n, result: { done: i < 6, ticks: 3000 + i, tuple: [900 - i * 50, 10, 5] }, at: 1, verification: 'local' }));
    localStorage.setItem('gs_ot:board:' + key, JSON.stringify(rows));
  });
  await page.keyboard.press('Enter');
  await page.evaluate(() => window.__GS.modeSelect.select?.('overtime'));
  await page.waitForTimeout(300);
  await page.locator('.ms-card').nth(2).click().catch(() => {});
  await page.waitForTimeout(500);
  await page.locator('[data-ot="board"]').click().catch(e => console.log('noboard', e.message.slice(0,80)));
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/tmp/board.png' });
  const bad = await page.evaluate(() => [...document.querySelectorAll('.ot-row')].map(r => { const b = r.getBoundingClientRect(); return [...r.children].some(c => { const k = c.getBoundingClientRect(); return k.top < b.top - 1 || k.bottom > b.bottom + 1 || k.right > b.right + 1; }); }).filter(Boolean).length);
  expect(bad).toBe(0);
  expect(await page.locator('.ot-row').count()).toBe(10);
  expect(await page.locator('.ot-row .res-label').allInnerTexts()).toContain('GHOSTWRITER42'.toLowerCase().toUpperCase());
});
