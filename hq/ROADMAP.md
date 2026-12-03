# Roadmap: owner's decisions on suggestions (2 Dec 2026)

Future work. Nothing here is built yet.

| # | Suggestion | Decision |
|---|---|---|
| 1 | Style bible: 5–6 locked reference stills, every episode checked against them | **Yes.** Make it when the new quality is locked (in a later chat). |
| 2 | Reusable prop library, built once, reused everywhere | **Yes, plus extra props to keep every scene alive** (small moving/ambient details: birds, leaves, flickering signs, steam, curtains, passing cars, pets). |
| 3 | Lip sync + blinks + face animation | **Yes, for every character**, not only Patch. |
| 4 | Loop endings (last frame flows into the first) | **Only when the reel and script need it.** Not a fixed rule. |
| 5 | Recurring hook phrase / stinger | **Undecided.** Ask again later. |
| 6 | "Comment the next update", make a viewer's idea and credit them on screen | **Yes.** |
| 7 | Also post to TikTok | **Later.** |
| 8 | One-command episode builder (script + voice → finished video) | **Yes, if it works well.** |
| 9 | Batch production | **As needed**, decided case by case. |
| 10 | Pick the GAME concept early | Owner is working on it. "Blockburb: Patch Notes" added to `game/README.md` as pitch 4 (not approved). |

## Batch production and tokens
Rendering runs on the machine and costs no tokens. Tokens go into writing scripts and building each episode's scenes.
Batching saves only a little (the rules and files get loaded once instead of per episode).
The big token savers are #2 (prop library) and #8 (one-command builder), because each new episode then reuses
instead of rebuilding.

## Motion + physics (added 2 Dec 2026, owner not 100% sure yet)
| # | Item | Plan |
|---|---|---|
| 11 | Ambient motion pack: flowing fountain water, swaying trees, waving flags, birds, steam, flickering lamps, passing cars | After the town is approved. One-time build, reused by every episode. |
| 12 | Real physics engine (free, in the renderer): falling, bouncing, crashing, rolling | One-time setup; used only when a script needs it. |

**Safety rules (owner's condition: nothing existing gets ruined):**
- Built as separate add-on files (`web/motion.js`, `web/physics.js`). Existing props, sets and characters are not edited.
- Switched off by default; an episode turns it on only where wanted.
- Tested first on a copy (EU-TEST), with before/after stills for the owner. Nothing is merged until the owner approves.
- Everything is in git, so any change can be undone instantly.

## Faster renders on the owner's graphics card: DONE (3 Dec 2026)
- Owner renders on their own Windows PC with `GPU=1`: a full episode in about 1 minute. Steps: `engine/RENDER_PC.md`.
- History:
- Now: CPU-only cloud render (render.mjs forces swiftshader), about 7 s/frame with 4 parallel ranges = about 1.5 h per episode.
- Idea: add a `GPU=1` switch to `engine/render.mjs` (CPU stays default) and render on the owner's PC, guessed about 1 s/frame = about 15 min.
- Two ways: (1) owner adds the blockburb folder in Claude desktop -> Settings -> Claude Code -> Remote Control and Claude renders there;
  (2) owner runs `git pull`, `bash setup.sh`, then `GPU=1 node ../../../engine/render.mjs frames "0-845"` in the episode folder.
- Open questions for the owner: Windows/Mac/Linux + which graphics card; option 1 or 2.
