# Character voice sheet (owner's playbook, 7 Dec 2026, Part 7 upgrade 3)

**How our characters SOUND when they are in a story. Not who has to be in it:** the narrator and the cast are chosen per story (`hq/writing/GUIDE.md` section 6). Hex is never the default and never required.
When the owner changes how a character talks, update this sheet and log the note in `hq/writing/PICKS.md`.

## Any narrator
- Free voices only (no lock, no $). Written for the ear: contractions, sentences a person would really say, a full stop only where a beat lands. `slopcheck.py` clean, no CTA.
- Never US-only kid slang a viewer elsewhere may not know (owner, 11 Dec 2026: "what is dibs?"): "mine" not "dibs", "no take-backs" not "no backsies".
- Give them an opinion, a blind spot and a way of talking nobody else in the story has. Write it here once they return.

## Hex (when he is in a story, EU or TOWN)
- First person when he narrates. **Dry, punchy, fast**, mostly statements. He notices the flaw in things; next to Patch he is the deadpan one.
- His feeling comes in a short line after the fact, not in adjectives: "Five days. Alone."
- When he narrates, he can quote the others in his own voice, or they can have their own.
- Never: "Earth update one point zero X" out loud (EU).
- Sound: ElevenLabs Adam (speed slider 1.15 from TOWN ep07 / EU v1.05) through `engine/voice.py` (about 165 Hz, x1.15). At slider 1.0 he spoke
  2.88 words/s (ep03); at 1.15 with ~9-word sentences he runs ~3.7.
- Faces (14): smile, grin, laugh, shock, horror, sad, cry, teary, angry, smug, suspicious, wink, worried, sleep.

## Patch: Hex's goofy best friend (EU only, never TOWN)
- **Earnest, goofy, literal, big-hearted.** He takes the rule at its word, or breaks it by accident. The comedy and the heart both come from him.
- He's on screen, not narrating (since 6 Dec 2026). His lines are short, and Hex quotes them. EU v1.01-v1.04 are posted and keep Patch's own voice.
- His feelings show with his whole body. He's never sarcastic: Hex is the dry one.

## Hex and Patch together (only if a story wants both)
Hex spots the flaw; Patch takes things literally or breaks them. Useful friction, not a formula.

## TOWN characters
- Never EU's other cast or rooms. A new character (a clerk, a rival, a mom, a thief...) gets one trait a single line or action can show,
  e.g. "Mr. Doyle's twin has mowed an upside-down lawn for forty years."
- Mr. Doyle, the mayor, Grandma, Mr. Lopez and Steve have been used a lot (`hq/writing/LEDGER.md`): new people first.

## EU supporting cast (only what's on record)
- Grandpa (+ his shadow): warm and protective, and gone. His hat is his sign: "He promised he'd always keep watching over him." (v1.01)
- The Developer, the Boss, Ava, Sam: no voice traits on record yet. Write one the first time a script needs them, and add it here.

## LAB tests: the voice suits the niche (owner, 8 Dec 2026)
- LAB tests are not Hex. Each test picks the ElevenLabs voice that fits its niche (not automatically Adam) and names it in its `script.md`.
- **Free voices only** (owner, 8 Dec 2026: Theo was paid): in the Voice Library, only a voice with no lock and no $ on its row (the owner's list showed a lock even on the default Liam). Never a paid voice. When no library voice fits the niche, design one (Voice Design: free plan, costs only the preview credits, the voice is the owner's own, no lock, no 31 Dec 2026 expiry).
- **Each style's voice is its identity (owner, 8 Dec 2026): the voice picked in a style's first test is used in EVERY video of that style.** Pick it for the niche
  (who tells these stories, who watches them), keep the 5 voices clearly different from each other, and never a voice ElevenLabs may refuse or pull (no child voices: design "about 18, youthful").
- Soft Matte 3D (family storytime): **"Lily"**, the owner's own Voice Design voice (a youthful, cheeky, warm girl, designed as 18, plays ~16; prompt in `lab/tests/lab-test-2-soft-matte/script.md`), Eleven v4, natural pitch.
- Flat 2D Vector (what-if / survival): **"Roger - Laid-Back, Casual, Resonant"** = the Flat 2D identity (the owner's pick for LAB-TEST 4, 9 Dec 2026): ElevenLabs premade voice, Eleven v4, stability 40, similarity 75, natural pitch (voice.py fits him with voicefit). Relaxed, resonant, casual young man. The planned Voice Design "Milo" (prompt in `lab/tests/lab-test-4-flat/script.md`) is a spare, not made.
- Line Art + One Accent (heartbreak / poetic): **"June"**, a new Voice Design voice (a low, warm, slightly husky spoken-word girl, designed as 20, plays ~17, calm but quick; prompt in `lab/tests/lab-test-3-line-art/script.md`), Eleven v4, natural pitch. Not made yet (9 Dec 2026).
- Iso Miniature (world-building / "a town where..."): **"Wren"**, a new Voice Design voice (a crisp, dry, curious young British woman, designed as 19, plays ~16, fast; prompt in `lab/tests/lab-test-5-iso/script.md`), Eleven v4, natural pitch. Made by the owner (9 Dec 2026): stability 40, similarity 75; first take = LAB-TEST 5 (62.7 s, voicefit x1.04). Backup: premade "Alice" if it shows no lock and no $.
- LAB-TEST 1 White World (the boy, Noah): the owner's own **Voice Design** voice "Noah" (prompt in its script.md) on **Eleven v4**; ready-made backup "The Midnight Storyteller".
  The library Liams were not right for the niche (owner, 8 Dec 2026). On Multilingual v2: stability ~50%, style 0.
  Young, warm and quiet: deadpan on the jokes, soft on the flip. Natural pitch; fitted to 55-59 s by voicefit.py (shorter pauses, max x1.08), never a whole-take stretch.
  v4 tags in [brackets] go only in the ElevenLabs paste; `## Voice script` stays tag-free (voice.py aligns captions to it).
