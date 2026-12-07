// Overtime screens: the daily brief, the leaderboard and the results, built from the shared pixel UI kit (.kit-*, .res-*).
//   mode select -> BRIEF (S.state 'brief') -> PLAY / PRACTICE -> run -> RESULTS -> RETRY (new run) or BRIEF
import { S } from '../state.js';
import { setOverlay, toast } from '../hud.js';
import { copy, fmt } from '../copy.js';
import { Sfx } from '../sfx.js';
import { showPanel } from '../results.js';
import { showSet } from '../sets.js';
import { startGame } from '../game.js';
import { openModeSelect } from '../modeselect.js';
import { setPauseNote } from '../menu.js';
import { ot, hooks, leaveOvertime } from './director.js';
import { CHALLENGE_IDS, ROUNDS, buildDefinition, dailyFor, dailySeed, utcDate } from './config.js';
import { boardKey } from './service.js';
import { activeService as service } from './platform.js';
import { primaryText, tupleFor, rankRows } from './score.js';

const C = () => copy.ot;
const names = id => C().challenges[id];
let idx = 0, date = utcDate(), todayId = null, mode = 'brief', pending = null;
const stageName = def => copy.levels[def.stageId];
// The pause menu repeats the brief (name, objective, rule) so a returning player is not left guessing mid-shift.
setPauseNote(() => {
  if (!ot.on || !ot.def) return '';
  const t = names(ot.def.id); if (!t) return '';
  return `<div class="menu-brief"><h3 class="menu-brief-name">${t.name}</h3><p class="menu-lead">${t.objective}</p><p class="menu-lead menu-rule">${t.rule}</p></div>`;
});
const root = () => document.getElementById('overlay');
const metricText = (policy, key, v) => (key === 'wardMilli' ? String(Math.round(v / 1000)) : key === 'weighted' ? (v / 4).toFixed(2).replace(/\.?0+$/, '') : String(v));

// ---------------------------------------------------------------- brief
function defFor(i, practice) { return buildDefinition(CHALLENGE_IDS[i], { seed: dailySeed(date), date, practice }); }
export function openBrief(i = null) {
  leaveOvertime();
  date = utcDate();
  todayId = dailyFor(date).id;
  idx = i ?? CHALLENGE_IDS.indexOf(todayId);
  mode = 'brief';
  S.state = 'brief';
  Sfx.theme(true); Sfx.warmScore('overtime');
  renderBrief();
}
function renderBrief() {
  const id = CHALLENGE_IDS[idx], t = names(id), isToday = id === todayId, def = defFor(idx, false), best = readBest(def);
  showSet(def.stageId);
  setOverlay(`
    <div class="kit-panel res-panel ot-brief${isToday ? ' hl' : ''}" role="dialog" aria-label="${t.name}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title">${t.name}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab ${isToday ? 'on' : ''} res-mode">${isToday ? C().today : C().archiveTag}</span><span class="kit-tab res-mode">${stageName(def)}</span><span class="kit-tab res-mode">${fmt(C().rounds, { s: Math.round(def.roundTicks / 60) })}</span></div>
      <p class="res-flavor ot-obj">${t.objective}</p>
      <p class="res-flavor ot-rule">${t.rule}</p>
      <div class="res-stats"><div class="kit-tile res-stat ot-best"><span class="ui-icon_trophy"></span><span class="res-label">${C().best}</span><b class="res-value${best.length >= 6 ? ' long' : ''}">${best}</b></div>
        <div class="kit-tile res-stat"><span class="ui-icon_hourglass"></span><span class="res-label">${CHALLENGE_IDS.indexOf(id) + 1}/${CHALLENGE_IDS.length}</span><b class="res-value">${isToday ? '' : '-'}</b></div></div>
      ${isToday ? '' : `<p class="tiny ot-note">${C().notToday}</p>`}
      <div class="res-actions">
        ${isToday ? `<button type="button" class="kit-btn" data-ot="play"><span class="kb"><span class="spr-key_enter"></span></span>${C().play}</button>` : ''}
        <button type="button" class="kit-btn${isToday ? ' ghost' : ''}" data-ot="${isToday ? 'practice' : 'play'}">${C().practice}</button>
        <button type="button" class="kit-btn ghost" data-ot="board">${C().board.title}</button>
        <button type="button" class="kit-btn ghost" data-ot="prev" aria-label="Previous"><span class="ui-arrow_l"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="next" aria-label="Next"><span class="ui-arrow_r"></span></button>
        <button type="button" class="kit-btn ghost" data-ot="back"><span class="kb"><span class="spr-key_esc"></span></span>${C().back}</button>
      </div>
    </div>`, { interactive: true, cls: 'results' });
  root().querySelectorAll('[data-ot]').forEach(b => b.addEventListener('click', () => act(b.dataset.ot)));
  fit();
}
export function todayBest() { try { return readBest(dailyFor(utcDate())); } catch (e) { return '-'; } }
function readBest(def) {
  try { const b = JSON.parse(localStorage.getItem(`gs_ot:best:${boardKey(def)}`) || 'null'); return b ? primaryText(def.scorePolicy, b.result) : C().noBest; } catch (e) { return '-'; }
}
function fit() { const p = root()?.querySelector('.res-panel'); if (!p) return; p.classList.remove('compact'); if (p.getBoundingClientRect().height > window.innerHeight - 8) p.classList.add('compact'); }
window.addEventListener('resize', fit);

