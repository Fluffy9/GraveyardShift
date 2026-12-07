// DOM HUD: hearts, clock, lantern bar, realm tag, score, combo, toast/tutorial note, overlays, popups.
import * as THREE from 'three';
import { TOTAL_TIME, DASH_COOLDOWN, TIP_DISMISS_MS } from './config.js';
import { canvas, camera } from './render.js';
import { S } from './state.js';
import { copy, fmt, kbTc } from './copy.js';
import { director, roundsTotal } from './director.js';
import { ot, dashCdMul } from './ot/director.js';
import { otClock, otLabel } from './ot/text.js';
import { TUNING } from './tuning.js';
import { avatarPos } from './avatars.js';
import { loot, bagCount, ITEM_ORDER, useItem, nearestPickup, pickupName } from './loot.js';

// The line under the clock in Night Shift comes from the campaign, which registers it here (the campaign already
// imports this file, so importing it back would make a cycle).
let hudLine = () => null;
export const setHudLine = fn => { hudLine = fn; };

const $ = id => document.getElementById(id);
export const hud = { hearts: $('hearts'), clock: $('clock'), phase: $('phase'), bar: $('barfill'), lantern: $('lanternbox'),
  realm: $('realm'), score: $('score'), combo: $('combo'), overlay: $('overlay'), note: $('note'), story: $('story'), cutscene: $('cutscene'), sceneloop: $('sceneloop'), sceneload: $('sceneload'), pops: $('pops'),
  ground: $('groundtag'), pause: $('pausebtn'), cross: $('crossbtn'), bag: $('bagbtn'), items: $('itembar') };

// ---------- overlays ----------
let overlayAt = 0, overlayCls = '';
export const overlayAge = () => (performance.now() - overlayAt) / 1000;
// cls: an optional screen class (e.g. 'modesel') applied to #overlay while this content is shown.
export function setOverlay(html, { interactive = false, cls = '' } = {}) {
  overlayAt = performance.now();
  if (overlayCls) hud.overlay.classList.remove(overlayCls);
  overlayCls = html ? cls : '';
  if (overlayCls) hud.overlay.classList.add(overlayCls);
  hud.overlay.innerHTML = html || '';
  hud.overlay.classList.toggle('show', !!html);
  hud.overlay.classList.toggle('interactive', !!html && interactive);
  document.body.classList.toggle('menu', !!html);
}
export const stats = () => {
  const s = copy.stats;
  return `<div class="stats"><div><span>${s.score}</span><b>${S.score}</b></div><div><span>${s.souls}</span><b>${S.banished}</b></div><div><span>${s.bestChain}</span><b>x${S.maxCombo}</b></div><div><span>${s.highScore}</span><b>${S.best}</b></div></div>`;
};

// ---------- note: a timed toast, or a blocking tutorial tip (no timer, shows a continue prompt) ----------
let noteTimer = 0;
let tipPromptTimer = 0;
export function toast(html, secs = 4) {
  clearTimeout(tipPromptTimer);
  hud.note.innerHTML = `<span class="kit-banner note-toast">${html}</span>`;
  hud.note.classList.remove('tip'); hud.note.classList.add('show'); noteTimer = secs;
}
export function showTip(html, mood = 'neutral') {
  const h = copy.hud;
  clearTimeout(tipPromptTimer);
  // Hold the continue prompt until dismiss is allowed so players don't mash through unread tips.
  // framed card: caretaker portrait + text; the continue prompt appears once dismissing is allowed
  hud.note.innerHTML = `<div class="kit-panel note-tip"><span class="avatar note-face" data-mood="${mood}" style="background-position:${avatarPos(mood)}"></span>
    <div class="note-body"><div class="note-text">${html}</div>
    <div class="tip-prompt" hidden>${kbTc(h.continueKey, h.continueTap, h.continueSuffix)}</div></div></div>`;
  hud.note.classList.add('show', 'tip'); noteTimer = 0;
  tipPromptTimer = setTimeout(() => {
    const p = hud.note.querySelector('.tip-prompt');
    if (p) p.hidden = false;
  }, TIP_DISMISS_MS);
}
export function hideNote() {
  clearTimeout(tipPromptTimer);
  hud.note.classList.remove('show'); noteTimer = 0;
}
export function tickNote(dt) { if (noteTimer > 0 && (noteTimer -= dt) <= 0) hud.note.classList.remove('show'); }

// ---------- clock & phases ----------
export function clockText() {
  const mins = (TOTAL_TIME - S.timeLeft) / TOTAL_TIME * 180; // 9:00 PM -> 12:00 AM
  let h = 9 + Math.floor(mins / 60), m = Math.floor(mins % 60);
  const ap = h >= 12 ? 'AM' : 'PM'; if (h > 12) h -= 12;
  return `${h}:${String(m).padStart(2, '0')} ${ap}`;
}
const PHASES = copy.phases.map(p => [p.until, p.label]);

