// Render-side visuals for the Night Shift campaign: exit marker, ward pillar states, soul orbs (dropped, carried, banked),
// the Hollow Warden (realm colour, hits, death) and its attack telegraphs. Reads campaign state and listens to events;
// never changes gameplay state.
import * as THREE from 'three';
import { scene, camera, post } from './render.js';
import { S, world } from './state.js';
import { TUNING } from './tuning.js';
import { campaign } from './campaign.js';
import { PROTOS } from './assets.js';
import { on } from './sim/events.js';
import { setWardState, bellTowerWarden, bellTowerDecoys, bellKick } from './sets.js';
import { Sfx } from './sfx.js';
import { sweepAngle } from './campaign.js';
import { glow, fxSwirl, fxSparks } from './vfx.js';

const AMBER = new THREE.Color(0xffb85b), CYAN = new THREE.Color(0x7de3ff);

// ---------- exit marker: amber ring on the floor, a glow and a rising swirl (one per exit position) ----------
const exits = {};
function exitMarker(x, z) {
  const key = x + ',' + z;
  if (exits[key]) return exits[key];
  const g = new THREE.Group(); g.visible = false; g.position.set(x, 0, z); scene.add(g);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 24), new THREE.MeshBasicMaterial({ color: 0xffb85b, transparent: true, opacity: 0.85, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), new THREE.MeshBasicMaterial({ color: 0xffb85b, transparent: true, opacity: 0.18, depthWrite: false }));
  inner.rotation.x = -Math.PI / 2; inner.position.y = 0.04; g.add(inner);
  glow(g, 0, 0.6, 0, { color: 0xffb85b, size: 3.2, kind: 'magic', opacity: 0.5 });
  fxSwirl(g, x, 0.1, z, { rate: 14, color: 0xffe29a, color2: 0xff9a3c, r: 1.1, rise: 1.4, w: 2.4, life: 1.6 });   // world coords
  return (exits[key] = { g, ring });
}

// ---------- attack telegraphs: one shader plane per live attack ----------
const TELE = new THREE.PlaneGeometry(1, 1);
function teleMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color() }, alpha: { value: 1 }, r: { value: 1 }, w: { value: 0.8 }, fill: { value: 0 }, size: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 color; uniform float alpha, r, w, fill, size; varying vec2 vUv;
      void main(){ float d = length(vUv - 0.5) * size;                           // world-space distance from the centre
        float band = step(r - w * 0.5, d) * step(d, r + w * 0.5);             // the hit band
        float disc = step(d, r * fill) * 0.35;                                // charging fill
        float edge = step(r - 0.08, d) * step(d, r + 0.08) * 0.6;             // thin outline
        float a = max(band, max(disc, edge)) * alpha; if (a < 0.01) discard;
        gl_FragColor = vec4(color * (1.0 + band * 0.6), a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
}
const tele = [];
function teleFor(i) {
  while (tele.length <= i) { const m = new THREE.Mesh(TELE, teleMaterial()); m.rotation.x = -Math.PI / 2; m.position.y = 0.06; m.renderOrder = 3; scene.add(m); tele.push(m); }
  return tele[i];
}

// ---------- floor portal: the Warden climbs out of it ----------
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
let glitchT = 0, glitchDur = 1, glitchMax = 1;
const glitchBurst = (dur, strength) => { glitchT = dur; glitchDur = dur; glitchMax = strength; };

// ---------- falling gears: a marked floor circle, then a spinning gear dropping onto it ----------
const GEAR_BRONZE = new THREE.Color(0xe2a24a);
const gearPool = [];
function gearFor(i) {
  while (gearPool.length <= i) {
    const g = new THREE.Group(), ring = new THREE.Mesh(TELE, teleMaterial());
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; ring.renderOrder = 3; g.add(ring);
    const spin = new THREE.Group(), body = PROTOS.bell_gear ? PROTOS.bell_gear.clone(true) : new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 10), new THREE.MeshBasicMaterial({ color: 0xb98a4a }));
    body.scale.setScalar(2.4); spin.add(body); g.add(spin);
    g.userData = { ring, spin }; scene.add(g); gearPool.push(g);
  }
  return gearPool[i];
}
function tickGearFx(list, t) {
  const K = TUNING.campaign.gear;
  list.forEach((gr, i) => {
    const g = gearFor(i), { ring, spin } = g.userData, u = ring.material.uniforms;
    g.visible = true;
    g.position.set(gr.x, 0, gr.z);
    const k = Math.min(1, gr.age / K.fall), out = Math.max(0, (gr.age - K.fall - K.linger + 0.3) / 0.3);
    spin.position.y = gr.landed ? 0.15 : 0.15 + 10 * (1 - k * k);
    spin.rotation.set(gr.landed ? 0 : Math.sin(gr.age * 5) * 0.25, gr.age * (gr.landed ? 0 : 7), 0);
    spin.scale.setScalar(1 - out);
    const size = 4; ring.scale.set(size, size, 1); u.size.value = size; u.color.value.copy(GEAR_BRONZE);
    u.r.value = K.radius; u.w.value = 0.14; u.fill.value = gr.landed ? 1 : k;
    u.alpha.value = gr.landed ? Math.max(0, 0.9 - (gr.age - K.fall) * 3) : 0.55 + 0.4 * Math.abs(Math.sin(gr.age * 12)) * k;
  });
  for (let i = list.length; i < gearPool.length; i++) gearPool[i].visible = false;
}

