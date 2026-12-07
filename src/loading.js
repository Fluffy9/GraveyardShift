// The loading screen: a bar fed by the model download and the music buffering, a note if it stalls, and a retry if it fails.
import { copy } from './copy.js';

const parts = {};                        // name -> { w: weight, f: 0..1 }
let last = performance.now(), slowTimer = 0, failed = false;
const root = () => document.getElementById('loading');

export function loadPart(name, weight) { parts[name] = { w: weight, f: 0 }; draw(); }
export function loadProgress(name, f) {
  const p = parts[name]; if (!p) return;
  const v = Math.max(p.f, Math.min(1, f));              // never goes backwards
  if (v !== p.f) { p.f = v; last = performance.now(); draw(); }
}
export const loadFraction = () => { let w = 0, f = 0; for (const k in parts) { w += parts[k].w; f += parts[k].w * parts[k].f; } return w ? f / w : 0; };

function draw() {
  const el = root(); if (!el || failed) return;
  let bar = el.querySelector('.load-bar');
  if (!bar) {
    el.innerHTML = `<div class="load-box"><div class="load-label"></div><div class="load-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="load-note"></div></div>`;
    el.querySelector('.load-label').textContent = copy.loading;
    bar = el.querySelector('.load-bar');
  }
  const pct = Math.round(loadFraction() * 100);
  bar.firstElementChild.style.width = pct + '%';
  bar.setAttribute('aria-valuenow', String(pct));
  el.querySelector('.load-label').textContent = `${copy.loading} ${pct}%`;
}

/** Start watching for a stall: no progress for `ms` shows the slow note (cleared when progress resumes). */
export function watchStall(ms = 12000) {
  clearInterval(slowTimer);
  slowTimer = setInterval(() => {
    const note = root()?.querySelector('.load-note'); if (!note) return;
    note.textContent = performance.now() - last > ms ? copy.loadSlow : '';
  }, 1000);
}
export const stalledFor = () => performance.now() - last;
export function loadDone() { clearInterval(slowTimer); }

/** Boot failed: say so, keep the reason in the console (and on the element for support), tap to reload. */
export function loadFailed(err) {
  clearInterval(slowTimer); failed = true;
  console.error('[boot]', err);
  window.__bootError = String((err && (err.stack || err.message)) || err);
  const el = root(); if (!el) return;
  el.innerHTML = `<div class="load-box fail"><div class="load-label"></div></div>`;
  el.querySelector('.load-label').textContent = copy.loadFail;
  el.title = window.__bootError.slice(0, 300);
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => location.reload(), { once: true });
}