// Night Shift shows the round (or the intermission countdown); Overtime keeps the time-of-night phases.
function phaseLabel() {
  const line = hudLine();
  if (line) return line;
  if (S.mode === 'night' && director.level) {
    if (director.phase === 'intermission') return fmt(copy.rounds.next, { s: Math.max(1, Math.ceil(TUNING.night.intermission - director.waited)) });
    return fmt(copy.rounds.label, { n: director.round + 1, total: roundsTotal() });
  }
  if (S.mode === 'overtime' && ot.on) return otLabel();
  return (PHASES.find(p => S.elapsed < p[0]) || PHASES[PHASES.length - 1])[1];
}

// ---------- world-anchored popups ----------
const v3 = new THREE.Vector3();
export function worldToScreen(x, y, z) {
  v3.set(x, y, z).project(camera);
  const r = canvas.getBoundingClientRect();
  return [r.left + (v3.x * .5 + .5) * r.width, r.top + (-v3.y * .5 + .5) * r.height];
}
export function popup(pos, html, big, ms = 900) {
  const el = document.createElement('div'); el.className = 'pop' + (big ? ' big' : '') + (ms > 900 ? ' hold' : ''); el.innerHTML = html; if (ms > 900) el.style.animationDuration = `${ms}ms`;
  const [x, y] = worldToScreen(pos.x, 1.8, pos.y); el.style.left = x + 'px'; el.style.top = y + 'px';
  hud.pops.appendChild(el); setTimeout(() => el.remove(), ms);
}

// Floating name above the nearest ground pickup while you stand close to it.
let lastGround = '';
export function updateGroundTag() {
  const el = hud.ground;
  if (!el) return;
  const show = S.state === 'playing' || S.state === 'tutorial';
  const p = show ? nearestPickup() : null;
  if (!p) {
    if (lastGround) { el.classList.remove('on'); el.textContent = ''; lastGround = ''; }
    return;
  }
  const name = pickupName(p);
  if (name !== lastGround) { el.textContent = name; lastGround = name; }
  const [x, y] = worldToScreen(p.pos.x, 1.35, p.pos.y);
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  el.classList.add('on');
}

// ---------- per-frame HUD refresh (DOM is only touched when a value changes) ----------
let lastItems = '', lastHp = -1, lastSegs = -1, lastRealm = -1, lastBub = -1, lastBag = '';
const spr = name => `<span class="spr-${name}"></span>`;
export function updateHud() {
  updateGroundTag();
  if (lastHp !== S.hp || lastBub !== loot.bubble) {
    hud.hearts.innerHTML = Array.from({ length: TUNING.player.maxHp }, (_, i) => spr(i < S.hp ? 'heart' : 'heart_empty')).join('') + (loot.bubble ? '<span class="bubpip"></span>' : '');
    lastBub = loot.bubble;
    if (lastHp > S.hp) hud.hearts.classList.remove('shake'), void hud.hearts.offsetWidth, hud.hearts.classList.add('shake');
    lastHp = S.hp;
  }
  const bag = S.mode === 'overtime' ? `${copy.bag.button} ${bagCount()}` : `${copy.bag.button} ${bagCount()}/${TUNING.items.cap}`;
  if (bag !== lastBag) { lastBag = bag; hud.bag.textContent = bag; hud.bag.classList.toggle('on', !!bag); }
  const held = ITEM_ORDER.map((id, i) => loot.inv[id] > 0 ? `<button type="button" class="it" data-use="${id}"><i>${i + 1}</i>${copy.items[id].name} <b>x${loot.inv[id]}</b></button>` : '').join('');
  if (held !== lastItems) { lastItems = held; hud.items.innerHTML = held; }
  hud.clock.textContent = S.mode === 'overtime' && ot.on ? otClock() : clockText();
  hud.phase.textContent = phaseLabel();
  const ready = S.dashCd <= 0 && S.dashRemaining <= 0;
  const charge = Math.min(1, 1 - S.dashCd / (DASH_COOLDOWN * dashCdMul()));
  const segs = Math.round(6 * charge);   // whole pixel segments, not a smooth fill
  if (segs !== lastSegs) { lastSegs = segs; hud.bar.innerHTML = Array.from({ length: 6 }, (_, i) => spr(i < segs ? 'seg_on' : 'seg_off')).join(''); }
  hud.lantern.classList.toggle('ready', ready);
  hud.cross.classList.toggle('ready', ready);
  hud.cross.style.setProperty('--cd', charge * 360 + 'deg');
  hud.cross.classList.toggle('spirit', S.realm === 1);
  if (lastRealm !== S.realm) { lastRealm = S.realm; hud.realm.innerHTML = spr(S.realm ? 'tag_spirit' : 'tag_living'); }
  hud.score.textContent = String(S.score).padStart(6, '0');
  hud.combo.textContent = fmt(copy.hud.chain, { n: S.combo });
  hud.combo.classList.toggle('show', S.combo > 1);
}

// tapping an item in the strip uses it (only while playing)
hud.items?.addEventListener('click', e => { const b = e.target.closest('[data-use]'); if (b && S.state === 'playing') useItem(b.dataset.use); });
