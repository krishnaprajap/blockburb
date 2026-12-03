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
- Frame 0 must show something visibly WRONG happening, big and close (v1.02 = 21.7% stayed: a calm two-shot with number tags is not a hook). Open the voice on the strange fact, not "If your...".
- Research 3 Dec 2026 (`eu/research-2026-12-03.md`): niche winners = one visible rule on a body, first person, frame 0 close on the strange thing, family stakes. Build every script from it.
