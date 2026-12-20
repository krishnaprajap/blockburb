# Brand pack: Blockburb = "In This Town" (20 Dec 2026)
Profile picture + banner for the rebrand (Hex = the channel's face; no Patch / Max / EU cast). Not an episode (no episode.json, so no gate).
- `out/blockburb_profile_800.png` (YouTube) · `out/blockburb_profile_1080.png` (Instagram) · `out/blockburb_banner_2560.png`
- Checks: `out/profile_circle_check.jpg` (300 / 110 / 48 px circles), `out/banner_safe_area_check.jpg` (cyan = desktop strip, magenta = phone/TV-safe box),
  `out/banner_phone_view.jpg`.
- Texts (bios, keywords, defaults): `hq/BIO.md`. Upload steps: `STEPS.txt` "REBRAND".
- Rebuild: `SCALE=2 node ../../engine/render.mjs work/raw "0,3" ; SCALE=3 Q=1 node ../../engine/render.mjs work/raw3 "1,2" ; python3 compose.py`
  (needs numpy scipy pillow; fonts = `engine/web/Anton.ttf`). `story.js` frames: 0 profile plate, 3 the same without Hex (cut-out mask), 1 banner with Hex + dad + mom, 2 banner empty.
- Outfits = data copied from TOWN Ep24 (`outfits.txt`). Old EU art stays in `hq/logo/` + `hq/banner/` (Patch | Max split logo, cast-at-sunset banner).
