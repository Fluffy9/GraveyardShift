// Tabbed pause menu: pause actions, how-to-play, controls, audio settings, and credits.
import { isTouchUI } from './config.js';
import { copy, fmt } from './copy.js';
import { setOverlay } from './hud.js';
import { Sfx } from './sfx.js';
import { loot, ITEM_ORDER, useItem, bagCount, itemRange } from './loot.js';
import { TUNING } from './tuning.js';
import { mouseAimOn, setMouseAim } from './mouseaim.js';

let tab = 'pause';
let howtoSlide = 0;
let bound = false;
let pauseOpen = false;
let resumeFn = () => {};
let restartFn = () => {};
let pauseNoteFn = () => '';
/** A mode can put a reminder at the top of the pause pane (Overtime: the shift's objective and rule). */
export function setPauseNote(fn) { pauseNoteFn = fn; }
/** @type {Map<string, 'loading' | 'ready' | 'error'>} */
const clipStatus = new Map();
let preloadStarted = false;

const TABS = ['pause', 'bag', 'howto', 'controls', 'settings', 'credits'];

function volPct(v) { return Math.round(clamp01(v) * 100); }
function clamp01(v) { return Math.max(0, Math.min(1, Number(v) || 0)); }

function howtoClips() {
  return copy.menu.howto?.clips || [];
}

/** Warm how-to GIFs as soon as the game boots so the pause menu rarely waits on first open. */
export function preloadMenuClips() {
  if (preloadStarted) return;
  preloadStarted = true;
  for (const clip of howtoClips()) {
    if (!clip?.src || clipStatus.has(clip.src)) continue;
    clipStatus.set(clip.src, 'loading');
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      clipStatus.set(clip.src, 'ready');
      if (pauseOpen && tab === 'howto') refresh();
    };
    img.onerror = () => {
      clipStatus.set(clip.src, 'error');
      if (pauseOpen && tab === 'howto') refresh();
    };
    img.src = clip.src;
  }
}

function clipState(src) {
  return clipStatus.get(src) || 'loading';
}

function pausePane() {
  const m = copy.menu;
  const lead = m.pause?.lead || '';
  let note = ''; try { note = pauseNoteFn(); } catch (e) {}
  return `
    <div class="menu-actions">
      ${note || (lead ? `<p class="menu-lead">${lead}</p>` : '')}
      <button type="button" class="menu-btn kit-btn on" data-action="resume">${m.resume}</button>
      <button type="button" class="menu-btn ghost kit-btn" data-action="restart">${m.restart}</button>
      <p class="tiny menu-hint">${isTouchUI() ? m.hintTc : m.hintKb}</p>
    </div>`;
}

// The bag, from the pause menu: every item with its count and what it does. Click/tap, 1-5, or arrows + Enter place one
// and resume play; the selected item's reach is previewed around the player.
let bagSel = -1;
// "2/3 · what it does"
export const bagDesc = id => `${bagCount()}/${TUNING.items.cap} \u00b7 ${copy.items[id].desc || ''}`;
// one bag row: key, name, reach, count (shared with the I/Tab bag in inventory.js)
export const bagRowInner = (id, i) => `<span class="bag-n">${i + 1}</span><span class="bag-txt">${copy.items[id].name}</span><span class="bag-r">${fmt(copy.bag.reach, { m: +itemRange(id).toFixed(1) })}</span><b class="bag-c">x${loot.inv[id]}</b>`;
function bagPane() {
  const L = copy.bag;
  if (!(loot.inv[ITEM_ORDER[bagSel]] > 0)) bagSel = ITEM_ORDER.findIndex(id => loot.inv[id] > 0);
  const rows = ITEM_ORDER.map((id, i) => {
    const n = loot.inv[id], it = copy.items[id];
    return `<button type="button" class="kit-btn bag-row${i === bagSel ? ' on' : ''}" data-use="${id}"${n ? '' : ' disabled'} data-desc="${it.desc || ''}">
      ${bagRowInner(id, i)}</button>`;
  }).join('');
  const shown = ITEM_ORDER[bagSel] || ITEM_ORDER[0];
  loot.preview = bagSel >= 0 ? ITEM_ORDER[bagSel] : null;
  return `<p class="bag-desc" id="pbagdesc">${bagDesc(shown)}</p><div class="res-actions bag-list">${rows}</div><p class="tiny menu-hint">${isTouchUI() ? L.hintTc : L.hintPause}</p>`;
}
function placeFromPause(id) {
  if (!(loot.inv[id] > 0)) return false;
  loot.preview = null; resumeFn(); useItem(id); return true;
}
// Keyboard in the pause menu: 1-5 place an item from any tab; on the BAG tab arrows pick and Enter places.
export function pauseKey(code) {
  const m = /^Digit([1-5])$/.exec(code);
  if (m) return placeFromPause(ITEM_ORDER[+m[1] - 1]);
  if (tab !== 'bag') return false;
  const held = ITEM_ORDER.map((id, i) => (loot.inv[id] > 0 ? i : -1)).filter(i => i >= 0);
  if (!held.length) return false;
  if (code === 'ArrowUp' || code === 'KeyW' || code === 'ArrowDown' || code === 'KeyS') {
    const k = held.indexOf(bagSel), d = code === 'ArrowUp' || code === 'KeyW' ? -1 : 1;
    bagSel = held[(k + d + held.length) % held.length]; refresh(); return true;
  }
  if (code === 'Enter' || code === 'Space') return placeFromPause(ITEM_ORDER[bagSel]);
  return false;
}

