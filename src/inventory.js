// The bag: a pause-style menu listing the five found items (3 in total). Number keys 1-5 also use an item straight from play.
// The selected item's reach is previewed as a ring around the player (loot.preview).
import { S } from './state.js';
import { copy } from './copy.js';
import { bagRowInner } from './menu.js';
import { setOverlay } from './hud.js';
import { loot, ITEM_ORDER, useItem, bagCount } from './loot.js';
import { emitEvent } from './sim/events.js';
import { TUNING } from './tuning.js';
import { isTouchUI } from './config.js';

let sel = 0;
const desc = id => copy.items[id].desc;

function render() {
  const L = copy.bag;
  const rows = ITEM_ORDER.map((id, i) => {
    const n = loot.inv[id], it = copy.items[id];
    return `<button type="button" class="kit-btn bag-row${i === sel ? ' on' : ''}" data-item="${id}"${n ? '' : ' disabled'}>
      ${bagRowInner(id, i)}</button>`;
  }).join('');
  setOverlay(`
    <div class="kit-panel res-panel compact bag-panel" role="dialog" aria-label="${L.title}">
      <div class="kit-head"><span class="kit-divider"></span><h2>${L.title} ${bagCount()}/${TUNING.items.cap}</h2><span class="kit-divider"></span></div>
      <p class="bag-desc" id="bagdesc">${desc(ITEM_ORDER[sel])}</p>
      <div class="res-actions bag-list">${rows}<button type="button" class="kit-btn ghost bag-close" data-bag-close>${L.close}</button></div>
      <p class="tiny menu-hint">${isTouchUI() ? L.hintTc : L.hint}</p>
    </div>`, { interactive: true, cls: 'results' });
  loot.preview = loot.inv[ITEM_ORDER[sel]] > 0 ? ITEM_ORDER[sel] : null;
  document.querySelectorAll('[data-item]').forEach(b => {
    b.addEventListener('click', () => use(b.dataset.item));
    b.addEventListener('mouseenter', () => { const el = document.getElementById('bagdesc'); if (el) el.textContent = desc(b.dataset.item); if (loot.inv[b.dataset.item] > 0) loot.preview = b.dataset.item; });
  });
  document.querySelector('[data-bag-close]')?.addEventListener('click', closeBag);
}
export function openBag() {
  if (S.state !== 'playing') return false;
  S.state = 'bag';
  sel = Math.max(0, ITEM_ORDER.findIndex(id => loot.inv[id] > 0));
  render(); emitEvent('bag_opened', {});
  return true;
}
export function closeBag() {
  if (S.state !== 'bag') return false;
  S.state = 'playing'; setOverlay(null); loot.preview = null; return true;
}
function use(id) {
  if (!(loot.inv[id] > 0)) return;
  closeBag(); useItem(id);
}
export function bagKey(code) {
  if (code === 'Escape' || code === 'KeyI' || code === 'Tab' || code === 'KeyP') return closeBag();
  if (code === 'ArrowUp' || code === 'KeyW') { sel = (sel + ITEM_ORDER.length - 1) % ITEM_ORDER.length; render(); return; }
  if (code === 'ArrowDown' || code === 'KeyS') { sel = (sel + 1) % ITEM_ORDER.length; render(); return; }
  if (code === 'Enter' || code === 'Space') return use(ITEM_ORDER[sel]);
  const m = /^Digit([1-5])$/.exec(code); if (m) use(ITEM_ORDER[+m[1] - 1]);
}
