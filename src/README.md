# Source map

Gameplay state never depends on rendering: the simulation (`game.js`, `campaign/`, `director.js`, `loot.js`, …) runs in
fixed 1/60 s steps, and the visual modules only read its state and listen to its events (`sim/events.js`).

## Loop and flow
| file | what it does |
|---|---|
| `main.js` | boot, the fixed-step loop, rendering each frame |
| `game.js` | start / finish / pause, crossing (the dash) and banishing, the per-tick simulation |
| `tips.js` | tutorial tips (freeze the game until dismissed) |
| `state.js` | the shared run state `S` and the `world` lists |
| `tuning.js` | **every gameplay number**; `difficulty.js` scales a few of them per tier |
| `debug.js` | `window.__GS`, the hooks used by tests, the headless bot and the clip recorder |

## Night Shift campaign
| file | what it does |
|---|---|
| `campaign.js` | the flow: courts in order, relic choice, exit, retry, HUD line |
| `campaign/state.js` | the `campaign` state object and the shared `exposed()` hit rule (dashing is always safe) |
| `campaign/rounds.js` · `wards.js` · `souls.js` · `boss.js` | one module per level kind, all with `init / clear / tick / hudLine / snapshot` |
| `campaign/gears.js` | the Bell Tower's falling gears |
| `levels/registry.js` | the six courts' data (spawns, exits, walls); display names come from `ui.json` |
| `director.js` | the round director for the "rounds" courts and Overtime |

## Visuals
| file | what it does |
|---|---|
| `sets.js` + `sets/<court>.js` | each court's scenery, floor texture, lights, particles, frame animation and light mood |
| `campaignfx.js` + `campaignfx/*.js` | campaign visuals: the Warden (rig, portal, sweeps, telegraphs, glitch), gears, ward bars, souls, exit, Bell Imp rings |
| `warden.js` · `spirits.js` | character rigs and their animations |
| `visuals.js` · `vfx.js` · `particles.js` · `render.js` | per-frame entity visuals, particle systems, the low-res render and post pass |

## Text and narrative
`ui.json` (all UI copy, level names, tips), `story.json` (scenes, speakers, moods), `story.js` (textbox scenes),
`cutscene.js` (.gsv pixel clips with live dialogue), `sceneloop.js` (looping WebP backdrops behind story text; ambience beds live in `sfx.js`), `textbox.js` (dialogue markup and effects), `hud.js`, `menu.js`,
`results.js`, `modeselect.js`, `inventory.js`.
