// The Hollow Warden rig: body, segmented halo, two lanterns on oversized chains. Parts stay separate so each can move.
// `get(name)` returns a fresh clone of a loaded model. Used by the game (sets.js) and tools/turntable.html.
//
// Motion is a pure function of time, so the afterimages can sample the exact pose from a moment ago:
//   - robe flow: vertex shader ripples the hem and tattered strips (strongest at the bottom, still at the hood)
//   - drift: slow figure-eight hover with a lean into the motion, and a slow breath (stretch)
//   - afterimages: three fading copies of the body trail behind it (ink-studio motion-fx "trail" idea)
//   - twitch: every few seconds a sudden head snap and halo stutter, then a slow return
//   - halo spins and wobbles; chains sag and sway with lag; lanterns swing and flicker
// Fight animations (w.setAnim): coil (charging a corner run), sprint (the run), toll (landing and ringing), stagger (taking a hit) and
// rage (a phase change). Each is a function of its own progress that fills a set of modifiers (squash, lean, halo spin, lantern lift,
// chain lash, glow) which the idle motion then adds to, so they blend with the drift instead of replacing it.
// Realm colours: living = amber lanterns and eyes, spirit = cyan; afterimages follow.
import * as THREE from 'three';

const HOVER = 0.7, SCALE = 1.1;
const LIVING = new THREE.Color(0xffb85b), SPIRIT = new THREE.Color(0x7de3ff);
const GHOST_LIVING = new THREE.Color(0x8a6ad8), GHOST_SPIRIT = new THREE.Color(0x5fc8f0);
const TRAIL = [0.22, 0.44, 0.66];                       // seconds behind for each afterimage

// Chains: bright polished silver so they read against the dark robe and the purple floor.
const SILVER = new THREE.Color(0xe6edf8);
function silver(o) {
  o.traverse(m => {
    if (!m.isMesh) return;
    m.material = m.material.clone(); const mat = m.material; mat.userData.keep = true;      // not recoloured by the realm
    mat.color.copy(SILVER); if (mat.map) mat.map = null; if ('vertexColors' in mat) mat.vertexColors = false;
    if (mat.emissive) { mat.emissive.set(0x3a4a6a); mat.emissiveIntensity = 1; }
    if ('metalness' in mat) { mat.metalness = 0.6; mat.roughness = 0.35; }
  });
  return o;
}
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// twitch envelope: 0..1, sharp in (40 ms) and slow out (~0.5 s), at an irregular moment in each 4.6 s window
function twitch(t) {
  const W = 4.6, k = Math.floor(t / W), at = k * W + 1.2 + hash(k) * 2.4, d = t - at;
  if (d < 0 || d > 0.6) return { e: 0, dir: 1 };
  const e = d < 0.04 ? d / 0.04 : Math.pow(1 - (d - 0.04) / 0.56, 2);
  return { e, dir: hash(k + 0.5) < 0.5 ? -1 : 1 };
}
function pose(t) {
  const tw = twitch(t);
  const x = Math.sin(t * 0.45) * 0.55, z = Math.sin(t * 0.9) * 0.25;
  const vx = Math.cos(t * 0.45) * 0.45 * 0.55;           // drift velocity, for the lean
  return {
    x, z, y: Math.sin(t * 1.6) * 0.12 + Math.sin(t * 0.53) * 0.05,
    lean: -vx * 0.35, pitch: 0.04 + Math.sin(t * 0.7) * 0.03,
    turn: Math.sin(t * 0.31) * 0.12 + tw.dir * tw.e * 0.38,
    tilt: Math.sin(t * 0.37) * 0.07 + tw.dir * tw.e * 0.12,
    breath: 1 + Math.sin(t * 1.1) * 0.035, tw: tw.e,
  };
}

