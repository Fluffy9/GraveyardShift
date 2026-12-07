// Expert-bot GIFs of Overtime challenges: node tools/record_ot_gifs.mjs [id ...]  -> build/promo-full/ot_<id>.gif (tools/build_ot_gifs.mjs composes the titled 480x270 versions in promo/overtime)
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process'; import { fileURLToPath } from 'url';
import { serve, launch } from './sim/serve_and_open.mjs';
const dir = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(dir, '..');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['chain_reaction', 'outrun_the_dead', 'ghost_hunt', 'tools_of_the_trade', 'high_stakes', 'running_on_empty', 'night_watch', 'overcharged', 'special_delivery', 'one_foot_in_the_grave'];
const REDDIT = process.env.OT_REDDIT === '1';   // show the Reddit-only flourishes (meme callouts, upvote arrows): the game believes it is on Reddit, backed by the local board
const FPS = 12, STEP = 5, SECS = 16, START_ROUND = 2, LEAD = 5 * 60;   // 5 ticks per frame at 60 Hz = 12 fps, real time
const botSrc = fs.readFileSync(path.join(dir, 'sim', 'bot.js'), 'utf8');
const { srv, url } = await serve(), browser = await launch();
fs.mkdirSync(path.join(ROOT, 'build', 'promo-full'), { recursive: true });
for (const id of ids) {
  let made = false;
  for (const seed of [11, 23, 37, 52, 71]) {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
    await page.goto(url); await page.waitForFunction(() => window.__GS, null, { timeout: 90000 });
    await page.evaluate(() => { try { localStorage.setItem('gs_settings', JSON.stringify({ sfx: 0, music: 0, muted: true })); } catch (e) {} });
    await page.addScriptTag({ content: botSrc });
    if (REDDIT) await page.evaluate(() => { const G = window.__GS.overtime; G.useService(Object.assign(Object.create(G.service), { kind: 'reddit', getDaily: async () => ({ postStats: { score: 120, comments: 40 } }), getLeaderboard: async () => ({ rows: [] }) })); });
    await page.evaluate(([i, s]) => window.__BOT.openClip({ skill: 0.99, attention: 1, id: s, seed: s }, { ot: { id: i, practice: true } }), [id, seed]);
    await page.evaluate(() => { const G = window.__GS; G.__sm = G.stepManual; G.stepManual = (dt) => G.stepSim(dt, 1); });   // fast-forward the lead-up without rendering
    const frames = path.join(ROOT, 'build', `ot-${id}`); fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames, { recursive: true });
    let n = 0, capturing = false, capLeft = SECS * FPS, st;
    for (let guard = 0; guard < 60000; guard++) {
      st = await page.evaluate(([k, cap]) => { const r = window.__BOT.tickClip(k); const o = window.__GS.overtime.state; return { ...r, round: o.round, phase: o.phase, hp: window.__GS.S.hp }; }, [capturing ? STEP : 120, capturing]);
      if (st.done && !capturing) break;
      if (!capturing && st.round >= START_ROUND && st.phase === 'round') { await page.evaluate(() => { const G = window.__GS; for (let i = 0; i < 90; i++) window.__BOT.tickClip(1); G.stepManual = G.__sm; }); capturing = true; }
      if (capturing) { await page.locator('#game').screenshot({ path: path.join(frames, `f${String(n++).padStart(4, '0')}.png`) }); if (--capLeft <= 0 || st.done) break; }
    }
    const res = await page.evaluate(() => { const r = window.__GS.overtime.state.result; return r ? { done: r.done, reason: r.reason } : null; });
    await page.close();
    console.log(id, 'seed', seed, 'frames', n, 'state', st.state, st.round, JSON.stringify(res));
    if (n < 50) continue;                 // died or finished before the highlight window: try another seed
    const out = path.join(ROOT, 'build', 'promo-full', `ot_${id}.gif`), pal = path.join(frames, 'p.png'), vf = 'scale=640:360:flags=neighbor';
    spawnSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', path.join(frames, 'f%04d.png'), '-vf', `${vf},palettegen=max_colors=96:stats_mode=diff`, pal]);
    spawnSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', path.join(frames, 'f%04d.png'), '-i', pal, '-filter_complex', `[0:v]${vf}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4`, '-loop', '0', out]);
    console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB'); made = true; break;
  }
  if (!made) console.log('no good take for', id);
}
await browser.close(); srv.close();
