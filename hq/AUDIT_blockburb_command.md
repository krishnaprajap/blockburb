# Audit: the /blockburb command (2 Dec 2026)

Status: **MAINTENANCE COMPLETE (2 Dec 2026).** All fixes applied in stages; owner approved.
- Existing v1.01 frames + audio intermediates (224 MB) are KEPT in git by the owner's decision; `.gitignore` only covers future episodes.
- Fresh-session tests passed for EU, TOWN, LAB, GAME, HQ and no codeword: each read only `hq/README.md` + its own file
  (HQ: `hq/README.md`, `CHANNEL.md`, `ROADMAP.md`; no codeword: nothing, it asked). No setup, no render, no installs.
- Backup of the pre-maintenance state: branch `backup-before-maintenance`.

## 1. Loads only the selected series: mostly yes
- Step 3 reads only the chosen folder's README; with no codeword it asks.
- Step 2 always reads `hq/README.md` too (small, holds the cast plan): fine.
- Problem: the skill's description says it loads "where every series stands", which contradicts the steps.

## 2. Doesn't read all four ideas: one leak
- `hq/CHANNEL.md` (linked from `hq/README.md`) describes all four series and presents "Blockburb Rules" as the
  decided game concept, while `game/README.md` says the concept is NOT chosen.

## 3. No repeated whole-repo reads: not guarded
- No rule says "stop after the listed files". Nothing keeps a session out of `eu/episodes/*/frames` (163 MB),
  `reference/` or the big code files.

## 4. Preserves finalized decisions: at risk (stale/contradictory files)
| File | Problem |
|---|---|
| `hq/CHANNEL.md` | Patch described with silver-white hair (rejected; locked = short black). Blockburb Rules presented as decided. v1.01 still "IN PROGRESS". |
| `hq/README.md` | Says townspeople still need upgrading (done); Ava's locked look missing. |
| `eu/README.md` new-episode steps | Copy the whole v1.01 folder and build sets in `world.js`; locked rule is "shoot in the locked town". Copying forks the locked engine files per episode. |
| `CLAUDE.md` Layout | Still names v1.01 as the template and `world.js` as the sets; conflicts with its own TOWN LOCKED section. |
Preserved well: lock sections in `CLAUDE.md`, cast plan, Max held back, `ROADMAP.md`.

## 5. Restores progress in a fresh session: partly
- Good: phase status in `CLAUDE.md`, code, voice, scripts, references all in the repo.
- Missing: a "Next step" line per series; owner preferences (photos only unless asked, low token use, what "lock" means,
  approve before every render); the Whisper download workaround (`HF_HUB_DISABLE_XET=1`).
- Fragile: the shared engine (town, characters, motion, physics) lives inside `eu/episodes/v1.01-shadow-check/web/`.

## 6. Avoids expensive setup/rendering: no
- `setup.sh` runs on every `/blockburb`, even for talk-only, HQ or GAME work: always a test render (browser + whole town)
  and always tries to install faster-whisper; no "already done" marker.
- Repo stores 163 MB of v1.01 frames + 48 MB reference: slower clone (not tokens).

## Planned fixes (awaiting OK)
1. Correct stale files (`hq/CHANNEL.md`, `hq/README.md`, `eu/README.md` new-episode steps, `CLAUDE.md` Layout) to match the locks.
2. Move the shared engine out of the v1.01 folder into `engine/`; episodes hold only their own story and assets.
3. Lazy setup: quick tool check, test render only before the first real render, Whisper only when timings are needed.
4. Tighten the skill: fix description, "read only these files", owner preferences, "Next step" per series README.
5. Optional: stop storing rendered frames in git; keep only finished MP4s.