function act(a) {
  if (a === 'play') return idx !== CHALLENGE_IDS.indexOf(todayId) ? start(defFor(idx, true), false) : playRanked(defFor(idx, false));
  if (a === 'practice') return start(defFor(idx, true), false);
  if (a === 'board') return openBoard();
  if (a === 'prev' || a === 'next') { idx = (idx + (a === 'next' ? 1 : CHALLENGE_IDS.length - 1)) % CHALLENGE_IDS.length; Sfx.blip(a === 'next'); return renderBrief(); }
  if (a === 'back') return openModeSelect();
}
export function briefKey(code) {
  if (mode === 'board') { if (code === 'Escape' || code === 'Enter' || code === 'Space' || code === 'KeyB') renderBrief(), (mode = 'brief'); return; }
  if (code === 'Enter' || code === 'Space') return act('play');
  if (code === 'KeyP') return act('practice');
  if (code === 'KeyB' || code === 'KeyL') return act('board');
  if (code === 'ArrowLeft' || code === 'KeyA') return act('prev');
  if (code === 'ArrowRight' || code === 'KeyD') return act('next');
  if (code === 'Escape' || code === 'Backspace') return act('back');
}

// ---------------------------------------------------------------- starting a run
function start(def, ranked) { ot.ranked = ranked; ot.runId = null; ot.pendingRun = null; startGame({ mode: 'overtime', def }); }
// A ranked start asks the service for a run first and only begins when it answers; a failure leaves the player on the brief with a message.
export async function playRanked(def) {
  try {
    const run = await service.startRun(def, `${def.hash}:${Date.now()}:${Math.random().toString(36).slice(2)}`);
    ot.ranked = true; ot.runId = run.runId; startGame({ mode: 'overtime', def: run.definition });
  } catch (e) { toast(`${e.message}`, 3); }
}
// R / pause menu / RETRY: another run of the same definition (a ranked one gets a fresh run id)
hooks.restart = () => (ot.ranked && ot.def ? playRanked(ot.def) : start(ot.def, false));
hooks.toast = (kind, n) => {
  if (kind === 'round') toast(n === 0 ? C().round.first : C().round.more[n - 1], 2.2);
  else if (kind === 'break') toast(fmt('{t}', { t: C().round.more[n - 1] || '' }), 2.5);
};

// ---------------------------------------------------------------- board
export async function openBoard() {
  mode = 'board';
  const def = defFor(idx, false), B = C().board, page = await service.getLeaderboard(def, 0, 25);
  const rows = page.rows.map(r => `<div class="kit-tile ot-row${r.avatar ? ' has-av' : ''}"><b>${r.rank}</b>${r.avatar ? `<img class="ot-av" src="${String(r.avatar).replace(/"/g, '')}" alt="" referrerpolicy="no-referrer">` : ''}<span class="res-label">${r.userName || B.you}</span><span class="res-value">${primaryText(def.scorePolicy, r.result)}</span><span class="tiny">${r.result.done ? B.completed : B.failed}</span></div>`).join('');
  setOverlay(`
    <div class="kit-panel res-panel compact ot-board" role="dialog" aria-label="${B.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${B.title}</h2><span class="kit-divider"></span></div>
      <p class="tiny ot-note">${names(def.id).name}</p>${page.community && page.community.runs > 0 ? `<p class="tiny ot-note">${fmt(B.town, { runs: page.community.runs, kills: page.community.kills })}</p>` : ''}
      <div class="ot-rows">${rows || `<p class="res-flavor">${B.empty}</p>`}</div>
      <div class="res-actions"><button type="button" class="kit-btn" data-ot="close"><span class="kb"><span class="spr-key_esc"></span></span>${C().back}</button></div>
    </div>`, { interactive: true, cls: 'results' });
  root().querySelectorAll('.ot-av').forEach(i => i.addEventListener('error', () => { i.parentElement?.classList.remove('has-av'); i.remove(); }));   // no inline handlers: Devvit's CSP forbids them
  root().querySelector('[data-ot="close"]').addEventListener('click', () => { mode = 'brief'; renderBrief(); });
}

