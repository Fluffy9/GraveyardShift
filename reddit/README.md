# Graveyard Shift on Reddit (Devvit Web)

Status: application logic is written and tested against mocks. **Nothing here has run on Devvit or Reddit.**

## Layout
- `core/` platform-independent server logic (spec section 09): `service.js` (getDaily, startRun, submitRun, getLeaderboard, getPersonalBest, getRunStatus), `publish.js` (daily post: definition, lease, marker lookup, binding), `verify.js` (validation and the replay hook), `sortkey.js` (lossless leaderboard ordering key), `cleanup.js`, `memory-store.js` (test store with fault injection).
- `server/` Devvit glue: `index.js` (routes), `devvitStore.js` (Redis adapter), `platform.js` (post creation and marker lookup). Written from the `@devvit/web@0.15.6` type definitions; the docs site was not reachable when this was written, so every name below is unconfirmed.
- `devvit.json` app config (post entrypoint, server, daily scheduler task, moderator menu item). Field names are from memory of the schema plus the SDK's own examples; validate with the Devvit CLI.
- Client: the normal game build, with `src/ot/remote.js` as its service (`window.__GS_PLATFORM = 'reddit'` or `?platform=reddit`). `./build.sh` here copies `dist/` into `client/` (not run on Devvit).

## Leaderboard integrity (MVP scope)
Plausibility validation with authenticated, single-use submissions. It resists basic score manipulation and is **not cheat-proof**; a pass is "plausible", never "verified" (players just see "SCORE RECORDED", or "SCORE UNDER REVIEW" while a run is quarantined; the caveat lives in these docs, not the game).
- **The server computes the score.** The client sends the input log plus gameplay events (`k` banish with combo, `h` heart lost, `b` souls banked, `w` pillar health) and where the run ended. `core/events.js` recomputes the whole ranking tuple (score, chain, kills, hearts, unused dashes, deposits and weighted points, pillar health, survived ticks). Any score field in a request is ignored.
- **Challenge limits enforced:** dash budget per round (Running on Empty) and dash spacing; item use only from the challenge loadout and per-round counts (Tools of the Trade); events only in rounds, never in breaks; kills no higher than the ghosts that could have spawned by that tick (from the definition's wave schedule); combo must follow from the previous kill, a hit or a round change; hits spaced by invulnerability and never above the heart count; souls banked never exceed ghosts banished; pillar health never rises; the end of the run (completed, death, pillar loss) must agree with the events.
- **Impossible runs are rejected** (and stay rejected). **Suspicious but possible runs are quarantined**: stored, not on the board, listed for moderators. Current triggers (engineering defaults, tune from real data): kills at 97%+ of the spawn bound, more than 24 kills in a second, a combo of 100+, a completed run with no input at all.
- **Moderation** (`service.admin`, routes `/api/admin/*`, moderators only, all audited): list quarantine, release, invalidate (the player's next best valid run takes over, or they leave the board), restore. The moderator check is `reddit.getModerators` in `server/index.js` and is unverified.
- **Retention:** each run keeps its inputs, events, seed, definition hash and simulation version (`GS_SIM_VERSION`) for 7 days, 30 days when held or invalidated, so a headless replay can re-check them later. Only the Reddit username and user id are stored.
- **Verified labelling:** only a headless replayer (post-MVP, `makeVerifier({ replayer })`) can produce `verified`.
- **Known limit:** the events are self-reported. A fabricated run that is internally consistent and under the spawn bound passes, because the server cannot see the gameplay. The quarantine triggers and the bounds make crude cheating fail; they do not stop a careful one.

## What the tests prove (tests/reddit.spec.js, tests/reddit-consistency.spec.js)
Mock store and fake platform: RD-02 through RD-11, RD-14, plus the integrity rules above (18 tests). `reddit-consistency.spec.js` plays the real game with the playtest bot on all ten challenges (completed and failed runs) and checks the server tuple equals the game's. They do not prove Devvit's Redis, scheduler or post API behave the way the mocks do.

## Not done / not verified
- RD-01, RD-12, RD-13, RD-15 need a real Devvit test post and Reddit mobile/desktop clients.
- **No server replay.** The simulation imports three.js and browser globals, so it cannot run in the Devvit server as is. This is post-MVP and not a launch blocker under the integrity scope.
- Cleanup, board reconcile and the key lists use `store.scan(prefix)`, which Devvit Redis does not offer. Keep an explicit key index before enabling cleanup/reconcile.
- Redis `watch/multi/exec` semantics, `zRange by lex` bounds, `set nx` reply shape, `getNewPosts`/`getPostData` for the marker lookup, `getModerators`, `submitCustomPost` options and the scheduler cron field must all be exercised by the spike below.
- Quotas, replay execution budget, load time, frame time and memory on declared devices are unmeasured.

## Spike checklist (spec section 09 gates)
1. `npm i` in this folder, create a test subreddit, `devvit login`, `devvit playtest`.
2. Authenticated request: call `/api/daily` from a post and confirm `context.userId`, `username`, `subredditName`, `postId`.
3. Redis: write/read, `set nx`, `watch/multi/exec` contention, `zAdd`/`zRange by lex`/`zRank`, TTL expiry.
4. Scheduler and posting: run `/internal/scheduler/daily` twice at once; confirm one post and that `postData.marker` is readable back through `getNewPosts`.
5. Renderer: load the game in the post, check WebGL, audio unlock, touch scrolling, resize, backgrounding.
6. Record SDK version, devices and results here.

## Deploy (app: graveyardshiftgame, playtest subreddit: graveyardshiftgam_dev)

```
bash reddit/build.sh                 # stages reddit/client (game) and bundles reddit/dist/server/index.cjs
cd reddit && npx devvit login        # once; --copy-paste if the browser redirect fails
npx devvit upload                    # uploads the build to the app
npx devvit playtest                  # runs it on dev.subreddit from devvit.json
npx devvit logs graveyardshiftgam_dev --verbose    # server errors (GS_DEBUG_ERRORS=1 also logs swallowed errors)
```

`devvit.json` validates against the CLI's own schema (`@devvit/shared-types/schemas/config-file.v1.json`); `server.dir`/`entry` resolve to `dist/server/index.cjs`.
The server bundle builds, but nothing here has been executed inside Devvit: the Redis adapter, `context` fields, moderator check and scheduler wiring are still unproven until a playtest.
