// Overtime: the ten daily challenges (BUILD SPEC v0.6), their validation, the UTC rotation and the run seed.
// Everything marked P in the spec is a proposed default and lives HERE (never inline in the director), so balance passes only edit this file.
// Pure data + pure functions: no DOM, no three.js, so a server or a headless replay can import it unchanged.
export const OT_VERSION = 1;                  // bump when any rule below changes: a new version is a separate board
export const LAUNCH_DATE = '2026-12-07';      // UTC; placeholder until the owner confirms the launch date (spec, open decisions)
export const TICKS_PER_SEC = 60;
export const ROUND_TICKS = 3600, BREAK_TICKS = 180, ROUNDS = 3;
export const PRACTICE_ROUND_TICKS = 900;      // practice: 3 x 15 s, unranked
export const STD = Object.freeze({
  speedMul: [0.95, 1.05, 1.15],               // x unmodified base chaser speed, applied once at spawn
  waveEvery: [8, 7, 6],                       // seconds between waves, per round (first wave at t = 0)
  cap: 65, capOvercharged: 110,               // strict active-enemy caps, checked before every spawn
  windup: 0.45, minDist: 3,                   // visible spawn windup (s); legal anchors are at least this far from the player (m)
  hearts: 3,
});
// The ranked bank/ward constants (spec section 04)
export const SOUL = Object.freeze({ pursuitPer: 0.015, pursuitCap: 30, pickup: 0.9, bank: 1.3, scatterLock: 1.2, deliveryEvery: 15,
  // High Stakes deposit multipliers in QUARTER-points per soul: 1-4 x1, 5-9 x1.25, 10-14 x1.5, 15+ x2 (integers, no float ties)
  tiers: Object.freeze([[15, 8], [10, 6], [5, 5], [1, 4]]) });
// Special Delivery shrines in play order: NW -> SE -> NE -> SW, at the arena quadrants
export const DELIVERY_SPOTS = Object.freeze([[-6.5, -4.5], [6.5, 4.5], [6.5, -4.5], [-6.5, 4.5]]);
export const WARD = Object.freeze({ dps: 4 });          // HP/s per attacking ghost; pillars have T.campaign.wardHp (100) and are never repaired

// Ghost Hunt (Catacombs): ranged cap / melee cap, retreat speed as a share of player walk speed, shot interval, windup, shot speed share
export const HUNT = Object.freeze({
  rangedCap: [3, 4, 5], meleeCap: [0, 2, 3], rangedAsk: [4, 5, 6], meleeAsk: [2, 3, 3],
  retreat: [0.70, 0.75, 0.80], interval: [2.5, 2.2, 1.9], windup: 0.35, shotSpeed: [0.78, 0.91, 1.04],
  retreatBelow: 4.9, holdBelow: 7.1, fireRange: 8.5, approach: 3.0, shotLife: 4, lingerAfterBlock: 0.5,
});
// Running on Empty: 3 formations of 6 per round, at 0 / 20 / 40 s
export const BUDGET = Object.freeze({ dashes: 8, formationAt: [0, 20, 40], size: 6, cols: 3, gap: 1.3 });

const hearts1 = { hearts: 1 };
// objective kinds: survive (combo score), budget, wards, souls
const DEFS = [
  { id: 'chain_reaction',   day: 1,  stage: 'old_churchyard',    objective: { kind: 'survive' }, score: 'chain',  wave: [3, 5, 6] },
  { id: 'outrun_the_dead',  day: 2,  stage: 'forgotten_gardens', objective: { kind: 'survive' }, score: 'outrun', wave: [3, 4, 5], pursuit: 'walk' },
  { id: 'ghost_hunt',       day: 3,  stage: 'catacombs',         objective: { kind: 'survive' }, score: 'hunt',   hunt: true },
  { id: 'tools_of_the_trade', day: 4, stage: 'last_ward',        objective: { kind: 'wards' },   score: 'wards',  wave: [4, 5, 7], loadout: { lure_brass: 2, spellbook: 1, bellstone: 1 } },
  { id: 'high_stakes',      day: 5,  stage: 'hollow_grounds',    objective: { kind: 'souls', shrine: 'center' },   score: 'stakes',   wave: [3, 5, 6] },
  { id: 'running_on_empty', day: 6,  stage: 'old_churchyard',    objective: { kind: 'budget' },  score: 'budget', budget: true },
  { id: 'night_watch',      day: 7,  stage: 'last_ward',         objective: { kind: 'wards' },   score: 'wards',  wave: [4, 5, 7] },
  { id: 'overcharged',      day: 8,  stage: 'old_churchyard',    objective: { kind: 'survive' }, score: 'chain',  wave: [6, 8, 10], cap: STD.capOvercharged, dash: { cooldownMul: 0.35 / 0.8, distMul: 1.45 } },
  { id: 'special_delivery', day: 9,  stage: 'hollow_grounds',    objective: { kind: 'souls', shrine: 'rotate' },   score: 'delivery', wave: [3, 5, 6] },
  { id: 'one_foot_in_the_grave', day: 10, stage: 'old_churchyard', objective: { kind: 'survive' }, score: 'foot', wave: [2, 3, 4], ...hearts1, melee: true },
];
export const CHALLENGE_IDS = DEFS.map(d => d.id);

