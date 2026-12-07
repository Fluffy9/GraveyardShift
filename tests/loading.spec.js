// LOAD: the loading screen shows progress, and a failed download says so (with a way to retry) instead of hanging.
const { test, expect } = require('@playwright/test');
const copy = require('../src/ui.json');

test('LOAD-01 a slow model download shows a bar with a percentage, then the game starts', async ({ page }) => {
  await page.route('**/assets.bin*', async r => { await new Promise(x => setTimeout(x, 1200)); await r.continue(); });
  await page.goto('/index.html');
  const bar = page.locator('#loading .load-bar');
  await expect(bar).toBeVisible();
  await expect(page.locator('#loading .load-label')).toContainText(`${copy.loading} `);
  expect(Number(await bar.getAttribute('aria-valuenow'))).toBeLessThan(100);
  await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 60000 });
});

test('LOAD-02 a failed model download shows the retry message and keeps the reason', async ({ page }) => {
  await page.route('**/assets.bin*', r => r.fulfill({ status: 404, body: 'no' }));
  await page.goto('/index.html');
  await expect(page.locator('#loading .load-label')).toHaveText(copy.loadFail);
  expect(await page.evaluate(() => window.__bootError)).toContain('404');
  expect(await page.evaluate(() => document.body.classList.contains('ready'))).toBe(false);
});
