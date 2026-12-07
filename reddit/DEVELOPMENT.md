# Graveyard Shift on Reddit (Devvit Web): developer notes

App `graveyardshiftgame`, playtest subreddit `graveyardshiftgam_dev`, `@devvit/web` 0.15.6. The player-facing page is [README.md](README.md).

## Status
Running on Devvit: the app uploads and installs, `devvit.json` is accepted, the install and upgrade triggers create the daily post, the game loads in the post, a scored run is saved to Redis and appears on the board. Details of what is and is not confirmed are under "Verified on Devvit" below.

## Layout
- `core/` platform-independent server logic: `service.js` (getDaily, startRun, submitRun, getLeaderboard, getPersonalBest, getRunStatus), `publish.js` (daily post: definition, lease, marker lookup, binding), `verify.js` (validation and the replay hook), `events.js` (score recomputation), `sortkey.js` (lossless leaderboard ordering key), `cleanup.js`, `memory-store.js` (test store with fault injection).
- `server/` Devvit glue: `index.js` (routes and triggers), `devvitStore.js` (Redis adapter), `platform.js` (post creation, the pinned challenge comment, marker lookup).
- `devvit.json` app config: post entrypoint, server, daily scheduler task, install and upgrade triggers, moderator menu item.
- Client: the normal game build with `src/ot/remote.js` as its service (`window.__GS_PLATFORM = 'reddit'` or `?platform=reddit`). `build.sh` stages it into `client/`.

## Build and deploy
```
bash reddit/build.sh                 # stages reddit/client and bundles reddit/dist/server/index.cjs
cd reddit && pnpm exec devvit login  # once; --copy-paste if the browser redirect fails
pnpm exec devvit upload              # uploads a new app version
pnpm exec devvit playtest            # live on dev.subreddit; re-run build.sh and refresh to see client changes
pnpm exec devvit logs graveyardshiftgam_dev --verbose    # server errors (GS_DEBUG_ERRORS=1 also logs swallowed errors)
```
Platform rules that have already bitten us:
- The server entry is one bundled file at `dist/server/index.cjs` (the CLI does not resolve imports), so `build:server` must run before upload. `build.sh` does it.
- Every server response needs an explicit `Content-Length`; `send()` in `server/index.js` sets it.
- The post CSP is `script-src 'self'`: no inline scripts. `tools/externalize_scripts.mjs` moves them to files.
- Existing posts render the installed app version, so a client change needs no new post. A change to the challenge definition (rules, `OT_VERSION`) starts a new board.

## Leaderboard integrity (MVP scope)
Plausibility validation with authenticated, single-use submissions. It resists basic score manipulation and is **not cheat-proof**; a pass is "plausible", never "verified" (players just see "SCORE RECORDED", or "SCORE UNDER REVIEW" while a run is quarantined; the caveat lives in these docs, not the game).
- **The server computes the score.** The client sends the input log plus gameplay events (`k` banish with combo, `h` heart lost, `b` souls banked, `w` pillar health) and where the run ended. `core/events.js` recomputes the whole ranking tuple (score, chain, kills, hearts, unused dashes, deposits and weighted points, pillar health, survived ticks). Any score field in a request is ignored.
- **Challenge limits enforced:** dash budget per round (Running on Empty) and dash spacing; item use only from the challenge loadout and per-round counts (Tools of the Trade); events only in rounds, never in breaks; kills no higher than the ghosts that could have spawned by that tick (from the definition's wave schedule); combo must follow from the previous kill, a hit or a round change; hits spaced by invulnerability and never above the heart count; souls banked never exceed ghosts banished; pillar health never rises; the end of the run (completed, death, pillar loss) must agree with the events.
- **Impossible runs are rejected** (and stay rejected). **Suspicious but possible runs are quarantined**: stored, not on the board, listed for moderators. Current triggers (engineering defaults, tune from real data): kills at 97%+ of the spawn bound, more than 24 kills in a second, a combo of 100+, a completed run with no input at all.
- **Moderation** (`service.admin`, routes `/api/admin/*`, moderators only, all audited): list quarantine, release, invalidate (the player's next best valid run takes over, or they leave the board), restore. The moderator check is `reddit.getModerators` in `server/index.js`.
- **Retention:** each run keeps its inputs, events, seed, definition hash and simulation version (`GS_SIM_VERSION`) for 7 days, 30 days when held or invalidated, so a headless replay can re-check them later. Only the Reddit username and user id are stored.
- **Verified labelling:** only a headless replayer (post-MVP, `makeVerifier({ replayer })`) can produce `verified`.
- **Known limit:** the events are self-reported. A fabricated run that is internally consistent and under the spawn bound passes, because the server cannot see the gameplay. The quarantine triggers and the bounds make crude cheating fail; they do not stop a careful one.

## Tests
`tests/reddit.spec.js` (mock store and fake platform, RD-02 through RD-11 and RD-14, plus the integrity rules; 18 tests) and `tests/reddit-consistency.spec.js` (plays the real game with the playtest bot on all ten challenges, completed and failed, and checks the server tuple equals the game's). They do not prove Devvit's own Redis, scheduler or post API match the mocks; that is what the next section tracks.

## Verified on Devvit (playtest)
- Upload, install and config validation.
- Install and upgrade triggers fire and `ensureToday` creates the post (`submitCustomPost` with `postData` and `textFallback`).
- The game loads in the post (CSP-clean) and the loading bar works.
- Authenticated play: a run starts, a scored run is submitted, saved to Redis and shown on the board.

## Not verified
- The pinned challenge comment (`submitComment` and `distinguish(true)`): the first post made with it is the next daily post. A failure is logged as `challenge comment failed` and does not stop the post.
- The 00:01 UTC scheduler cron and the duplicate-delivery lease (only the install and upgrade triggers have run).
- `findPostByMarker` (`getNewPosts` and `getPostData`): the install trigger took the Redis "published" shortcut, so the marker path has not run.
- Redis `watch/multi/exec` contention, `zRange by lex` pagination across many equal tuples, `set nx` under concurrency and TTL expiry.
- The moderator menu item and the `/api/admin/*` routes.
- Reddit mobile apps, touch input and audio unlock inside the post. RD-01, RD-12, RD-13 and RD-15 need real clients.
- Quotas, load time, frame time and memory on declared devices.
- **Not built:** server replay (the simulation imports three.js and browser globals), post-MVP. Cleanup, board reconcile and the key lists use `store.scan(prefix)`, which Devvit Redis does not offer, so keep an explicit key index before enabling cleanup or reconcile.
