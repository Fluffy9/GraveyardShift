const { test, expect, boot } = require('./boot');
test('share button', async ({ page }) => {
  await boot(page);
  await page.evaluate(async () => {
    const G = window.__GS, sv = G.overtime.service, C = G.overtime.config;
    sv.share = async () => ({ posted: true });
    const def = C.buildDefinition(C.CHALLENGE_IDS[0], { seed: 4242, practice: false });
    const run = await sv.startRun(def, 'k-share-1');
    G.overtime.state.ranked = true; G.overtime.state.runId = run.runId;
    G.startGame({ mode: 'overtime', def: run.definition }); G.skipTips();
    for (let i = 0; i < 600; i++) { G.S.hp = 99; G.S.invuln = 1; G.stepSim(1 / 60, 1); }
    G.S.hp = 0; G.S.invuln = 0; G.addEnemy(G.S.pos.x, G.S.pos.y, 0); G.stepSim(1 / 60, 3);
  });
  await page.waitForSelector('[data-share]', { timeout: 8000 });
  await page.screenshot({ path: '/tmp/share.png' });
  await page.click('[data-share]');
  await expect(page.locator('[data-share]')).toHaveText(/SHARED/i);
});
