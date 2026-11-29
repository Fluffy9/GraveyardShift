// Night Shift run state, shared by the flow core (../campaign.js) and the level-kind modules beside this file.
import { S } from '../state.js';
import { LEVELS } from '../levels/registry.js';

export const campaign = {
  on: false, index: 0, relics: [], phase: 'play', entry: null, level: null, t: 0, pending: null,
  armed: false, holding: false, wards: [], wave: 0, waveN: 0, queued: 0, wait: 0, spawned: 0,
  souls: { carried: 0, banked: 0, orbs: [], lock: 0 },
  boss: null, attacks: [], props: null, gears: [], gearCd: 0,
};

// The level being played (the registry entry, not a copy).
export const level = () => LEVELS[campaign.index];

// The one "can this hurt you right now" rule every campaign hazard uses: not dashing, not in i-frames, and
// (when the hazard belongs to a world) standing in that world. A dash through anything is always safe.
export const exposed = realm => (realm == null || S.realm === realm) && S.invuln <= 0 && S.dashRemaining <= 0;