function howtoPane() {
  const m = copy.menu.howto;
  const clips = howtoClips();
  if (!clips.length) return `<p class="menu-lead">${m.lead}</p>`;
  howtoSlide = Math.max(0, Math.min(howtoSlide, clips.length - 1));
  const clip = clips[howtoSlide];
  const caption = isTouchUI() ? (clip.captionTc || clip.caption) : clip.caption;
  const state = clipState(clip.src);
  const loading = state !== 'ready';
  const nav = copy.menu.slides || { prev: 'Prev', next: 'Next', loading: 'Loading' };
  // Lead is folded into the slide chrome so the panel stays short on common viewports.
  return `
    <div class="menu-slides" aria-label="${m.lead}">
      <figure class="menu-clip kit-tile">
        <div class="menu-clip-media">
          <div class="menu-clip-loading"${loading ? '' : ' hidden'}>${nav.loading}</div>
          <img src="${clip.src}" alt="" width="480" height="270" decoding="async" class="${loading ? 'is-loading' : ''}" />
        </div>
        <figcaption>${caption}</figcaption>
      </figure>
      <div class="menu-slide-nav">
        <button type="button" class="menu-slide-btn kit-tab" data-slide="-1"${howtoSlide <= 0 ? ' disabled' : ''}>${nav.prev}</button>
        <span class="menu-slide-meta">${howtoSlide + 1} / ${clips.length}</span>
        <button type="button" class="menu-slide-btn kit-tab" data-slide="1"${howtoSlide >= clips.length - 1 ? ' disabled' : ''}>${nav.next}</button>
      </div>
    </div>`;
}

function controlsPane() {
  const rows = isTouchUI() ? copy.menu.controls.touch : copy.menu.controls.keyboard;
  return `<ul class="menu-controls">${rows.map(r => `
    <li><span class="menu-key">${r.keys}</span><span class="menu-act">${r.action}</span></li>`).join('')}</ul>`;
}

function settingsPane() {
  const v = Sfx.getVolumes();
  const m = copy.menu.settings;
  return `
    <div class="menu-setting">
      <label for="vol-sfx">${m.sfx}</label>
      <div class="menu-slider">
        <input id="vol-sfx" type="range" min="0" max="100" step="5" value="${volPct(v.sfx)}" data-vol="sfx" style="--pct:${volPct(v.sfx)}%" />
        <span class="menu-vol" data-vol-label="sfx">${volPct(v.sfx)}</span>
      </div>
    </div>
    <div class="menu-setting">
      <label for="vol-music">${m.music}</label>
      <div class="menu-slider">
        <input id="vol-music" type="range" min="0" max="100" step="5" value="${volPct(v.music)}" data-vol="music" style="--pct:${volPct(v.music)}%" />
        <span class="menu-vol" data-vol-label="music">${volPct(v.music)}</span>
      </div>
    </div>
    ${isTouchUI() ? '' : `<div class="menu-setting menu-toggle">
      <label for="opt-mouseaim">${m.mouseAim}</label>
      <button type="button" id="opt-mouseaim" class="kit-btn${mouseAimOn() ? ' on' : ''}" data-mouseaim role="switch" aria-checked="${mouseAimOn()}">${mouseAimOn() ? m.mouseAimOn : m.mouseAimOff}</button>
    </div>
    <p class="tiny menu-mute">${m.mouseAimHint}</p>`}
    <p class="tiny menu-mute">${m.muteHint}</p>`;
}