// ---------- lantern sweep: a blade of light through the Warden, rotating (phase 2 and 3) ----------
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
  m.material.color.copy(a.realm ? CYAN : AMBER);
  const fade = live ? Math.max(0, 1 - (a.age - K.sweepDelay - K.sweepLife + 0.5) / 0.5) : 0.4 + 0.6 * Math.abs(Math.sin(a.age * 14));
  m.material.opacity = (live ? 0.85 : 0.7) * (mine ? 1 : 0.25) * Math.min(1, fade);
}

// ---------- Bell Imp: wind-up ring, then the expanding shockwave band ----------
const BELL = new THREE.Color(0x9fd4ff);
const pulses = [];
function pulseFor(i) {
  while (pulses.length <= i) { const m = new THREE.Mesh(TELE, teleMaterial()); m.rotation.x = -Math.PI / 2; m.position.y = 0.07; m.renderOrder = 3; scene.add(m); pulses.push(m); }
  return pulses[i];
}
function tickBellFx(t) {
  const K = TUNING.spirits.bell, size = (K.waveMax + 1) * 2;
  let n = 0;
  for (const e of world.enemies) {
    if (e.kind !== 'bell' || e.spawn > 0) continue;
    const mine = e.realm === S.realm;
    if (e.pulse) {
      const m = pulseFor(n++), u = m.material.uniforms;
      m.visible = true; m.scale.set(size, size, 1); m.position.set(e.pulse.x, 0.07, e.pulse.z); u.size.value = size;
      u.color.value.copy(BELL); u.r.value = e.pulse.r; u.w.value = K.band * 2; u.fill.value = 0;
      u.alpha.value = (mine ? 0.85 : 0.2) * (1 - Math.pow(e.pulse.r / K.waveMax, 3));
    }
    if (e.charge > 0) {   // wind-up: the reach of the coming wave flickers in
      const m = pulseFor(n++), u = m.material.uniforms;
      m.visible = true; m.scale.set(size, size, 1); m.position.set(e.pos.x, 0.07, e.pos.y); u.size.value = size;
      u.color.value.copy(BELL); u.r.value = K.waveMax; u.w.value = 0.06; u.fill.value = e.charge * 0.25;
      u.alpha.value = (mine ? 0.7 : 0.15) * (0.5 + 0.5 * Math.abs(Math.sin(t * 14)));
    }
  }
  for (let i = n; i < pulses.length; i++) pulses[i].visible = false;
}

// ---------- carried souls orbit the player ----------
const carried = [];
function carriedOrb(i) {
  while (carried.length <= i) { const o = PROTOS.soul_orb.clone(true); o.scale.setScalar(0.7); scene.add(o); carried.push(o); }
  return carried[i];
}

