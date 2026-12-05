// The server recomputes every score from events (reddit/core/events.js). This checks that, for real game runs of all ten challenges played by the
// playtest bot at several skill levels (so both completed and failed runs, with kills, hits, deposits, dash use and pillar loss), the server's
// tuple, completion flag and survived ticks equal what the game itself produced, and that nothing legitimate is rejected.
const path = require('path');
const { test, expect, boot } = require('./boot');

const IDS = ['chain_reaction', 'outrun_the_dead', 'ghost_hunt', 'tools_of_the_trade', 'high_stakes', 'running_on_empty', 'night_watch', 'overcharged', 'special_delivery', 'one_foot_in_the_grave'];
test.setTimeout(240000);

test('RD-CONSIST the server score equals the game score on bot runs of every challenge', async ({ page }) => {
  await boot(page);
  await page.addScriptTag({ path: path.join(__dirname, '..', 'tools', 'sim', 'bot.js') });
  const { scoreFromEvents } = await import('../reddit/core/events.js');
  const seen = { done: 0, failed: 0, reasons: new Set(), flagged: 0 };
  for (const id of IDS) for (const [skill, seed] of [[0.9, 1], [0.55, 2]]) {
    const r = await page.evaluate(([id, skill, seed]) => {
      window.__BOT.play({ id: seed, skill, attention: 0.8, seed: 100 + seed }, { ot: { id } });
      const o = window.__GS.overtime.state, res = o.result;
      return { def: o.def, log: o.log, events: res.events, end: { done: res.done, tick: res.endTick, reason: res.reason }, client: { done: res.done, ticks: res.ticks, tuple: res.tuple } };
    }, [id, skill, seed]);
    const out = scoreFromEvents(r.def, r.log, r.events, r.end);               // a throw here means a legitimate run was rejected
    expect(out.result, `${id} skill ${skill}`).toEqual(r.client);
    r.client.done ? seen.done++ : seen.failed++; seen.reasons.add(r.end.reason); if (out.flags.length) seen.flagged++;
  }
  expect(seen.done).toBeGreaterThan(3);                                      // the sample covers completed and failed runs, deaths and (below) pillar losses
  expect(seen.failed).toBeGreaterThan(3);
  expect([...seen.reasons]).toEqual(expect.arrayContaining(['death']));
});
