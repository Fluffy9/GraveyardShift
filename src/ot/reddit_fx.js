// Reddit-flavoured flourishes (cosmetic, render-side, never touch the sim or its random streams; nothing here has any gameplay consequence):
//   - an orange upvote arrow (rarely a gold star) on some banishes; the rate scales with the post's real score and comment count
//   - meme callouts on chain milestones ("THIS IS THE WAY", "GOLD, KIND STRANGER!")
//   - "PASSED u/name" when your running score overtakes a real player on today's board (score-first challenges only)
// Everything is fetched once, best effort. Anything missing or failing just leaves the plain game.
import { popup } from '../hud.js';
import { isReddit, activeService as service } from './platform.js';
import { SCORE_POLICIES } from './config.js';
import { copy, fmt } from '../copy.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = (a, rnd) => a[Math.floor(rnd() * a.length) % a.length];
// All callout text lives in ui.json ("ot.reddit"), so it can be edited without touching code.
const R = () => copy.ot.reddit;
export const MEMES = R().memes, GOLD_MEMES = R().goldMemes, MILESTONES = R().milestones;       // combo counts that earn a callout
export const meme = (combo, rnd = Math.random) => (R().milestones.includes(combo) ? pick(combo >= R().goldFrom ? R().goldMemes : R().memes, rnd) : null);
// rivals: [{ name, score }] sorted high to low. Returns the lowest newly passed rival (at most one per call) and records it in `seen`.
export function passed(rivals, score, seen) {
  for (let i = rivals.length - 1; i >= 0; i--) { const r = rivals[i]; if (r.score > 0 && score > r.score && !seen.has(r.name)) { seen.add(r.name); return { name: r.name, top: i === 0 }; } }
  return null;
}
export const chance = s => clamp(0.07 + 0.025 * Math.sqrt(Math.max(0, s.score)) + 0.02 * Math.sqrt(Math.max(0, s.comments)), 0.07, 0.4);

let stats = { score: 0, comments: 0 }, rivals = [], seen = new Set(), loaded = false, lastAt = -1e9;
export function setStats(s) { if (s && Number.isFinite(s.score)) stats = { score: s.score, comments: s.comments | 0 }; }
export function setRivals(rows, policy) {
  rivals = SCORE_POLICIES[policy] && SCORE_POLICIES[policy][0] === 'score'
    ? (rows || []).filter(r => r && r.userName && r.result && Number.isFinite(r.result.tuple?.[0])).map(r => ({ name: String(r.userName).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 12), score: r.result.tuple[0] })).filter(r => r.name).sort((a, b) => b.score - a.score)
    : [];
}
export function load() {
  if (loaded || !isReddit()) return; loaded = true;
  Promise.resolve().then(async () => {
    const d = await service.getDaily(); setStats(d && d.postStats);
    if (d && d.definition) { const page = await service.getLeaderboard(d.definition, null, 25); setRivals(page && page.rows, d.definition.scorePolicy); }
  }).catch(() => {});
}
const pop = (pos, html, rnd) => popup({ x: pos.x + (rnd() - 0.5) * 0.8, y: pos.y }, html, false);

// Called once per banish. `now` and `rnd` are injectable for tests. Returns what it showed (for tests), never throws.
export function redditPop(pos, ctx = {}, rnd = Math.random, now = Date.now()) {
  try {
    if (!isReddit()) return null;
    load();
    if (ctx.banished <= 1) { seen = new Set(); }                                     // a new run
    const text = now - lastAt > 1400 && (ctx.combo != null || ctx.score != null)
      ? (() => { const p = ctx.score != null ? passed(rivals, ctx.score, seen) : null; return p ? { kind: 'pass', text: fmt(R().passed, { name: p.name }).toUpperCase(), gold: p.top } : (m => m && { kind: 'meme', text: m, gold: ctx.combo >= R().goldFrom })(meme(ctx.combo, rnd)); })()
      : null;
    if (text) { lastAt = now; pop({ x: pos.x, y: pos.y - 0.6 }, `<span class="rdm${text.gold ? ' gold' : ''}">${text.text}</span>`, () => 0.5); return text.kind; }
    if (rnd() >= chance(stats)) return null;
    const gold = rnd() < 0.08;
    pop(pos, `<span class="rdt ${gold ? 'gold' : 'up'}"></span>`, rnd);
    return gold ? 'gold' : 'arrow';
  } catch (e) { return null; }
}