// ---------- events ----------
let wardenFx = { flash: 0, dying: 0, realm: -1, mode: '', tell: 0 }, prevAttacks = 0;
const wardSeen = [];
on('level_started', e => {
  wardenFx = { flash: 0, dying: 0, realm: -1, mode: '', tell: 0 }; prevAttacks = 0; wardSeen.length = 0;
  for (const d of bellTowerDecoys()) d.root.visible = false;
  glitchT = 0; portal.visible = false;
  const w = bellTowerWarden(); if (w) { w.root.visible = true; w.root.scale.setScalar(1); w.root.position.set(0, 0, 0); w.root.rotation.y = 0; w.vel.set(0, 0); w.setAnim(null); }
  for (const k in exits) exits[k].g.visible = false;
});
on('boss_hit', () => {
  wardenFx.flash = 1;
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
  if (e.tell) { wardenFx.tell = 0.8; Sfx.zap(); }
  else { const b = campaign.boss; if (b) fxSparks(null, b.pos.x, 2.2, b.pos.y, { n: 30, color: b.realm ? 0x7de3ff : 0xffb85b }); }
});
on('decoy_popped', e => { fxSparks(null, e.x, 1.2, e.z, { n: 26, color: 0x8a6ad8 }); Sfx.crack(); });
on('gear_land', e => {
  fxSparks(null, e.x, 0.5, e.z, { n: 30, color: 0xe2a24a });
  if (e.kills) fxSparks(null, e.x, 0.9, e.z, { n: 14 * e.kills, color: 0xffffff });
  Sfx.crack(); S.shake = Math.max(S.shake, 0.22);                      // a visual kick only
});
on('boss_defeated', () => { wardenFx.dying = 0.0001; fxSparks(null, 0, 2.5, 0, { n: 60, color: 0x7de3ff }); });
on('souls_banked', () => fxSparks(null, 0, 1.2, 0, { n: 30, color: 0x5ff0d8 }));
on('ward_destroyed', e => { const w = campaign.wards[e.id]; if (w) fxSparks(null, w.x, 1.4, w.z, { n: 40, color: 0xff9a3c }); });

// ---------- ward health bars ----------
// A small billboarded bar over each pillar that has taken damage; it flashes whenever raiders chew on it.
const wardBars = [];
function wardBar(i) {
  if (wardBars[i]) return wardBars[i];
  const g = new THREE.Group(); g.visible = false; g.renderOrder = 50; scene.add(g);
  const mk = (w, color, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.16), new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, depthWrite: false })); m.position.z = z; m.renderOrder = 50 + z * 100; g.add(m); return m; };
  const edge = mk(1.5, 0x120e1a, 0), back = mk(1.38, 0x3a2a44, 0.001), fill = mk(1.38, 0x6fe08a, 0.002);
  return (wardBars[i] = { g, edge, back, fill, flash: 0 });
}
const _ok = new THREE.Color(0x6fe08a), _mid = new THREE.Color(0xf2b35a), _low = new THREE.Color(0xe0484f), _hit = new THREE.Color(0xffffff);
function tickWardBars(dt, lv) {
  const on = lv?.kind === 'wards';
  const max = TUNING.campaign.wardHp;
  wardBars.forEach(b => { if (b) b.g.visible = false; });
  if (!on) return;
  campaign.wards.forEach((w, i) => {
    const b = wardBar(i), prev = wardSeen[i];
    if (prev && w.hp < prev.hp) b.flash = 1;
    b.flash = Math.max(0, b.flash - dt * 4);
    if (!w.alive || w.hp >= max - 0.01) return;
    const f = Math.max(0, Math.min(1, w.hp / max));
    b.g.visible = true;
    b.g.position.set(w.x, 2.6, w.z); b.g.quaternion.copy(camera.quaternion);
    b.fill.scale.x = Math.max(0.001, f); b.fill.position.x = -0.69 * (1 - f);
    const c = b.fill.material.color; c.copy(f > 0.5 ? _ok : f > 0.25 ? _mid : _low).lerp(_hit, b.flash * 0.7);
    b.g.scale.setScalar(1.35 * (1 + b.flash * 0.15));
  });
}