// ---------------------------------------------------------------- results
const tile = (icon, label, value) => `<div class="kit-tile res-stat"><span class="${icon}"></span><span class="res-label">${label}</span><b class="res-value${String(value).length >= 6 ? ' long' : ''}">${value}</b></div>`;
hooks.results = r => {
  const R = C().results, M = C().metric, def = ot.def, pol = def.scorePolicy;
  const keys = Object.keys(M), fields = ['score', 'bestChain', 'kills', 'hp', 'unusedDashes', 'wardMilli', 'weighted', 'banked'];
  const labels = tupleKeys(pol);
  const tiles = labels.slice(0, 3).map((k, i) => tile(['ui-icon_chart', 'ui-icon_lightning', 'spr-icon_ghost'][i], M[k], metricText(pol, k, r.tuple[i]))).join('');
  const rounds = r.rounds.map(x => `<span class="tiny">${fmt(copy.ot.hud.round, { n: x.round, total: ROUNDS })}  ${metricText(pol, labels[0], tupleFor(pol, x)[0])}  ${M.hp} ${x.hp}${x.partial ? '  X' : ''}</span>`).join('');
  const ranked = ot.ranked && !def.practice;
  showPanel(`
    <div class="kit-panel res-panel ot-results${r.done ? ' hl' : ''}" role="dialog" aria-label="${r.done ? R.complete : R.failed}">
      <div class="kit-head"><span class="kit-divider"></span><h2 class="res-title${r.done ? '' : ' bad'}">${r.done ? R.complete : R.failed}</h2><span class="kit-divider"></span></div>
      <div class="res-chips"><span class="kit-tab res-mode">${names(def.id).name}</span><span class="kit-tab res-mode ot-status">${ranked ? R.saving : R.practiceNote}</span></div>
      ${r.done ? '' : `<p class="res-flavor">${r.reason === 'wards' ? R.wards : R.death}</p>`}
      <div class="res-stats">${tiles}<div class="kit-tile res-stat ot-rank"><span class="ui-icon_trophy"></span><span class="res-label">${R.best}</span><b class="res-value">-</b></div></div>
      <div class="ot-rounds">${rounds}</div>
      <div class="res-actions">
        <button type="button" class="kit-btn" data-res="again"><span class="kb"><span class="spr-key_enter"></span></span>${C().retry}</button>
        <button type="button" class="kit-btn" data-res="modes"><span class="kb"><span class="spr-key_esc"></span></span>${C().brief}</button>
      </div>
    </div>`, { again: () => hooks.restart(), modes: () => openBrief(CHALLENGE_IDS.indexOf(def.id)) });
  if (ranked && ot.runId) {
    service.submitRun(ot.runId, ot.log, r).then(out => {
      const p = root()?.querySelector('.ot-status'), q = root()?.querySelector('.ot-rank .res-value');
      if (p) p.textContent = out.status === 'quarantined' ? R.held : R.recorded;
      if (q) q.textContent = out.rank ? `#${out.rank}` : '-';
      if (service.share && out.status !== 'quarantined' && root()?.querySelector('.res-actions') && !root().querySelector('[data-share]')) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'kit-btn ghost'; b.dataset.share = '1'; b.textContent = R.share;
        b.addEventListener('click', async () => {
          if (b.disabled) return; b.disabled = true; b.textContent = R.sharing;
          try { const o = await service.share(ot.runId); b.textContent = R.shared; if (!o || (!o.posted && !o.already)) { b.disabled = false; b.textContent = R.shareFailed; } }
          catch (e) { b.disabled = false; b.textContent = R.shareFailed; }
        });
        root().querySelector('.res-actions').prepend(b);
      }
      if (out.newBest && root()?.querySelector('.res-panel')) root().querySelector('.ot-rank .res-label').textContent = R.newBest.slice(0, 12);
      ot.submit = out;
    }).catch(e => { const p = root()?.querySelector('.ot-status'); if (p) p.textContent = e.code === 'RUN_EXPIRED' ? R.tooLate : R.saveFailed; });
  }
};
const tupleKeys = pol => ({ chain: ['score', 'bestChain', 'kills'], outrun: ['score', 'kills', 'hp'], foot: ['score', 'kills', 'hp'], hunt: ['kills', 'score', 'hp'], budget: ['kills', 'unusedDashes', 'score'], wards: ['wardMilli', 'score'], stakes: ['weighted', 'banked', 'hp'], delivery: ['banked', 'hp', 'score'] })[pol];