// Ranking tuples (spec section 05): ordered, descending, never packed into one number. The comparator lives in score.js.
export const SCORE_POLICIES = Object.freeze({
  chain:    ['score', 'bestChain', 'kills'],
  foot:     ['score', 'kills', 'hp'],
  hunt:     ['kills', 'score', 'hp'],
  budget:   ['kills', 'unusedDashes', 'score'],
  wards:    ['wardMilli', 'score'],
  stakes:   ['weighted', 'banked', 'hp'],
  delivery: ['banked', 'hp', 'score'],
  outrun:   ['score', 'kills', 'hp'],
});

// ---------- hash, seed, rotation ----------
export function fnv(str, h = 0x811c9dc5) {
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
export const dayNumber = date => Math.floor(Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10)) / 86400000);
export const utcDate = (ms = Date.now()) => new Date(ms).toISOString().slice(0, 10);
export const dayIndex = (date, launch = LAUNCH_DATE) => (((dayNumber(date) - dayNumber(launch)) % CHALLENGE_IDS.length) + CHALLENGE_IDS.length) % CHALLENGE_IDS.length;
export const dailySeed = (date, version = OT_VERSION) => (fnv(`gs-overtime:${version}:${date}`) ^ 0x6d2b79f5) >>> 0;

// ---------- definitions ----------
// A definition is the schema in spec section 06: id, version, stageId, seed, roundTicks, breakTicks, loadout, roundOverrides[3],
// spawnPolicy, objective, scorePolicy. It is built from a roster entry and is frozen (immutable once a run pins it).
const pick3 = (a, i) => (Array.isArray(a) ? a[i] : a);
export function buildDefinition(id, { seed, date = null, practice = false } = {}) {
  const d = DEFS.find(x => x.id === id);
  if (!d) throw new Error(`unknown challenge ${id}`);
  const overrides = [0, 1, 2].map(r => {
    const o = { speedMul: STD.speedMul[r], waveEverySec: STD.waveEvery[r] };
    if (d.wave) o.wave = d.wave[r];
    if (d.hunt) Object.assign(o, { rangedCap: HUNT.rangedCap[r], meleeCap: HUNT.meleeCap[r], rangedAsk: HUNT.rangedAsk[r], meleeAsk: HUNT.meleeAsk[r],
      retreat: HUNT.retreat[r], shotInterval: HUNT.interval[r], shotSpeed: HUNT.shotSpeed[r] });
    if (d.pursuit === 'walk') o.pursuitSpeed = 'walk';
    return o;
  });
  const def = {
    id, version: OT_VERSION, date, stageId: d.stage, seed: (seed ?? dailySeed(date || LAUNCH_DATE)) >>> 0,
    roundTicks: practice ? PRACTICE_ROUND_TICKS : ROUND_TICKS, breakTicks: BREAK_TICKS, practice,
    hearts: d.hearts ?? STD.hearts, loadout: { ...(d.loadout || {}) },
    roundOverrides: overrides,
    spawnPolicy: { cap: d.cap ?? STD.cap, windup: STD.windup, minDist: STD.minDist, melee: !!d.melee, formations: !!d.budget, hunt: !!d.hunt },
    objective: { ...d.objective, ...(d.budget ? { dashes: BUDGET.dashes } : {}), ...(d.objective.shrine === 'rotate' ? { every: practice ? DELIVERY_EVERY_PRACTICE : SOUL.deliveryEvery } : {}) },
    scorePolicy: d.score, dash: d.dash ? { ...d.dash } : null,
  };
  validate(def);
  def.hash = fnv(JSON.stringify(def)).toString(16).padStart(8, '0');
  return Object.freeze(def);
}
export const DELIVERY_EVERY_PRACTICE = 3.75;
const STAGES = ['old_churchyard', 'forgotten_gardens', 'catacombs', 'last_ward', 'hollow_grounds'];
const KIND_STAGE = { wards: ['last_ward'], souls: ['hollow_grounds'] };
export function validate(def) {
  const bad = m => { throw new Error(`invalid overtime definition ${def.id}: ${m}`); };
  if (!STAGES.includes(def.stageId)) bad(`stage ${def.stageId}`);
  const legal = KIND_STAGE[def.objective.kind];
  if (legal && !legal.includes(def.stageId)) bad(`objective ${def.objective.kind} on ${def.stageId}`);
  if (!(def.roundTicks > 0) || !(def.breakTicks > 0)) bad('timings');
  if (!(def.spawnPolicy.cap > 0) || !(def.spawnPolicy.windup > 0)) bad('caps');
  if (def.roundOverrides.length !== ROUNDS) bad('rounds');
  if (!SCORE_POLICIES[def.scorePolicy]) bad(`score policy ${def.scorePolicy}`);
  for (const k of Object.keys(def.loadout)) if (!['lure_paper', 'lure_brass', 'lure_spirit', 'spellbook', 'bellstone'].includes(k)) bad(`loadout ${k}`);
  for (const o of def.roundOverrides) if (!(o.speedMul > 0) || !(o.waveEverySec > 0)) bad('round override');
  return def;
}
// The challenge for a UTC date (server-chosen in the real service; this is the pure rule).
export function dailyFor(date) {
  const id = CHALLENGE_IDS[dayIndex(date)];
  return buildDefinition(id, { seed: dailySeed(date), date });
}
export const challengeEntry = id => DEFS.find(d => d.id === id);
