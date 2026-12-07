# Overtime (daily challenge)

Replaces the old endless Overtime. Night Shift and Quick Shift are unchanged.

## Rules in code
- `src/ot/config.js`: ten challenge definitions, round and break timing (3 x 3600 ticks, 2 x 180 tick breaks), UTC daily rotation from `LAUNCH_DATE`, definition hash.
- `src/ot/director.js`: per-tick spawn policy, round and break phases, soul/ward/budget logic, input log and run hash.
- `src/ot/hunter.js`: Ghost Hunt ranged behaviour. `src/ot/score.js`: ranking tuples and comparator. `src/ot/replay.js`: deterministic replay.
- `src/ot/service.js`: the service contract (getDaily, startRun, submitRun, getLeaderboard, getPersonalBest, getRunStatus), implemented locally on localStorage.
- `src/ot/ui.js`: brief, board and results screens. QA: `?ot=<challenge id>` starts a challenge, `window.__GS.overtime` exposes state, config and replay.

## Service contract
`startRun(def, key)` returns `{ runId, definition }`; `submitRun(runId, log, result)` returns `{ rank, newBest, verified }`. The local
implementation verifies nothing (`verification: 'local'`). A server must replay the log through the same definition and compare tuple and hash.

## Not done
- Reddit adapter: written in `reddit/` (see `reddit/DEVELOPMENT.md`) and tested against mocks (RD-02..11, RD-14 in `tests/reddit.spec.js`). It has never run on Devvit or Reddit; RD-01, RD-12, RD-13 and RD-15 are untested.
- Server replay (post-MVP). Reddit results are plausibility-checked from submitted events, never labelled verified, and are not cheat-proof; see `reddit/DEVELOPMENT.md`. The local board is per browser and unverified.
- Enemy portal routing in the Overtime stages.
- `LAUNCH_DATE` (2026-12-07) is a placeholder until the real launch date is chosen.

## Interpretation choices
One Foot in the Grave is a single-heart run; Night Watch uses the Last Ward stage; existing item stats are used for the Tools loadout;
a hit resets the combo; the old Overtime intro scene is not played.

## Balance
See `tools/sim/OVERTIME_BALANCE.md`; run `node tools/sim/ot.mjs --challenge all --players 100 --seed 11`.
