🔴🔴 **Read `hq/MISTAKES.md` FIRST**: every mistake Claude made, why, the fix, the rule (owner, 3 Dec 2026: "I don't want it to happen again").

# Lessons: mistakes already made once (don't repeat them)

## Owner's PC (Windows, PowerShell)
- Use `.\render.cmd eu\episodes\<id>` from the repo folder; it does pull -> render -> audio -> mix -> finish -> push. Manual steps only as a fallback.
- PowerShell 5 rejects `&&`, `which`, `dirname`: never give Git Bash commands for PowerShell.
- A stray `^S` / letter stuck in front of a command ("Dgit", "^Spython") = press Esc and retype.
- Running finish.sh inside ANOTHER episode's folder renders that episode's frames under the wrong title (happened with TOWN ep01): always use the full folder.
- `git push` rejected = run `git pull` first (render.cmd does it; `--no-edit` avoids the editor; if an editor opens: `:wq` Enter).
- Captions in a thin fallback font = old finish.sh; it now bundles Anton. Re-run with `-FinishOnly`, no re-render.
- The owner has TWO PCs: Asus = `C:\Users\asus\blockburb\blockburb`, Deepak = `C:\Users\deepak\blockburb`. Ask which PC (or give both paths).

## Staging + rendering (cloud)
- Left/right: at ry 0 a character faces +z and its LEFT arm is on world -x. Arm inward = shLZ +, shRZ -. Look it up in STAGING.md, never guess.
- Two sitters on one benchS clip: one sits, the other stands by the end. Dock: stagger in depth (dock is 7.6 wide since 3 Dec).
- House windows share ONE material across every house: to light one house, give each house its own copy (eplib `H.windows` does this).
- A camera under 8 from a person = too close (face fills the frame). Check visible width in STAGING before placing two people.
- Overlays (phone, cards) must not cover faces or counter tags; move the camera so the person sits on the other side.
- Blanket: centre it on the sleeper, tuck it to the chin, drape both sides (eplib `H.duvet`); a flat slab floating off to one side looked wrong.
- Mailboxes sit at (X-15.6, lot z - 6) on the north street: keep cameras off them (one blocked a whole shot).
- whisper: a long `initial_prompt` makes it skip words; a comma list of names makes it put commas everywhere. voice.py uses no prompt and copies
  the script's spelling/punctuation by aligning words.
- A JS comment can swallow code on the same line (`// ... const k` = "k is not defined"): use /* */ inside one-liners.
- Push rejected in the cloud = someone pushed from the PC: `git pull --no-rebase origin main`, then push.
- Hearts/tags over heads: readable size = about 1.7 / (dist x th), clamp 0.026-0.075 (v1.04's first round was too small to read).
- This rig is mirrored: a character FACING the camera shows his RIGHT arm on screen RIGHT (measured v1.04). Raise the arm on the side of what he reaches for, and check it clears nearby shops.
- Frame 0 must show something visibly WRONG happening, big and close (v1.02 = 21.7% stayed: a calm two-shot with number tags is not a hook). (The gate still blocks an "If ..." first sentence.)
- Research 3 Dec 2026 (`eu/research-2026-12-03.md`): niche winners = one visible rule on a body, first person, frame 0 close on the strange thing, family stakes. (A finding, not a template: `hq/writing/GUIDE.md`.)
- v1.03 first render went through everything because the clip check was BLIND: it built its "own character" set once, before the episode made its dads, so every new character counted as a prop and real hits were hidden; episode props were never checked. Fixed in clipcheck.mjs (per frame, checks `window.EPACTORS`, hollow shapes as rings). Every episode: push every prop that moves or is held into EPACTORS and run the check on every 2nd frame before any render.
- `A.SX` is the STUDIO x, not the town. Town = `H.X` / `A.SHOW.SX` (v1.03's car lookup failed silently: no dent, socks could not find the car).
- Never place props by eye: held = at the wrist (`hold()`), landed = raycast the surface and only flat support, on the ground = exact height + half thickness. Falling extras only over open road, far from the camera, real scale.
- Crowd/wide shots: every character's feet in view (a far character whose legs hide behind a near one reads as floating), nobody sitting on a curb (reads as lying/dead), nobody cut by the frame edge.
- PC setup: check/install every requirement at once (render.ps1 step 0). Never hand the owner one error at a time.
- v1.04 (1.4K views): a riddle hook scored 96 on hookscore and flopped. Test every hook on a stranger: after 2 s they must know the strange thing. A risk I can name before posting is a fix, not a note (hq/MISTAKES.md F2).
- LAB-TEST 1 audio was crackly (8 Dec 2026): a one-sample-attack limiter clicks on every peak and a x1.1-1.2 stretch of the whole take smears speech. Use dsp.limit_smooth + voicefit.py (pauses first, max x1.08); gate step 5 (audiocheck.py) checks it (hq/MISTAKES.md I1).
- TOWN Ep26 (21 Dec 2026) needed 4 gate rounds (1096 -> 169 -> 81 -> 0): almost every problem was one of 9 repeat staging habits, now a pre-flight list in `engine/STAGING.md` ("Pre-flight from TOWN Ep26"): stairs = idle + flat treads, held props off the chest, close-ups d 7, macros top-down, crowds in lanes with no wrap, 4 walls, extrude holes inset, far wides set cam.far + near + a ground ring, no inline `//`. Read it before writing story.js; preview with `engine/preview.sh` before the full stills.
- TOWN Ep26 render 1 (21 Dec 2026) was rejected by the owner ("cant see the dad peeling / cant see the mom cutting / potatos / the ground is glitching / the mountain is not as good as goopie"): the gate was GREEN, but my fixes for it had turned every action line into a face close-up (hands + props out of frame), the floors z-fought on the PC's GPU, and the potatoes were smooth blobs. Fix: the action camera `frame()` + the pre-flight lines "ACTION LINES" / "Layered ground" / "Small props" in `engine/STAGING.md`; the gate now checks z-fight. GREEN is the floor, not the goal: check each still against its line.
- Script side (Ep26): the 3 weakest stills sat on SCALE or ABSENCE lines ("a hall as big as a stadium", "the hall ran out", "Crunch" from a giant): a wide of a huge thing reads small without a person beside it, and an empty room reads as nothing. When the script says big, put a face in the foreground of the same shot; when it says gone/ran out, show the LAST one close (the one potato) instead of the empty space.
