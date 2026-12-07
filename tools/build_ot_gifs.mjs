// Build the titled Overtime promo GIFs end to end.
//   node tools/build_ot_gifs.mjs [--build] [--only] [--reddit] [id ...]
// 1. (--build) rebuild dist/ so the clips show the current game
// 2. title cards            -> build/cards/<id>.png          (tools/ot_title_cards.mjs)
// 3. expert-bot recordings  -> build/ot-<id>/f%04d.png       (tools/record_ot_gifs.mjs)
// 4. compose card + frames  -> promo/overtime/ot_<id>.gif    (480x270, 10 fps, one palette per clip)
// --reddit records with the Reddit flourishes on (meme callouts, upvote arrows) and writes promo/overtime-reddit instead.
// With no ids it builds all ten challenges. --only skips steps 2 and 3 and just recomposes from existing frames and cards.
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(dir, '..');
const ALL = ['chain_reaction', 'outrun_the_dead', 'ghost_hunt', 'tools_of_the_trade', 'high_stakes', 'running_on_empty', 'night_watch', 'overcharged', 'special_delivery', 'one_foot_in_the_grave'];
const args = process.argv.slice(2), flags = new Set(args.filter(a => a.startsWith('--'))), given = args.filter(a => !a.startsWith('--'));
const ids = given.length ? given : ALL;
for (const id of ids) if (!ALL.includes(id)) { console.error('unknown challenge', id); process.exit(2); }
const REDDIT = flags.has('--reddit'), OUT = path.join(ROOT, 'promo', REDDIT ? 'overtime-reddit' : 'overtime'), CARDS = path.join(ROOT, 'build', 'cards');
const FPS_IN = 12, FPS_OUT = 10, CARD_SECS = 1.5, W = 480, H = 270, MAX_MB = 4.5;   // MAX_MB: the app README embeds these, so keep them light

const run = (cmd, a, opts = {}) => { const r = spawnSync(cmd, a, { cwd: ROOT, stdio: 'inherit', ...opts }); if (r.status !== 0) { console.error(`${cmd} ${a.join(' ')} failed`); process.exit(r.status || 1); } };
const quiet = (cmd, a) => { const r = spawnSync(cmd, a, { cwd: ROOT, stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' }); if (r.status !== 0) { console.error(r.stderr); process.exit(1); } };

if (!flags.has('--only')) {
  if (flags.has('--build')) run('./build.sh', [], { env: { ...process.env, SKIP_CLIPS: '1' } });
  run('node', ['tools/ot_title_cards.mjs']);
  run('node', ['tools/record_ot_gifs.mjs', ...ids], { env: { ...process.env, OT_REDDIT: REDDIT ? '1' : '0' } });
}

fs.mkdirSync(OUT, { recursive: true });
const failed = [];
for (const id of ids) {
  const frames = path.join(ROOT, 'build', `ot-${id}`), card = path.join(CARDS, `${id}.png`);
  const n = fs.existsSync(frames) ? fs.readdirSync(frames).filter(f => /^f\d+\.png$/.test(f)).length : 0;
  if (n < 50 || !fs.existsSync(card)) { console.warn(`skip ${id}: ${n} frames, card ${fs.existsSync(card) ? 'ok' : 'missing'}`); failed.push(id); continue; }
  // card as a held still, then the gameplay frames; both scaled to the same size so the palette covers the whole clip
  const inputs = ['-loop', '1', '-t', String(CARD_SECS), '-framerate', String(FPS_IN), '-i', card, '-framerate', String(FPS_IN), '-i', path.join(frames, 'f%04d.png')];
  const pal = path.join(frames, 'titled-palette.png'), out = path.join(OUT, `ot_${id}.gif`);
  const scaled = [0, 1].map(i => `[${i}:v]scale=960:540:flags=neighbor,setsar=1,fps=${FPS_IN}[s${i}]`).join(';');
  const catAt = fps => `${scaled};[s0][s1]concat=n=2:v=1:a=0,fps=${fps},scale=${W}:${H}:flags=neighbor`;
  // encode profiles from best looking to smallest; a noisy crowd scene needs fewer colours, no dither and finally a lower frame rate to fit the budget
  const PROFILES = [{ colors: 96, dither: 'bayer:bayer_scale=4' }, { colors: 64, dither: 'bayer:bayer_scale=5' }, { colors: 48, dither: 'none' }, { colors: 32, dither: 'none' }, { colors: 32, dither: 'none', fps: 8 }];
  let mb = Infinity;
  for (const p of PROFILES) {
    const cat = catAt(p.fps || FPS_OUT);
    quiet('ffmpeg', ['-y', ...inputs, '-filter_complex', `${cat},palettegen=max_colors=${p.colors}:stats_mode=diff`, pal]);
    quiet('ffmpeg', ['-y', ...inputs, '-i', pal, '-filter_complex', `${cat}[x];[x][2:v]paletteuse=dither=${p.dither}`, '-loop', '0', out]);
    mb = fs.statSync(out).size / 1e6;
    if (mb <= MAX_MB) break;
  }
  if (spawnSync('gifsicle', ['-O3', out, '-o', out], { cwd: ROOT, stdio: 'ignore' }).status === 0) mb = fs.statSync(out).size / 1e6;   // lossless, about 4 percent
  if (mb > MAX_MB) console.warn(`${id} is still ${mb.toFixed(1)} MB after compression`);
  console.log(`wrote ${path.relative(ROOT, out)}  ${mb.toFixed(1)} MB`);
}
if (failed.length) { console.error('no gif for:', failed.join(', ')); process.exitCode = 1; }