function creditsPane() {
  const m = copy.menu.credits || { lead: 'Credits', items: [] };
  const items = (m.items || []).map(it => `
    <div class="menu-credit">
      <h3>${it.title}</h3>
      <p>${it.body}</p>
    </div>`).join('');
  return `
    <p class="menu-lead">${m.lead}</p>
    ${items || '<p class="menu-credit">Thanks for playing.</p>'}`;
}

function pane() {
  if (tab === 'bag') return bagPane();
  if (tab === 'howto') return howtoPane();
  if (tab === 'controls') return controlsPane();
  if (tab === 'settings') return settingsPane();
  if (tab === 'credits') return creditsPane();
  return pausePane();
}

function render() {
  const m = copy.menu;
  return `
    <div class="menu-panel kit-panel" role="dialog" aria-modal="true" aria-label="${m.title}">
      <div class="menu-head kit-head"><span class="kit-divider"></span><h2>${m.title}</h2><span class="kit-divider"></span></div>
      <div class="menu-tabs" role="tablist">
        ${TABS.map(id => `<button type="button" class="menu-tab kit-tab${tab === id ? ' on' : ''}" data-tab="${id}" role="tab" aria-selected="${tab === id}">${m.tabs[id]}</button>`).join('')}
      </div>
      <div class="menu-pane" role="tabpanel">${pane()}</div>
    </div>`;
}

function refresh() {
  setOverlay(render(), { interactive: true });
}

export function openPauseMenu({ resume, restart }) {
  resumeFn = resume;
  restartFn = restart;
  tab = 'pause';
  pauseOpen = true;
  preloadMenuClips();
  refresh();
  bind();
}

export function closePauseMenu() {
  pauseOpen = false; loot.preview = null;
  setOverlay(null);
}

function bind() {
  if (bound) return;
  bound = true;
  const overlay = document.getElementById('overlay');
  overlay.addEventListener('click', e => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      tab = tabBtn.getAttribute('data-tab');
      refresh();
      return;
    }
    const slideBtn = e.target.closest('[data-slide]');
    if (slideBtn) {
      const delta = Number(slideBtn.getAttribute('data-slide')) || 0;
      const max = Math.max(0, howtoClips().length - 1);
      howtoSlide = Math.max(0, Math.min(max, howtoSlide + delta));
      refresh();
      return;
    }
    if (e.target.closest('[data-mouseaim]')) { setMouseAim(!mouseAimOn()); refresh(); return; }
    const use = e.target.closest('[data-use]');
    if (use) { placeFromPause(use.getAttribute('data-use')); return; }
    const action = e.target.closest('[data-action]');
    if (!action) return;
    const kind = action.getAttribute('data-action');
    if (kind === 'resume') resumeFn();
    if (kind === 'restart') restartFn();
  });
  overlay.addEventListener('mouseover', e => {
    const r = e.target.closest('[data-use]'), d = document.getElementById('pbagdesc');
    const id = r?.getAttribute('data-use');
    if (id && d) d.textContent = bagDesc(id);
    if (id && loot.inv[id] > 0) loot.preview = id;
  });
  overlay.addEventListener('input', e => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement) || !el.dataset.vol) return;
    const value = clamp01(Number(el.value) / 100);
    if (el.dataset.vol === 'sfx') Sfx.setSfxVolume(value);
    if (el.dataset.vol === 'music') Sfx.setMusicVolume(value);
    el.style.setProperty('--pct', `${volPct(value)}%`);   // violet fill of the pixel slider
    const label = overlay.querySelector(`[data-vol-label="${el.dataset.vol}"]`);
    if (label) label.textContent = String(volPct(value));
  });
  // Keep touches inside the panel from bubbling to the document resume handler.
  overlay.addEventListener('touchstart', e => {
    if (e.target.closest('.menu-panel')) e.stopPropagation();
  }, { capture: true });
}
