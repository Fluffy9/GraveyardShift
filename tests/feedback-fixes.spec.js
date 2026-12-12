// Regressions from the jam feedback: a blank title button, pause-menu tabs that clipped into each other.
const { test, expect, boot, startRun } = require('./boot');
const { menuTab } = require('./copy');

test('FB-01 the title start button label is never fully hidden', async ({ page }) => {
  await boot(page);
  await expect(page.locator('.title-start-text')).toBeVisible();
  let min = 1;
  for (let i = 0; i < 20; i++) {                                   // a full pulse is 1.6 s
    min = Math.min(min, await page.evaluate(() => +getComputedStyle(document.querySelector('.title-start-text')).opacity));
    await page.waitForTimeout(100);
  }
  expect(min).toBeGreaterThan(0.4);
});

test('FB-02 pause menu tab labels fit inside their tabs and do not overlap', async ({ page }) => {
  await boot(page);
  await startRun(page);
  await page.keyboard.press('Escape');
  await page.locator('#overlay .menu-panel').getByRole('tab', { name: menuTab('howto') }).click();
  const tabs = await page.evaluate(() => [...document.querySelectorAll('.menu-tab')].map(t => {
    const r = t.getBoundingClientRect();
    return { l: r.left, r: r.right, t: r.top, b: r.bottom, over: t.scrollWidth > t.clientWidth + 1, text: t.textContent };
  }));
  expect(tabs.length).toBe(6);
  for (const t of tabs) expect(t.over, `${t.text} overflows its tab`).toBe(false);
  for (let i = 0; i < tabs.length; i++) for (let j = i + 1; j < tabs.length; j++) {
    const a = tabs[i], b = tabs[j];
    const apart = a.r <= b.l + 0.5 || b.r <= a.l + 0.5 || a.b <= b.t + 0.5 || b.b <= a.t + 0.5;
    expect(apart, `${a.text} overlaps ${b.text}`).toBe(true);
  }
});
