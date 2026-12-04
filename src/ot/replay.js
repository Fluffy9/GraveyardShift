// Deterministic replay of a recorded run: feed the logged inputs back tick by tick through the real simulation (no rendering).
// This is what a server (or the QA suite) uses to check a claimed result: same definition + same log must give the same tuple and hash.
import { S } from '../state.js';
import { startGame, cross } from '../game.js';
import { ot } from './director.js';
import { useItem } from '../loot.js';

export function replayRun(def, log, { stepSim, maxTicks = 12000 } = {}) {
  ot.replay = true;
  try {
    startGame({ mode: 'overtime', def });
    let i = 0;
    for (let n = 0; n < maxTicks && S.state === 'playing' && ot.phase !== 'done'; n++) {
      while (i < log.length && log[i][0] <= ot.n) {
        const [, type, a, b] = log[i++];
        if (type === 'm') S.botInput = { x: a, y: b };
        else if (type === 'd') { S.facing.set(a, b); cross(); }
        else if (type === 'i') useItem(a);
      }
      stepSim(1 / 60, 1);
    }
    return ot.result ? { ...ot.result } : null;
  } finally { S.botInput = null; ot.replay = false; }
}
