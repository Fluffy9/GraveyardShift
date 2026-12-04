// Overtime playtest: N simulated players (same bell-curve population as run.mjs) each play ONE attempt at a challenge.
//   node tools/sim/ot.mjs --challenge chain_reaction --players 100 [--seed 1] [--workers 2] [--practice] [--out file.json]
//   node tools/sim/ot.mjs --challenge all --players 60          one run per player per challenge, writes tools/sim/out/ot_<id>.json
// The report is a completion funnel by skill band, laid out like the campaign baseline (tools/sim/out/baseline300.json) it is tuned against.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { serve, openGame, launch } from './serve_and_open.mjs';
import { population } from './population.mjs';
const dir = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] ?? true); };
const N = +arg('players', 60), SEED = +arg('seed', 1), WORKERS = +arg('workers', 2), CH = arg('challenge', 'all'), PRACTICE = process.argv.includes('--practice');
const BANDS = [[0, 0.3], [0.3, 0.45], [0.45, 0.6], [0.6, 0.75], [0.75, 1.01]];
const pct = (a, b) => (b ? `${Math.round(100 * a / b)}%`.padStart(4) : '   -');
export function report(id, rs) {
  const L = [`${id}: ${rs.length} players, completed ${rs.filter(r => r.won).length} (${pct(rs.filter(r => r.won).length, rs.length)})`];
  L.push('  by skill band: ' + BANDS.map(([lo, hi]) => { const g = rs.filter(r => r.skill >= lo && r.skill < hi); return `${lo.toFixed(2)}-${Math.min(hi, 1).toFixed(2)} n=${g.length} done ${pct(g.filter(r => r.won).length, g.length)}`; }).join(' | '));
  const fail = rs.filter(r => !r.won && r.ot), byRound = [0, 1, 2].map(i => fail.filter(r => r.ot.rounds.length === i + 1).length);
  const reasons = {}; fail.forEach(r => { reasons[r.ot.reason] = (reasons[r.ot.reason] || 0) + 1; });
  L.push(`  failures by round R1/R2/R3: ${byRound.join('/')}  reasons: ${JSON.stringify(reasons)}`);
  const done = rs.filter(r => r.won && r.ot);
  if (done.length) { const med = i => done.map(r => r.ot.tuple[i]).sort((a, b) => a - b)[Math.floor(done.length / 2)]; L.push(`  median tuple of completed runs: [${(done[0].ot.tuple.map((_, i) => med(i))).join(', ')}]`); }
  return L.join('\n');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ids = CH === 'all' ? null : [CH];
  const { srv, url } = await serve(); const browser = await launch();
  const botSrc = fs.readFileSync(path.join(dir, 'bot.js'), 'utf8');
  const list = ids || (await (async () => { const pg = await openGame(browser, url); const r = await pg.evaluate(() => window.__GS.overtime.config.CHALLENGE_IDS); await pg.close(); return r; })());
  for (const id of list) {
    const players = population(N, SEED), results = [], queue = [...players]; const t0 = Date.now();
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      const page = await openGame(browser, url); await page.addScriptTag({ content: botSrc });
      for (let p; (p = queue.shift());) { const rec = await page.evaluate(([pp, o]) => window.__BOT.play(pp, o), [p, { ot: { id, practice: PRACTICE } }]); results.push(rec); }
      await page.close();
    }));
    results.sort((a, b) => a.id - b.id);
    const out = arg('out', path.join(dir, 'out', `ot_${id}.json`)); fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify({ id, n: N, seed: SEED, results }, null, 1));
    console.log(report(id, results) + `  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  await browser.close(); srv.close();
}
