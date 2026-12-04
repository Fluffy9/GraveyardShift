# Overtime balance

Tuned with the existing playtest bot population (`tools/sim/population.mjs`, skill ~ N(0.5, 0.17)) against the campaign baseline
(`tools/sim/out/baseline300.json`, 300 simulated players, Midnight tier).

## Campaign baseline (what "passes the main game" looks like)

| Skill band | 0-0.30 | 0.30-0.45 | 0.45-0.60 | 0.60-0.75 | 0.75+ |
|---|---|---|---|---|---|
| Finish all six levels | 0% | 0% | 1% | 23% | 86% |

Overall finish rate 11%. First-attempt clear rate per level: Old Churchyard 48%, Forgotten Gardens 52%, Catacombs 48%, Last Ward 26%,
Hollow Grounds 96%, Bell Tower 49%.

Target: one Overtime challenge is a single three minute run, so it should be easier to clear than the whole game, but it is one attempt
with three hearts and no healing, so the same ordering of skill bands has to hold. Goal: the 0.60-0.75 band clears roughly 25-55%,
the 0.75+ band clears most, the 0.45-0.60 band rarely, and the one-heart and Overcharged variants sit lowest.

## Result (100 players, seed 11, first attempt each)

| Challenge | Overall | 0.45-0.60 | 0.60-0.75 | 0.75+ |
|---|---|---|---|---|
| Chain Reaction | 21% | 8% | 52% | 67% |
| Outrun the Dead | 10% | 3% | 22% | 50% |
| Ghost Hunt | 23% | 5% | 56% | 83% |
| Tools of the Trade | 14% | 3% | 26% | 100% |
| High Stakes | 13% | 0% | 30% | 83% |
| Running on Empty | 43% | 42% | 52% | 100% |
| Night Watch | 14% | 3% | 26% | 100% |
| Overcharged | 7% | 0% | 11% | 67% |
| Special Delivery | 15% | 0% | 37% | 83% |
| One Foot in the Grave | 12% | 5% | 26% | 50% |

The 0.75+ band is only 5-6 players per run, so read it loosely. Reproduce with
`node tools/sim/ot.mjs --challenge all --players 100 --workers 3 --seed 11`.

## What was changed to get there

The first spec-literal numbers (waves of 14-18 at 1.6-1.9x chaser speed) were unplayable: 0-5% completion even for skilled bots.
Final values live in `src/ot/config.js`:
chaser speed multiplier 0.95 / 1.05 / 1.15 per round, wave every 8 / 7 / 6 s, wave sizes per challenge (Chain Reaction 3/5/6,
Outrun 3/4/5, standard 4/5/7, Overcharged 6/8/10, One Foot 2/3/4, High Stakes and Special Delivery 3/5/6), Ghost Hunt ranged caps 3/4/5
and melee caps 0/2/3. Caps (65, Overcharged 110), timings, loadouts, dash rules and scoring are untouched.

## Caveats

- The bot is not a human. It is weaker at open-field swarm management and does not use the Tools loadout items, so Tools of the Trade
  and Night Watch read identically (bot play is the same); expect humans with items to do better on Tools.
- Wards challenges lose mostly to pillar loss, not death (see the `reasons` line of the report).
- Re-run the report after any change in `src/ot/config.js`, and bump `OT_VERSION` if the rules change after launch (a new version is a new board).
