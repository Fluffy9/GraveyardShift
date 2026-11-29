// The Hollow Warden on screen: the rig follows the fight (realm colour, hit flash, mode-driven animations, the fly-out
// through the camera, the climb out of the floor portal, death), his hollow decoys, the lantern sweeps, the attack and
// corner telegraphs, and the screen glitch when he passes through the camera. Reads state; never changes gameplay.
import * as THREE from 'three';
import { scene, camera, post } from '../render.js';
import { S } from '../state.js';
import { TUNING } from '../tuning.js';
import { on } from '../sim/events.js';
import { Sfx } from '../sfx.js';
import { fxSparks } from '../vfx.js';
import { bellTowerWarden, bellTowerDecoys, bellKick } from '../sets.js';
import { campaign } from '../campaign/state.js';
import { sweepAngle } from '../campaign/boss.js';
import { realmColor, telePool } from './telegraph.js';
import * as gears from './gears.js';

// ---------- floor portal ----------
const portal = (() => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, open: { value: 0 } }, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform float t, open; varying vec2 vUv;
      void main(){ vec2 p = (vUv - .5) * 2.; float r = length(p), a = atan(p.y, p.x);
        float sw = sin(a * 5. + t * 4. - r * 10.) * .5 + .5;
        float edge = smoothstep(1., .9, r), rim = smoothstep(.1, 0., abs(r - .88));
        vec3 col = mix(vec3(.55, .35, .95), vec3(.5, .9, 1.), sw) * (.55 + rim * 1.4);
        col *= mix(.08, 1., smoothstep(0., .7, r));                      // a dark well in the middle
        float al = edge * (.55 + .4 * sw + rim) * open; if (al < .01) discard;
        gl_FragColor = vec4(col, min(1., al)); }`,
  }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.05; m.renderOrder = 3; m.visible = false; scene.add(m); return m;
})();

// ---------- screen glitch (render.js post pass) ----------
let glitchT = 0, glitchDur = 1, glitchMax = 1;
const glitchBurst = (dur, strength) => { glitchT = dur; glitchDur = dur; glitchMax = strength; };
function tickGlitch(dt) {
  glitchT = Math.max(0, glitchT - dt);
  post.uniforms.glitch.value = glitchT > 0 ? glitchMax * Math.min(1, glitchT / glitchDur * 1.6) : 0;
}

// ---------- lantern sweeps: a blade of light through him, rotating ----------
const SWEEP = new THREE.PlaneGeometry(1, 1);
const sweeps = [];
function sweepFor(i, a) {
  while (sweeps.length <= i) {
    const g = new THREE.Group(), m = new THREE.Mesh(SWEEP, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.renderOrder = 3; g.add(m); g.userData.m = m; g.position.y = 0.07; scene.add(g); sweeps.push(g);
  }
  const g = sweeps[i], m = g.userData.m, K = TUNING.campaign, mine = a.realm === S.realm, live = a.age > K.sweepDelay;
  g.visible = true; g.position.set(a.ox, 0.07, a.oz); g.rotation.y = -sweepAngle(a);
  m.scale.set(K.sweepLen * 2, live ? K.sweepHalf * 2 : 0.18, 1);
  m.material.color.copy(realmColor(a.realm));
  const fade = live ? Math.max(0, 1 - (a.age - K.sweepDelay - K.sweepLife + 0.5) / 0.5) : 0.4 + 0.6 * Math.abs(Math.sin(a.age * 14));
  m.material.opacity = (live ? 0.85 : 0.7) * (mine ? 1 : 0.25) * Math.min(1, fade);
}
const hideSweeps = (from = 0) => { for (let i = from; i < sweeps.length; i++) sweeps[i].visible = false; };

// ---------- attack telegraphs ----------
const tele = telePool(0.06);
function drawAttack(m, a) {
  const RING_TELL = TUNING.campaign.ring.tell, STRIKE_END = TUNING.campaign.strike.end, STRIKE_R = TUNING.campaign.strike.r;
  const u = m.material.uniforms, mine = a.realm === S.realm;
  m.visible = true;
  u.color.value.copy(realmColor(a.realm));
  if (a.kind === 'ring') {                         // a pulsing tell, then the expanding band
    const size = Math.max(4, (a.r + 1) * 2.2); m.scale.set(size, size, 1); m.position.set(a.ox, 0.06, a.oz); u.size.value = size;
    if (a.age < RING_TELL) { u.r.value = 1.2 + (a.age / RING_TELL) * 0.6; u.w.value = 0.15; u.fill.value = 0; u.alpha.value = (0.4 + 0.6 * Math.abs(Math.sin(a.age * 12))) * (mine ? 1 : 0.3); }
    else { u.r.value = Math.max(0.3, a.r); u.w.value = 0.8; u.fill.value = 0; u.alpha.value = (mine ? 0.9 : 0.25) * Math.max(0, 1 - (a.age - RING_TELL) / 3.2); }
  } else {                                         // strike: a disc filling up, solid during the hit window
    m.scale.set(4.2, 4.2, 1); m.position.set(a.x, 0.06, a.z); u.size.value = 4.2;
    u.r.value = STRIKE_R; u.w.value = a.age >= RING_TELL && a.age <= STRIKE_END ? STRIKE_R * 2 : 0.12;
    u.fill.value = Math.min(1, a.age / RING_TELL); u.alpha.value = (mine ? 0.9 : 0.3) * (a.age > STRIKE_END ? Math.max(0, 1 - (a.age - STRIKE_END) / 0.15) : 1);
  }
}
// The corner he is about to sprint to: a charging disc in his current colour.
function drawCorner(m, b, corner, t) {
  const u = m.material.uniforms, k = b.mode === 'charge' ? 1 - Math.max(0, b.modeT) / TUNING.campaign.bossCharge : 1;
  m.visible = true; m.scale.set(4.2, 4.2, 1); m.position.set(corner[0], 0.06, corner[1]); u.size.value = 4.2;
  u.color.value.copy(realmColor(b.realm));
  u.r.value = 1.7; u.w.value = 0.14; u.fill.value = k; u.alpha.value = 0.55 + 0.45 * Math.abs(Math.sin(t * 14));
}

// ---------- events ----------
let fx = { flash: 0, dying: 0, realm: -1, mode: '', tell: 0 }, prevAttacks = 0;
on('level_started', () => {
  fx = { flash: 0, dying: 0, realm: -1, mode: '', tell: 0 }; prevAttacks = 0;
  for (const d of bellTowerDecoys()) d.root.visible = false;
  glitchT = 0; portal.visible = false;
  const w = bellTowerWarden(); if (w) { w.root.visible = true; w.root.scale.setScalar(1); w.root.position.set(0, 0, 0); w.root.rotation.y = 0; w.vel.set(0, 0); w.setAnim(null); }
});
on('boss_hit', () => {
  fx.flash = 1;
  const w = bellTowerWarden(); if (w && campaign.boss?.mode !== 'rage' && campaign.boss?.hp > 0) w.setAnim('stagger');
  fxSparks(null, 0, 3.0, 0, { n: 24, color: 0xefe0ff });
});
on('boss_move', e => {                                       // dust where he lands, a streak where he leaves
  const b = campaign.boss; if (!b) return;
  if (e.mode === 'flyout') Sfx.toll();
  else if (e.mode === 'away') { glitchBurst(0.8, 0.8); Sfx.crack(); Sfx.pulse(); }                    // he passes through the camera
  else if (e.mode === 'portal') Sfx.zap();
  else if (e.mode === 'emerge') { glitchBurst(0.35, 0.5); Sfx.toll(); }
  if (e.mode === 'perch') { fxSparks(null, b.pos.x, 0.6, b.pos.y, { n: 28, color: b.realm ? 0x7de3ff : 0xffb85b }); bellKick(); }
  else if (e.mode === 'run') fxSparks(null, b.pos.x, 0.8, b.pos.y, { n: 18, color: 0x8a6ad8 });
});
on('boss_phase', () => { Sfx.toll(); const b = campaign.boss; if (b) fxSparks(null, b.pos.x, 1.6, b.pos.y, { n: 50, color: 0xefe0ff }); });
on('boss_flip', e => {
  if (e.tell) { fx.tell = 0.8; Sfx.zap(); }
  else { const b = campaign.boss; if (b) fxSparks(null, b.pos.x, 2.2, b.pos.y, { n: 30, color: b.realm ? 0x7de3ff : 0xffb85b }); }
});
on('decoy_popped', e => { fxSparks(null, e.x, 1.2, e.z, { n: 26, color: 0x8a6ad8 }); Sfx.crack(); });
on('boss_defeated', () => { fx.dying = 0.0001; fxSparks(null, 0, 2.5, 0, { n: 60, color: 0x7de3ff }); });

// ---------- per frame ----------
const _dir = new THREE.Vector3();
// Where the rig is drawn for his current mode (the fight position, or the fly-out / climb-out transforms).
function placeRig(w, b) {
  const KC = TUNING.campaign;
  w.root.position.set(b.pos.x, 0, b.pos.y); w.root.scale.setScalar(1); w.root.rotation.y = 0; w.root.visible = true; w.vel.copy(b.vel);
  if (b.mode === 'flyout') {                                // fly straight at the camera, growing, and out through it
    const k = 1 - Math.max(0, b.modeT) / KC.bossFlyout, e = k * k;
    const dist = camera.position.distanceTo(w.root.position);
    _dir.copy(camera.position).sub(w.root.position).normalize();
    w.root.position.addScaledVector(_dir, dist * 1.2 * e); w.root.position.y += 1.5 * k;
    w.root.scale.setScalar(1 + 2.6 * e); w.root.rotation.y = k * 6;
  } else if (b.mode === 'away' || b.mode === 'portal') w.root.visible = false;
  else if (b.mode === 'emerge') {                           // climbing out of the floor
    const k = 1 - Math.max(0, b.modeT) / KC.bossEmerge, e = k * k * (3 - 2 * k);
    w.root.position.y = -3.4 * (1 - e); w.root.scale.setScalar(0.7 + 0.3 * e); w.root.rotation.y = (1 - e) * 6;
  }
}
// The portal opens during the telegraph, holds while he climbs out, then closes.
function placePortal(b, t) {
  if (!b || (b.mode !== 'portal' && b.mode !== 'emerge')) { portal.visible = false; return; }
  const KC = TUNING.campaign;
  const open = b.mode === 'portal' ? 1 - Math.max(0, b.modeT) / KC.bossPortal : Math.min(1, Math.max(0, b.modeT) / 0.3);
  portal.visible = true; portal.position.set(b.pos.x, 0.05, b.pos.y);
  const sz = 4.6 * (0.2 + 0.8 * open); portal.scale.set(sz, sz, 1);
  portal.material.uniforms.t.value = t; portal.material.uniforms.open.value = open;
}
// His moves drive his animations.
function animate(w, b) {
  if (!b || b.mode === fx.mode) return;
  const prevMode = fx.mode; fx.mode = b.mode;
  if (b.mode === 'charge') w.setAnim('coil');
  else if (b.mode === 'run') w.setAnim('sprint');
  else if (b.mode === 'perch') w.setAnim('toll');
  else if (b.mode === 'return' && prevMode === 'emerge') w.setAnim('toll');
  else if (b.mode === 'rage') w.setAnim('rage');
  else if (w.animName === 'sprint' || w.animName === 'coil') w.setAnim(null);
}

function hideAll() {
  tele.hideFrom(0); hideSweeps(); gears.hideFrom(0);
  for (const d of bellTowerDecoys()) d.root.visible = false;
}

export function tick(t, dt, lv) {
  tickGlitch(dt);
  const w = bellTowerWarden(), b = campaign.boss;
  if (!w || lv?.kind !== 'boss') { hideAll(); return; }
  if (b && b.realm !== fx.realm) { w.setRealm(b.realm); fx.realm = b.realm; }
  if (fx.flash > 0) {
    fx.flash = Math.max(0, fx.flash - dt * 3);
    w.rig.scale.setScalar(1.1 * (1 + fx.flash * 0.12));
    for (const m of w.glows) m.emissiveIntensity = 1 + fx.flash * 3;
  } else w.rig.scale.setScalar(1.1);
  if (b && !(fx.dying > 0)) placeRig(w, b);
  placePortal(b, t);
  animate(w, b);
  w.stepAnim(dt);
  if (fx.tell > 0) { fx.tell -= dt; for (const m of w.glows) m.emissiveIntensity = 1.2 + 2.5 * Math.abs(Math.sin(t * 24)); }   // about to change worlds
  bellTowerDecoys().forEach((d, i) => {                      // hollow copies (last phase)
    const dc = b && fx.dying <= 0 ? b.decoys.filter(x => !x.hit)[i] : null;
    d.root.visible = !!dc;
    if (dc) { d.root.position.set(dc.pos.x, 0, dc.pos.y); if (d.realm !== b.realm) d.setRealm(b.realm); }
  });
  if (fx.dying > 0) {
    fx.dying += dt / 1.4;
    const k = Math.min(1, fx.dying);
    w.root.scale.setScalar(1 - k * 0.6); w.root.position.y = -k * 1.5; w.root.rotation.y = k * 4;
    if (k >= 1) w.root.visible = false;
  }
  gears.tick(campaign.gears);

  const atks = campaign.attacks;
  if (atks.length > prevAttacks && atks.some(a => a.kind === 'ring' && a.age < 0.1)) bellKick();
  prevAttacks = atks.length;
  let nSweep = 0;
  atks.forEach((a, i) => {
    if (a.kind === 'sweep') { if (tele.list[i]) tele.list[i].visible = false; sweepFor(nSweep++, a); return; }
    drawAttack(tele.get(i), a);
  });
  const corner = b && (b.mode === 'charge' || b.mode === 'run') ? b.target : null;
  if (corner) drawCorner(tele.get(atks.length), b, corner, t);
  tele.hideFrom(atks.length + (corner ? 1 : 0));
  hideSweeps(nSweep);
}
