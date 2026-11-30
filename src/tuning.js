// All gameplay tuning in one place (pure data, no DOM). Values are the LIVE game's numbers, not the
// BUILD_SPEC proposal table: the live feel wins. tests/constants.js is the regression oracle (SIM-01).
const BASE_DEF = Object.freeze({
  arena: Object.freeze({ x: 10.2, z: 8.0, playerPad: 0.6, enemyPad: 0.4 }),
  run: Object.freeze({ totalTime: 180, startSpawnClock: 2.5, startGhosts: 3 }),
  player: Object.freeze({ speed: 6.5, maxHp: 3, startPos: Object.freeze([0, 6.5]), hitInvuln: 1.1, minStickMag: 0.35, bubbleInvuln: 0.8 }),
  dash: Object.freeze({
    distance: 5.2, duration: 0.18, cooldown: 0.8,
    hitRadius: 0.85,          // swept-segment hit radius (also used for the dash-target preview)
    refundPerKill: 0.18, cooldownFloor: 0.12,
    invulnPad: 0.12,          // invulnerability lasts duration + pad
    landGrace: 0.9,           // extra invulnerability when the dash had to land somewhere other than where it was aimed (beside a solid)
    aimRangePad: 0.6, aimCone: 0.6,   // touch aim assist
  }),
  combo: Object.freeze({ window: 3, baseScore: 100 }),
  enemy: Object.freeze({
    spawnWindup: 0.8, spawnMinDist: 5.5, contactRadius: 0.8, contactKnockback: 1.2,
    inactiveDrift: 0.25,      // other-realm ghosts still drift toward the player (kept on purpose)
    wandererSpeed: 1.6, wandererSpeedPerSec: 1 / 100,
    wispSpeed: 1.1, wispKeepMin: 5, wispKeepMax: 7, wispShootInterval: 2.5, wispChargeWindow: 0.5,
    separation: 0.9,
    // pinned chasers (obstacle levels): sidestep after a per-ghost delay of minDelay..minDelay+spread seconds
    detour: Object.freeze({ minDelay: 0.3, spread: 5, time: 1.3, angle: 1.35, pinned: 0.25 }),
  }),
  projectile: Object.freeze({ speed: 4.5, life: 5, hitRadius: 0.55 }),
  // Night Shift (authored levels): new values from BUILD_SPEC v0.2, nothing in the live game to keep
  night: Object.freeze({ intermission: 5, spawnMinDist: 3 }),
  // Campaign v0.4 provisional defaults (P). Live dash/HP numbers stay above.
  // New spirits (campaign). Speeds are m/s; times are seconds.
  spirits: Object.freeze({
    moth: Object.freeze({ speed: 2.5, zig: 1.4, zigFreq: 4.5 }),
    bell: Object.freeze({ speed: 0.9, keepMin: 3.2, keepMax: 5.0, interval: 3.6, windup: 0.8, waveSpeed: 4.5, waveMax: 4.2, band: 0.4 }),
    bloom: Object.freeze({ interval: 3.2, windup: 0.6, shots: 3, spread: 0.32, creep: 0.15 }),
    choir: Object.freeze({ speed: 0.85, shield: 1, shieldPoints: 50 }),
  }),
  campaign: Object.freeze({
    portalAperture: 2.5,
    exitRadius: 1.3,
    relicWatch: 0.8,
    relicKey: 1.25,
    soulPickup: 0.9,
    soulSpeed: 0.15,
    soulSpeedCap: 15,
    soulScatterLock: 1.2,
    shrineRadius: 1.3,
    soulGoal: 25,
    soulScore: 150,
    soulCap: 32,
    wardHp: 100,
    wardBonus: 500,
    wardAttack: 0.65,
    bossHp: 12,
    bossRadius: 1.35,
    bossScore: 250,
    // Warden movement: a fixed clockwise patrol loop; every Nth attack he charges, sprints to the next corner (fixed order) and rings from there.
    bossRoute: Object.freeze([[-4, -2], [0, -3.2], [4, -2], [4, 1.5], [0, 2.8], [-4, 1.5]]),
    bossCorners: Object.freeze([[8.2, -5.0], [8.2, 5.8], [-8.2, 5.8], [-8.2, -5.0]]),
    bossSpeed: Object.freeze([1.5, 1.8, 2.2]),          // patrol m/s by phase
    bossCornerEvery: Object.freeze([4, 3, 2]),          // attacks between corner runs, by phase
    bossCharge: 0.9, bossRunSpeed: 15, bossReturnSpeed: 6,
    bossPerch: Object.freeze([2.8, 2.5, 2.2]),          // seconds at the corner, by phase
    bossPerchRing: 0.5,                                 // corner ring fires this long after he lands
    // phase 2 and 3: at a perch he also sweeps both lanterns round like a blade (aimed at you first), and in phase 3 he flips worlds
    // on a timer (with a tell) and leaves two hollow copies at other corners that ring too but cannot be hurt
    sweepSpeed: Object.freeze([0, 1.0, 1.4]), sweepLen: 14, sweepHalf: 0.6, sweepDelay: 0.85, sweepLife: 3.4, sweepAfter: 0.4,
    // falling gears (Bell Tower): a gear drops where the floor is marked, hurts you in either world unless you dash through, and crushes any ghost under it
    gear: Object.freeze({ radius: 1.35, fall: 1.0, linger: 0.8, every: Object.freeze([5, 3.4, 2.4]), awayEvery: 1.1, near: 0.65 }),
    // a phase change ends with him flying through the camera and leaving: gears and ghosts fill the gap, then he climbs out of a floor portal (far from you)
    bossFlyout: 0.8, bossAway: Object.freeze([0, 5, 6]), bossPortal: 1.3, bossEmerge: 0.9,
    bossPortals: Object.freeze([[-5, -2], [5, -2], [0, -3.4], [0, 1.5], [-6, 2.5], [6, 2.5]]), awayGhosts: 3,
    bossFlip: 5, bossFlipTell: 0.8, decoyPenalty: 1.6,
    // Warden attacks, called every bossAttackCd s (by phase) while he walks his loop. A ring shows a 0.85 s tell, then
    // expands at speed m/s; a strike slams where you stood, live from the same tell until strike.end, radius strike.r.
    bossAttackCd: Object.freeze([3.4, 2.8, 2.2]), bossFirstAttack: 2,
    ring: Object.freeze({ tell: 0.85, speed: 6, life: 4.6 }),
    strike: Object.freeze({ end: 1.05, r: 1.8, life: 1.2 }),
    bossStartAdds: 4, bossAddCap: 4,                    // ghosts at the start of the fight; most he keeps around (x tier count, x bossAdds)
    bossRage: 1.2,                                      // the phase-change hold when there is no bark to wait for
    bossEmergeCd: 1.5, bossEmergeGrace: 0.6,            // after climbing out: seconds to his next attack, and your i-frames
    // Hollow Grounds arrivals: the first after `first` s, then every max(gapMin, gap - gapDrop * t) s (/ tier count);
    // pairs after pairsAfter s; from mothsAfter s each arrival is a Lantern Moth with mothChance
    soulSpawn: Object.freeze({ first: 2, gap: 2.2, gapDrop: 0.012, gapMin: 0.7, pairsAfter: 25, mothsAfter: 20, mothChance: 0.3 }),
    // The Last Ward: n raiders per wave (x tier count), arriving in groups of `size`, `intra` s apart in a group and `gap` s
    // between groups; speed m/s and pillar damage per second. A raider winds up wardWindup s at a pillar before it bites.
    wardWaves: Object.freeze([
      Object.freeze({ n: 12, size: 4, gap: 2.5, intra: 0.18, speed: 1.3, dps: 5 }),
      Object.freeze({ n: 20, size: 5, gap: 1.8, intra: 0.18, speed: 1.5, dps: 6 }),
      Object.freeze({ n: 30, size: 6, gap: 1.8, intra: 0.18, speed: 1.7, dps: 7 }),
      Object.freeze({ n: 38, size: 6, gap: 1.6, intra: 0.18, speed: 1.85, dps: 8 }),
      Object.freeze({ n: 46, size: 7, gap: 1.5, intra: 0.16, speed: 2.0, dps: 9 }),
    ]),
    wardWindup: 0.45, wardFirst: 0.4,
    unstick: 1.5,
  }),
  // multipliers set by the active difficulty tier (all 1 at the default tier)
  difficulty: Object.freeze({ tier: 3, count: 1, wardDps: 1, wardSpeed: 1, bossCd: 1, loot: 1, bossAdds: 1, ring: 1, gears: 1 }),
  // found items and world pickups (src/loot.js). Drops come from banished ghosts in Night Shift, rolled on their own rng stream.
  items: Object.freeze({
    cap: 3,                                                  // items in the bag, all kinds together
    pickupLife: 14, pickupFade: 3, pickupRadius: 0.85,
    pickupLabel: 2.6,                                         // metres: show the ground item's name when this close
    drop: Object.freeze({ base: 0.03, pity: 0.006,           // chance per banish = (base + pity) x tier loot; pity grows on every miss
      weights: Object.freeze({ heart: 3, shield: 2, hourglass: 2, magnet: 2, parcel: 6, swift: 0 }),
      parcel: Object.freeze({ lure_paper: 5, lure_brass: 3, lure_spirit: 1, spellbook: 2, bellstone: 1.5 }) }),
    hourglass: Object.freeze({ time: 3 }),                   // seconds the active realm's ghosts and shots stand still
    swift: Object.freeze({ time: 12, dist: 1.35, cd: 0.6 }),     // Fleet Foot (hard tiers): the dash goes further and recharges faster for this long
    magnet: Object.freeze({ time: 4, speed: 9 }),            // seconds loose souls fly to you
    lure: Object.freeze({ maxActive: 2, contact: 0.7, dps: 1, offset: 0.9,   // hp is in ghost-seconds of biting; range is how far ghosts notice it
      lure_paper: Object.freeze({ hp: 3, range: 8 }), lure_brass: Object.freeze({ hp: 8, range: 11 }), lure_spirit: Object.freeze({ hp: 16, range: 14 }) }),
    spellbook: Object.freeze({ life: 9, interval: 1.7, radius: 5.6, push: 3.2, stun: 0.9 }),
    bellstone: Object.freeze({ radius: 8.5, push: 4.5, stun: 0.9, life: 1.6 }),
  }),
  hitStop: Object.freeze({ duration: 0.05, timeScale: 0.08 }),
  // endless-mode pacing (kit's first-level script)
  pacing: Object.freeze({
    cap: t => (t < 30 ? 5 : t < 60 ? 8 : t < 105 ? 11 : t < 180 ? 14 : Math.min(18, 14 + Math.floor((t - 180) / 90))),
    interval: t => Math.max(0.8, t < 30 ? 3.2 : t < 105 ? 2.6 - t / 130 : t < 150 ? 1.4 : t < 300 ? 0.95 : 0.85),
    groupAfter: 25, groupChance: 0.33, wispAfter: 60, wispChance: 0.27, bigGroupAfter: 70,
  }),
});

// Difficulty tiers (src/difficulty.js) rewrite TUNING in place, so BASE keeps the untouched live numbers and TUNING is the
// working copy every module reads. At the default tier TUNING equals BASE exactly (tests/constants.js is the oracle).
const clone = o => (Array.isArray(o) ? [...o] : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'function' ? v : clone(v)])) : o);
export const BASE = BASE_DEF;
export const TUNING = clone(BASE_DEF);
export function resetTuning() {
  const walk = (dst, src) => { for (const k of Object.keys(src)) { if (Array.isArray(src[k])) dst[k] = [...src[k]]; else if (src[k] && typeof src[k] === 'object') walk(dst[k], src[k]); else dst[k] = src[k]; } };
  walk(TUNING, BASE_DEF);
}