// cloth flow: displace vertices by a weight (GLSL float expression of position), strongest where the weight is 1.
// Default: below the shoulders, more toward the hem. Exported for the other spirits (veils, ribbons, hems).
const HEM = 'clamp((1.9 - position.y) / 1.9, 0.0, 1.0)';
export function flowMaterial(mat, uTime, key, { weight = HEM, amp = 0.13, speed = 1 } = {}) {
  const code = `
  #include <begin_vertex>
  {
    float w = ${weight}; w = w * w;
    float a = atan(position.z, position.x);
    float tt = uTime * ${speed.toFixed(3)};
    transformed.x += sin(tt * 2.1 + position.y * 3.1 + a * 3.0) * ${amp.toFixed(3)} * w;
    transformed.z += cos(tt * 1.7 + position.y * 2.6 + a * 2.0) * ${amp.toFixed(3)} * w;
    transformed.y += sin(tt * 2.9 + a * 4.0) * ${(amp * 0.4).toFixed(3)} * w;
  }`;
  mat.onBeforeCompile = sh => { sh.uniforms.uTime = uTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', code); };
  mat.customProgramCacheKey = () => key + weight + amp + speed;
  return mat;
}

const clamp01 = k => Math.max(0, Math.min(1, k));
const ease = k => k * k * (3 - 2 * k);
const neutral = () => ({ sx: 1, sy: 1, y: 0, lean: 0, pitch: 0, halo: 0, haloScale: 1, flat: 0, lift: 0, pull: 0, back: 0, lash: 1, glow: 0, shake: 0 });
export const ANIMS = {
  coil: { dur: 0.9, fn(k, m) {                                     // hunch down, halo winds up, lanterns drawn back
    const e = ease(k);
    m.sy = 1 - 0.2 * e; m.sx = 1 + 0.1 * e; m.pitch = 0.3 * e; m.back = e; m.pull = 0.25 * e; m.halo = -k * 2; m.glow = 1.4 * e; m.lash = 1 - 0.5 * e; m.shake = 0.04 * e;
  } },
  sprint: { dur: Infinity, fn(k, m) {                              // long and low, halo flat like a blade, lanterns whipping behind
    const e = ease(clamp01(k / 0.15));
    m.sy = 1 - 0.15 * e; m.sx = 1 + 0.08 * e; m.flat = 1.1 * e; m.lash = 1 + 1.5 * e; m.glow = 0.8 * e; m.halo = k * 10;
  } },
  toll: { dur: 0.95, fn(k, m) {                                    // slam down, then both lanterns swing up and clang
    const sl = clamp01(k / 0.22), up = ease(clamp01((k - 0.22) / 0.36)), rel = ease(clamp01((k - 0.6) / 0.4)), hold = up * (1 - rel);
    m.y = -0.5 * sl * (1 - up); m.sy = 1 - 0.25 * sl * (1 - up) + 0.08 * hold; m.sx = 1 + 0.12 * sl * (1 - up);
    m.lift = hold; m.pull = hold; m.haloScale = 1 + 0.3 * hold; m.glow = 3 * Math.exp(-(((k - 0.6) / 0.08) ** 2)) + hold;
  } },
  stagger: { dur: 0.6, fn(k, m) {                                  // recoil, chains lash, halo spasms
    const d = 1 - k;
    m.pitch = -0.45 * d * d; m.lean = Math.sin(k * 30) * 0.18 * d; m.sy = 1 - 0.12 * Math.sin(Math.PI * Math.min(1, k * 2));
    m.lash = 1 + 3 * d; m.halo = Math.sin(k * 40) * 0.6 * d; m.glow = 2 * d; m.shake = 0.08 * d;
  } },
  rage: { dur: 3.0, fn(k, m) {                                     // rears up, arms (chains) thrown wide and high, halo spinning up
    const up = ease(clamp01(k / 0.15)), down = ease(clamp01((k - 0.85) / 0.15)), h = up * (1 - down);
    m.y = 0.7 * h; m.sy = 1 + 0.18 * h; m.sx = 1 - 0.08 * h; m.pitch = -0.2 * h; m.lift = h; m.pull = -0.6 * h;
    m.halo = k * 14; m.haloScale = 1 + 0.45 * h; m.glow = 3 * h + Math.sin(k * 60) * 0.4 * h; m.shake = 0.05 * h; m.lash = 1 + h;
  } },
};

export function buildWarden(get, { decoy = false } = {}) {
  const root = new THREE.Group(); root.name = 'warden';
  const rig = new THREE.Group(); rig.scale.setScalar(SCALE); root.add(rig);
  const lean = new THREE.Group(); rig.add(lean);
  const body = get('warden_body'); body.position.y = HOVER; lean.add(body);
  const uTime = { value: 0 };
  body.traverse(o => { if (o.isMesh) o.material = flowMaterial(o.material.clone(), uTime, 'warden-flow'); });
  const halo = get('warden_halo'); halo.position.set(0, HOVER + 3.15, -0.38); lean.add(halo);

  // afterimages: body geometry only, flat ghost colour, each with its own (older) flow time
  const ghosts = TRAIL.map((lag, i) => {
    const g = new THREE.Group(); g.scale.setScalar(SCALE); root.add(g);
    const inner = new THREE.Group(); g.add(inner);
    const u = { value: 0 };
    const mat = flowMaterial(new THREE.MeshBasicMaterial({ color: GHOST_LIVING, transparent: true, opacity: 0.24 - i * 0.065, depthWrite: false }), u, 'warden-ghost');
    body.traverse(o => { if (o.isMesh) { const m = new THREE.Mesh(o.geometry, mat); m.position.y = HOVER; m.renderOrder = -1; inner.add(m); } });
    return { g, inner, u, mat, lag };
  });

  // chains and lanterns
  const sides = [];
  for (const s of [-1, 1]) {
    const side = new THREE.Group(); lean.add(side);
    const links = [];
    for (let i = 0; i < 4; i++) { const l = silver(get('warden_link')); l.scale.setScalar(0.85); side.add(l); links.push(l); }
    const pivot = new THREE.Group(); side.add(pivot);
    const lantern = get('warden_lantern'); lantern.scale.setScalar(1.25); pivot.add(lantern);
    const tail = silver(get('warden_link')); tail.scale.setScalar(0.55); tail.position.set(0, -1.45, 0); tail.rotateY(Math.PI / 2); pivot.add(tail);
    sides.push({ s, links, pivot, lantern });
  }
  // emissive parts (eyes, sigil, lanterns) change with the realm and flicker
  const glows = [];
  root.traverse(o => {
    if (!o.isMesh || !o.material.emissive || !o.material.emissive.getHex() || o.material.userData.keep) return;
    o.material = o.material.clone(); glows.push(o.material);
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(1.4, 20), new THREE.MeshBasicMaterial({ color: 0x0e0816, transparent: true, opacity: 0.45, depthWrite: false }));
  shadowDisc.rotation.x = -Math.PI / 2; shadowDisc.position.y = 0.03; root.add(shadowDisc);

  const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());
  const place = (grp, inner, p, m = null) => {
    grp.position.set(p.x, p.y, p.z);
    inner.rotation.set(p.pitch, p.turn, p.lean + p.tilt);
    const sx = m ? m.sx : 1, sy = m ? m.sy : 1;
    inner.scale.set(sx / Math.sqrt(p.breath), p.breath * sy, sx / Math.sqrt(p.breath));
  };

  const w = {
    root, rig, body, halo, sides, glows, realm: 0, vel: new THREE.Vector2(), mods: neutral(), anim: null, animT: 0,
    setRealm(r) {
      w.realm = r;
      for (const m of glows) { m.color.copy(r ? SPIRIT : LIVING); m.emissive.copy(r ? SPIRIT : LIVING); }
      for (const gh of ghosts) gh.mat.color.copy(r ? GHOST_SPIRIT : GHOST_LIVING);
    },
    // Start a fight animation (restarts it); setAnim(null) returns to the idle motion. Advance with stepAnim(dt) each frame.
    setAnim(name) { w.anim = name ? ANIMS[name] ?? null : null; w.animT = 0; w.animName = w.anim ? name : ''; if (!w.anim) w.mods = neutral(); },
    stepAnim(dt) {
      if (!w.anim) return;
      w.animT += dt;
      const dur = w.anim.dur, k = Number.isFinite(dur) ? clamp01(w.animT / dur) : w.animT;
      w.mods = neutral(); w.anim.fn(k, w.mods);
      if (Number.isFinite(dur) && w.animT >= dur) w.setAnim(null);
    },
    tick(t) {
      const p = pose(t), v = w.vel, m = w.mods;
      p.x += Math.sin(t * 90) * m.shake; p.z += Math.cos(t * 77) * m.shake; p.y += m.y; p.lean += m.lean; p.pitch += m.pitch;
      p.lean -= THREE.MathUtils.clamp(v.x * 0.045, -0.5, 0.5); p.pitch += THREE.MathUtils.clamp(v.y * 0.04, -0.4, 0.4);   // lean into the move
      uTime.value = t;
      place(rig, lean, p, m);                                         // chains and halo ride on the lean group
      halo.rotation.z = t * 0.45 + p.tw * 1.4 + m.halo;                       // stutters forward on a twitch
      halo.rotation.x = Math.sin(t * 0.8) * 0.14 + m.flat;
      halo.scale.setScalar((1 + Math.sin(t * 2.0) * 0.04 + p.tw * 0.08) * m.haloScale);
      for (const gh of ghosts) {
        place(gh.g, gh.inner, pose(t - gh.lag)); gh.u.value = t - gh.lag;
        gh.g.position.x -= THREE.MathUtils.clamp(v.x * gh.lag * 0.5, -3, 3); gh.g.position.z -= THREE.MathUtils.clamp(v.y * gh.lag * 0.5, -3, 3);   // afterimages stream behind a sprint
      }
      for (const { s, links, pivot, lantern } of sides) {
        // chain: shoulder -> sagging control point (sways with lag) -> lantern hook
        const sway = Math.sin(t * 1.3 + s * 0.9 - 0.4) * 0.22 * m.lash;
        curve.v0.set(s * 0.7, HOVER + 2.75, -0.1);
        const tx = THREE.MathUtils.clamp(v.x * 0.12, -1.5, 1.5), tz = THREE.MathUtils.clamp(v.y * 0.12, -1.5, 1.5);   // chains trail behind a sprint
        curve.v1.set(s * (1.7 + sway * 0.4) * (1 - m.pull * 0.5) - tx * 0.5, HOVER + 1.7 + Math.sin(t * 1.9 + s) * 0.12 + m.lift * 1.0, 0.05 + sway - m.back * 0.4 - tz * 0.5);
        curve.v2.set(s * (2.35 + Math.sin(t * 0.8 + s) * 0.08 - m.pull * 1.9) - tx, HOVER + 2.0 + Math.sin(t * 1.3 + s * 2) * 0.1 + m.lift * 1.8, 0.15 + sway * 0.6 - m.back * 0.8 - tz);
        links.forEach((l, i) => {
          const u = (i + 0.5) / links.length;
          l.position.copy(curve.getPoint(u));
          l.quaternion.setFromUnitVectors(up, curve.getTangent(u, tmp).normalize());
          if (i % 2) l.rotateY(Math.PI / 2);
        });
        pivot.position.copy(curve.v2);
        pivot.rotation.set(Math.sin(t * 1.5 + s) * 0.18 * m.lash, 0, Math.sin(t * 1.2 + s * 0.7 - 0.6) * 0.22 * s * m.lash);
        lantern.rotation.y = Math.sin(t * 0.9 + s) * 0.5;
      }
      const fl = 0.85 + 0.15 * Math.sin(t * 13.0) * Math.sin(t * 7.3) + p.tw * 0.6;  // flicker, flares on a twitch
      for (const g of glows) g.emissiveIntensity = fl + m.glow;
    },
  };
  if (decoy) {                                                   // a hollow copy: see-through, no afterimages, no shadow
    for (const gh of ghosts) gh.g.visible = false;
    shadowDisc.visible = false;
    root.traverse(o => { if (o.isMesh && o.material && o !== shadowDisc) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.4; o.material.depthWrite = false; } });
    glows.length = 0;                                            // the materials were cloned: re-collect the ones that follow the realm
    root.traverse(o => { if (o.isMesh && o.material.emissive && o.material.emissive.getHex() && !o.material.userData.keep) glows.push(o.material); });
    root.visible = false;
  }
  w.setRealm(0);
  w.tick(0);
  return w;
}
