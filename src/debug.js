// Test and tooling hooks: window.__GS, used by the Playwright specs, the headless bot (tools/sim) and the README clip
// recorder. Nothing in the game reads it. The loop-owned pieces (manual stepping, draw stats) are passed in by main.js.
import * as redditFx from './ot/reddit_fx.js';
import { useService } from './ot/platform.js';
import * as THREE from 'three';
import { scene } from './render.js';
import { S, world } from './state.js';
import { TUNING } from './tuning.js';
import { DASH_DISTANCE, ARENA_X, ARENA_Z } from './config.js';
import { spawnEnemy, spawnProjectile, removeEnemy } from './entities.js';
import { startGame, restartRun, finish, cross, dismissTip, setNextSeed } from './game.js';
import { TIP_IDS } from './tips.js';
import { campaign, chooseRelic, loadLevel, retryLevel, snapshot as campaignSnap } from './campaign.js';
import { director } from './director.js';
import { ot, activeShrine, statsNow, leaveOvertime, dashDistMul } from './ot/director.js';
import * as otConfig from './ot/config.js';
import * as otScore from './ot/score.js';
import { service as otService } from './ot/service.js';
import { replayRun } from './ot/replay.js';
import { setTier, currentTier, TIERS } from './difficulty.js';
import { loadBest, saveBest } from './progress.js';
import { loot, ITEM_ORDER, useItem, grant, addPickup, dropFrom, nearestPickup, pickupName } from './loot.js';
import { openBag, closeBag } from './inventory.js';
import { showSet, setWardState, bellTowerWarden, previewSpirit } from './sets.js';
import { vfxStats } from './vfx.js';
import { setStage, blocked, planDash } from './stage.js';
import { LEVELS, CATACOMB_WALLS, WARD_SPOTS } from './levels/registry.js';
import { LEVEL1 } from './levels/level1.js';
import { cutsceneInfo, forceEndCutscene, seekCutscene, setCutscenesOn } from './cutscene.js';
import { storyInfo, playScene, playLines, advanceStory, skipScene, setStoryOn } from './story.js';
import { showTitle, openModeSelect, move as msMove, confirm as msConfirm, selectedMode, MODES } from './modeselect.js';
import { setOverlay, worldToScreen } from './hud.js';
import { Sfx } from './sfx.js';
import { clock, createStepper } from './sim/clock.js';
import { createRng, seedRun } from './sim/rng.js';
import { on, history } from './sim/events.js';

export function installTestHooks({ stepManual, stepSim, frameStats }) {
  window.__GS = {
    // state
    S, scene, director, ot, campaign, loot, TUNING,
    get enemies() { return world.enemies; }, get projectiles() { return world.projectiles; },
    campaignSnap, vfxStats, frameStats,
    // stepping: stepSim = simulation only (fast); stepManual = simulation + render (screenshots)
    stepSim, stepManual, setNextSeed,
    sim: { createStepper, createRng, seedRun, tick: () => clock.tick },
    events: { history, on },
    // flow
    startGame, restartRun, finish, cross, dismissTip,
    // mark tutorial tips as already seen: by default the orientation ones (intro, cross, wisp); 'all' adds the spirit sightings
    skipTips: (which = ['intro', 'cross', 'wisp']) => (which === 'all' ? TIP_IDS : which).forEach(id => S.notes.add(id)),
    setTier, currentTier, TIERS,
    chooseRelic, loadLevel, retryLevel,
    progress: { loadBest, saveBest },
    // items
    ITEM_ORDER, useItem, grant, addPickup, dropFrom, nearestPickup, pickupName, openBag, closeBag,
    // levels and sets
    LEVELS, LEVEL1, setStage, blocked, showSet, setWardState, bellTowerWarden, previewSpirit,
    DASH_DISTANCE, ARENA_X, ARENA_Z,
    toScreen: (x, z) => worldToScreen(x, 0.9, z),
    // narrative
    cutscene: { info: cutsceneInfo, end: forceEndCutscene, seek: seekCutscene, setOn: setCutscenesOn },
    story: { play: playScene, playLines, advance: advanceStory, skip: skipScene, info: storyInfo, setOn: setStoryOn },
    // menus
    modeSelect: { open: openModeSelect, move: msMove, confirm: msConfirm, selected: () => selectedMode().id, MODES, showTitle },
    sfx: Sfx,
    // deterministic-test helpers: place an active (already-spawned) enemy / projectile at exact coordinates
    spawnEnemy,
    addEnemy: (x, z, realm, wisp = false, kind) => { const e = spawnEnemy({ wisp, kind, realm, pos: new THREE.Vector2(x, z) }); e.spawn = 0; return e; },
    addProjectile: (x, z, dx, dz, realm) => spawnProjectile(new THREE.Vector2(x, z), new THREE.Vector2(dx, dz), realm),
    clearEnemies: () => [...world.enemies].forEach(removeEnemy),
    removeEnemies: pred => [...world.enemies].filter(pred).forEach(removeEnemy),
    // Overtime (src/ot): definitions, ranking, the local daily service, and the deterministic replay
    overtime: { redditFx, useService, stage: () => LEVELS.find(l => l.id === ot.def?.stageId) || null, distMul: () => dashDistMul(), state: ot, config: otConfig, score: otScore, service: otService, activeShrine, stats: statsNow, leave: leaveOvertime, replay: (def, log, o) => replayRun(def, log, { stepSim, ...o }) },
    // headless bot (tools/sim): level data, wall test, and a retry that also clears the results panel
    bot: { LEVELS, CATACOMB_WALLS, WARD_SPOTS, blocked, planDash, retry: () => { setOverlay(null); return retryLevel(); } },
  };
}
