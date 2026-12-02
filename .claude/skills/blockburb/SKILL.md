---
name: blockburb
description: >-
  Start or resume Blockburb work in a fresh session: set up the machine, load the channel rules and
  where every series stands, then work on one idea by codeword (EU, TOWN, LAB, GAME, HQ). Use when the
  owner types /blockburb (optionally with a codeword), says "continue Blockburb", or starts a new chat
  about the channel.
---

# /blockburb

The owner can start any new chat with `/blockburb` or `/blockburb EU` and expect you to carry on as if
you had been here all along.

## Steps
1. **Set up the machine** (once per session): run `bash setup.sh` from the repo root. It installs what is
   missing and renders one test still. If it fails, fix that first and tell the owner in one line.
2. **Load the rules**: the root `CLAUDE.md` (already in context), then `hq/README.md`.
3. **Codeword**: if the owner gave one (EU, TOWN, LAB, GAME, HQ), read only that folder's `README.md`
   and work only on that idea. Never mix ideas. If no codeword was given, ask which one.
4. **Report** in a few short lines: the series' status from its README, the current phase from
   `CLAUDE.md`, and the next step. Then wait for the owner.

## Working rules
- Short casual replies, finished files. The owner approves every script and every look before the next step.
- "Don't make anything" means talk only.
- Everything free and local (ElevenLabs is the one approved exception).
- Show stills before a full render. Check for clipping every time.
- **Save to GitHub**: after anything important (approved script, code change, new look, final video, voice
  file), commit and push to `main`. Do not push re-rendered frames or temporary files unless asked.
  Update the series README's Status table when an episode changes state.