// ---------- per frame ----------
let last = 0;
const _dir = new THREE.Vector3();
export function tickCampaignFx(t) {
  tickBellFx(t);
  const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
  const lv = campaign.on ? campaign.level : null;
  glitchT = Math.max(0, glitchT - dt);
  post.uniforms.glitch.value = glitchT > 0 ? glitchMax * Math.min(1, glitchT / glitchDur * 1.6) : 0;      // screen tear (render.js post pass)

  // exit
  for (const k in exits) exits[k].g.visible = false;
  if (lv && campaign.phase === 'exit') {
    const ex = exitMarker(lv.exit[0], lv.exit[1]);
    ex.g.visible = true;
    ex.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.06); ex.ring.material.opacity = 0.7 + Math.sin(t * 3) * 0.15;
  }

  tickWardBars(dt, lv);
  // wards: model state follows health; sparks while a pillar is being hit
  if (lv?.kind === 'wards') campaign.wards.forEach((w, i) => {
    const state = !w.alive ? 'broken' : w.hp > 50 ? 'intact' : 'damaged';
    const prev = wardSeen[i];
    if (!prev || prev.state !== state) setWardState(i, state);
    if (prev && w.hp < prev.hp && t - (prev.spark || 0) > 0.3) { fxSparks(null, w.x, 1.0, w.z, { n: 5, color: 0xffb85b }); prev.spark = t; }
    wardSeen[i] = { state, hp: w.hp, spark: prev?.spark || 0 };
  });

  // souls: dropped orbs bob and spin; carried souls orbit the player
  const s = campaign.souls;
  for (const o of s?.orbs || []) if (o.node) { o.node.position.y = 0.1 + Math.sin(t * 3 + o.x) * 0.08; o.node.rotation.y = t * 2 + o.z; }
  const nCarry = lv?.kind === 'souls' ? Math.min(12, s.carried) : 0;
  carried.forEach((o, i) => { o.visible = i < nCarry; });
  for (let i = 0; i < nCarry; i++) {
    const o = carriedOrb(i), a = t * 2.2 + i / nCarry * Math.PI * 2, r = 0.75 + (i % 2) * 0.15;
    o.visible = true; o.position.set(S.pos.x + Math.cos(a) * r, 0.7 + Math.sin(t * 3 + i) * 0.12, S.pos.y + Math.sin(a) * r);
  }

  // Warden
  const w = bellTowerWarden(), b = campaign.boss;
  if (w && lv?.kind === 'boss') {
    if (b && b.realm !== wardenFx.realm) { w.setRealm(b.realm); wardenFx.realm = b.realm; }
    if (wardenFx.flash > 0) {
      wardenFx.flash = Math.max(0, wardenFx.flash - dt * 3);
      w.rig.scale.setScalar(1.1 * (1 + wardenFx.flash * 0.12));
      for (const m of w.glows) m.emissiveIntensity = 1 + wardenFx.flash * 3;
    } else w.rig.scale.setScalar(1.1);
    if (b && !(wardenFx.dying > 0)) {                         // the rig follows the fight's position
      w.root.position.set(b.pos.x, 0, b.pos.y); w.root.scale.setScalar(1); w.root.rotation.y = 0; w.root.visible = true; w.vel.copy(b.vel);
      const KC = TUNING.campaign;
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
    // the portal: opens during the telegraph, holds while he climbs out, then closes
    if (b && (b.mode === 'portal' || b.mode === 'emerge')) {
      const KC = TUNING.campaign;
      const open = b.mode === 'portal' ? 1 - Math.max(0, b.modeT) / KC.bossPortal : Math.min(1, Math.max(0, b.modeT) / 0.3);
      portal.visible = true; portal.position.set(b.pos.x, 0.05, b.pos.y);
      const sz = 4.6 * (0.2 + 0.8 * open); portal.scale.set(sz, sz, 1);
      portal.material.uniforms.t.value = t; portal.material.uniforms.open.value = open;
    } else portal.visible = false;
    if (b && b.mode !== wardenFx.mode) {                      // his moves drive his animations
      const prevMode = wardenFx.mode; wardenFx.mode = b.mode;
      if (b.mode === 'charge') w.setAnim('coil');
      else if (b.mode === 'run') w.setAnim('sprint');
      else if (b.mode === 'perch') w.setAnim('toll');
      else if (b.mode === 'return' && prevMode === 'emerge') w.setAnim('toll');
      else if (b.mode === 'rage') w.setAnim('rage');
      else if (w.animName === 'sprint' || w.animName === 'coil') w.setAnim(null);
    }
    w.stepAnim(dt);
    if (wardenFx.tell > 0) { wardenFx.tell -= dt; for (const m of w.glows) m.emissiveIntensity = 1.2 + 2.5 * Math.abs(Math.sin(t * 24)); }   // about to change worlds
    // hollow copies (last phase)
    bellTowerDecoys().forEach((d, i) => {
      const dc = b && wardenFx.dying <= 0 ? b.decoys.filter(x => !x.hit)[i] : null;
      d.root.visible = !!dc;
      if (dc) { d.root.position.set(dc.pos.x, 0, dc.pos.y); if (d.realm !== b.realm) d.setRealm(b.realm); }
    });
    if (wardenFx.dying > 0) {
      wardenFx.dying += dt / 1.4;
      const k = Math.min(1, wardenFx.dying);
      w.root.scale.setScalar(1 - k * 0.6); w.root.position.y = -k * 1.5; w.root.rotation.y = k * 4;
      if (k >= 1) w.root.visible = false;
    }
    let nSweep = 0;
    tickGearFx(campaign.gears, t);
    // telegraphs
    const atks = campaign.attacks;
    if (atks.length > prevAttacks && atks.some(a => a.kind === 'ring' && a.age < 0.1)) bellKick();
    prevAttacks = atks.length;
    const nAtk = atks.length, corner = b && (b.mode === 'charge' || b.mode === 'run') ? b.target : null;
    atks.forEach((a, i) => {
      if (a.kind === 'sweep') { if (tele[i]) tele[i].visible = false; sweepFor(nSweep++, a); return; }
      const m = teleFor(i), u = m.material.uniforms, mine = a.realm === S.realm;
      m.visible = true;
      u.color.value.copy(a.realm ? CYAN : AMBER);
      if (a.kind === 'ring') {
        const size = Math.max(4, (a.r + 1) * 2.2); m.scale.set(size, size, 1); m.position.set(a.ox, 0.06, a.oz); u.size.value = size;
        if (a.age < 0.85) { u.r.value = 1.2 + (a.age / 0.85) * 0.6; u.w.value = 0.15; u.fill.value = 0; u.alpha.value = (0.4 + 0.6 * Math.abs(Math.sin(a.age * 12))) * (mine ? 1 : 0.3); }
        else { u.r.value = Math.max(0.3, a.r); u.w.value = 0.8; u.fill.value = 0; u.alpha.value = (mine ? 0.9 : 0.25) * Math.max(0, 1 - (a.age - 0.85) / 3.2); }
      } else {
        m.scale.set(4.2, 4.2, 1); m.position.set(a.x, 0.06, a.z); u.size.value = 4.2;
        u.r.value = 1.8; u.w.value = a.age >= 0.85 && a.age <= 1.05 ? 3.6 : 0.12;
        u.fill.value = Math.min(1, a.age / 0.85); u.alpha.value = (mine ? 0.9 : 0.3) * (a.age > 1.05 ? Math.max(0, 1 - (a.age - 1.05) / 0.15) : 1);
      }
    });
    // the corner he is about to sprint to: a charging disc on the floor in his current colour
    if (corner) {
      const m = teleFor(nAtk), u = m.material.uniforms, k = b.mode === 'charge' ? 1 - Math.max(0, b.modeT) / TUNING.campaign.bossCharge : 1;
      m.visible = true; m.scale.set(4.2, 4.2, 1); m.position.set(corner[0], 0.06, corner[1]); u.size.value = 4.2;
      u.color.value.copy(b.realm ? CYAN : AMBER);
      u.r.value = 1.7; u.w.value = 0.14; u.fill.value = k; u.alpha.value = 0.55 + 0.45 * Math.abs(Math.sin(t * 14));
    }
    for (let i = atks.length + (corner ? 1 : 0); i < tele.length; i++) tele[i].visible = false;
    for (let i = nSweep; i < sweeps.length; i++) sweeps[i].visible = false;
  } else { for (const m of tele) m.visible = false; for (const m of sweeps) m.visible = false; for (const g of gearPool) g.visible = false; for (const d of bellTowerDecoys()) d.root.visible = false; }
}
