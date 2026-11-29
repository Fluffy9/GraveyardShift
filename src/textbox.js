// The story textbox, shared by the textbox scenes (story.js) and the dialogue drawn over cutscene clips (cutscene.js).
//
// Text effects (story.json). Inline, per phrase:   {shake:Nobody has lived there for years}
//   shake    letters jitter hard            tremble  a nervous one-pixel shiver      wave   letters bob in a ripple
//   pulse    flashes amber <-> white        flicker  blinks like a bad bulb           ghost  pale, drifting, flickering
//   hot      solid warning red-orange
// Whole-line, on the line object:   "fx": "shake" | "pop" | "flash" | "rumble"  (one or an array)
//   shake  the box jolts   pop  the box bounces in   flash  the frame lights up   rumble  the box jolts and, over a clip, the picture shakes too
//   "speed": 1.5 types faster (0.5 slower).  Everything is switched off by prefers-reduced-motion.
import { copy, kbTc } from './copy.js';
import { avatarPos } from './avatars.js';
import { Sfx } from './sfx.js';
import data from './story.json';

// The HUD font is capitals plus a small punctuation set, so tidy typographic characters a script may contain.
export const clean = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...')
  .replace(/;/g, ',').replace(/&/g, 'and');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const speakerOf = L => data.speakers[L.who ?? 'caretaker'] ?? data.speakers.caretaker;

export const TEXT_FX = ['shake', 'tremble', 'wave', 'pulse', 'flicker', 'ghost', 'hot'];
const TAG = /\{([a-z]+):([^}]*)\}/g;
const parsed = new Map();
// "plain {shake:loud} plain" -> { full: 'PLAIN LOUD PLAIN' (cleaned, markup removed), fx: per-character effect name or '' }
export function parse(raw) {
  let p = parsed.get(raw);
  if (p) return p;
  let full = '', fx = [], last = 0;
  const add = (s, f) => { s = clean(s); full += s; for (let i = 0; i < s.length; i++) fx.push(f); };
  for (const m of raw.matchAll(TAG)) {
    add(raw.slice(last, m.index), '');
    add(m[2], TEXT_FX.includes(m[1]) ? m[1] : '');
    last = m.index + m[0].length;
  }
  add(raw.slice(last), '');
  parsed.set(raw, p = { full, fx });
  return p;
}
export const lineText = L => parse(L.text).full;
export const lineSpeed = L => L.speed > 0 ? L.speed : 1;

const BOX_FX = ['shake', 'pop', 'flash', 'rumble'];
export const boxFx = L => [].concat(L.fx ?? []).filter(f => BOX_FX.includes(f));
// Sound for a line's box effects; the caller starts it when the line appears.
export function lineSfx(L) { const f = boxFx(L); if (f.includes('rumble') || f.includes('shake')) Sfx.pulse(); }

// cine: the compact variant over a clip - no skip button, no continue prompt (the clip paces the lines, any key skips the clip).
export function boxHTML(L, { cine = false } = {}) {
  const sp = speakerOf(L), mood = L.mood ?? 'neutral', fxc = boxFx(L).map(f => ' fx-' + f).join('');
  return `<div class="kit-panel story-box${sp.avatar ? '' : ' no-face'}${cine ? ' cine' : ''}${fxc}" role="dialog" aria-live="polite" aria-label="${esc(sp.name || 'Narration')}">
    ${sp.avatar ? `<span class="avatar st-face${sp.sheet ? ' av-' + sp.sheet : ''}" data-mood="${mood}" style="background-position:${avatarPos(mood)}"></span>` : ''}
    <div class="st-body">
      ${sp.name ? `<div class="st-name">${esc(sp.name)}</div>` : ''}
      <div class="st-text"><span class="st-vis"></span><span class="st-hid">${esc(lineText(L))}</span></div>
      ${cine ? '' : `<div class="st-prompt" hidden>${kbTc(copy.hud.continueKey, copy.hud.continueTap, copy.hud.continueSuffix)}</div>`}
    </div>
    ${cine ? '' : `<button type="button" class="link-btn st-skip">${copy.story.skip}</button>`}
  </div>`;
}

// Reveal the first `shown` characters. The unrevealed rest stays in place, invisible, so the box does not reflow. Revealed characters are
// appended (never rebuilt) so a running effect animation is not restarted by every new letter.
export function paintBox(root, L, shown) {
  const vis = root.querySelector('.st-vis'), hid = root.querySelector('.st-hid'), pr = root.querySelector('.st-prompt');
  if (!vis) return;
  const { full, fx } = parse(L.text);
  if (vis._n > shown) { vis.textContent = ''; vis._n = 0; }
  for (let i = vis._n ?? 0; i < shown; i++) {
    const ch = full[i], f = fx[i], tail = vis.lastChild;
    if (!f || ch === ' ') {
      if (tail?.nodeType === 3) tail.data += ch; else vis.append(document.createTextNode(ch));
    } else {
      let w = tail;
      if (!(w?.nodeType === 1 && w.dataset.fx === f && !w.dataset.done)) { w = document.createElement('span'); w.className = 'fxw'; w.dataset.fx = f; vis.append(w); }
      const c = document.createElement('i'); c.textContent = ch; c.style.setProperty('--i', i); w.append(c);
    }
  }
  vis._n = shown;
  hid.textContent = full.slice(shown);
  if (pr) pr.hidden = shown < full.length;
}
