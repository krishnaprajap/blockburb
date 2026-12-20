# Blockburb music library (owner, 5 Dec 2026)

Six songs the owner gave the channel. **Every episode picks ONE of them, the one that suits its script** (v1.03 keeps its own synth score).
Code: `engine/music.py` (`python3 engine/music.py` prints this table from the code). Copy `engine/template/audio.py`, set `TRACK`,
and write in `script.md` which song and why.

| # | `TRACK` | Song | Key | Beat grid (measured) | Sections (bars from the first downbeat) | Suits |
|---|---|---|---|---|---|---|
| 1 | `numbers` | "Numbers" (was `in_this_town.mp3`) | C# major | 93.83 BPM, 4/4, bar 2.558 s, first downbeat 0.060 s | one steady groove, -20 dB all the way; fades after 175 s | warm, everyday, light comedy, a normal day before the twist |
| 2 | `fallen_down` | "Fallen Down", Toby Fox (Undertale soundtrack) | F# minor | 110.05 BPM, **3/4**, bar 1.636 s, first downbeat 0.024 s | 0-15 melody alone, quiet (8-15 repeat 0-7); 16-31 full with bass + strings (+6 dB); 32-34 dies away (57.8 s) | sad, tender, nostalgic lullaby: being laughed at, a kind gesture, an old mystery |
| 3 | `7_weeks_3_days` | "7 Weeks & 3 Days" | D major | 130.0 BPM, 4/4, bar 1.846 s, first downbeat 0.0 s | 0-15 quiet intro; 16-31 full (+11 dB); 32-35 break; 36-39 build; 40-47 full; 48-55 break; 56-79 full | dark, driving, bittersweet: suspense, a chase, a build to a reveal |
| 4 | `hey_kids` | "Hey Kids", Molina (slowed + reverb) | G major | 68.18 BPM, 4/4, bar 3.520 s, first downbeat 2.364 s | 0-7 intro; 8-35 full; 36-51; 52-63 quiet; 64-79 full | dreamy "edit" sound. **SUNG LYRICS: only where nobody talks** (a wordless montage, an end card), never under the narration |
| 5 | `comfort_chain` | "Comfort Chain", Instupendo | A major | 109.98 BPM, 4/4, bar 2.182 s, first downbeat 2.173 s | silent to 2.17 s; 0-7 fade-in; 8-31 main; 32-39 dip; 40-71 full; 72+ outro | soft, warm lo-fi: friendship, comfort, cosy night, "everything is fine" (before it isn't) |
| 6 | `school_rooftop` | "School Rooftop", hisohkah | B major | free time (no steady beat): a stretch's 3rd value is the start second | sparse ambient pad, -24 to -20 dB all the way (85.5 s) | calm, airy, nostalgic, a bit lonely: memories, the quiet before or after |

How they were measured (5 Dec 2026): tempo = onset comb over the whole track (no drift in 1-5); phase = the attacks folded on the beat
period (the attack start, not the loudness peak); bar line = where the bass note changes (numbers: bass changes only on beat 1;
fallen_down: every 3rd beat = 3/4). Only `hey_kids` has words (checked with speech recognition).

## Rules
- One song per episode, chosen by the script's mood + its loudest/quietest sections (stop it for a sad beat or a crash, bring it back on a downbeat with the next big line; synth only as short stings in those gaps).
- Pitched SFX over a song: `in_key()`. Hits that should land on the music's "1": `downbeats(TRACK, stretch)`.
- Never under the narration: `hey_kids` (sung lyrics).
- Keep every video with this music **under 60 s** (YouTube blocks any Short over 1 minute that has a Content ID claim, see below).
  Exception (owner, 20 Dec 2026): the TOWN long format (`town/FORMAT-LONG.md`). TOWN Ep24 (2:07) played `numbers` and was NOT blocked.
  Only a song at least as long as the video (`numbers` 175 s; `comfort_chain` ~157 s; `7_weeks_3_days` ~146 s), with Ep24's `USE_SONG` fallback,
  and the owner uploads Private first and reads the copyright Checks before publishing.

## Copyright (checked 5 Dec 2026): all six are copyrighted
None of the six is under a free licence. They are commercial releases (Molina via the label Tambourhinoceros; Toby Fox's Undertale
soundtrack via Materia Collective; Instupendo and hisohkah are released artists; "Numbers" and "7 Weeks & 3 Days" are not identified
from the files, so no licence could be checked: treat them as copyrighted too).
What that means for posting:
- **YouTube:** a Content ID **claim** is likely. A claim is not a strike: the video usually stays up and the music owner gets the ad money (or tracks it); they can also block it in some countries. Shorts **over 1 minute** with any active claim are blocked worldwide, so stay under 60 s. Toby Fox has publicly asked creators to dispute claims on Undertale music.
- **Instagram:** the audio can be muted or the reel limited.
- **Safest:** post without the song and add the same song in the app (YouTube Shorts sound / Instagram music) when it is offered there, or use the YouTube Audio Library (royalty-free, never claimed).

Sources: [YouTube: three-minute Shorts + claims](https://support.google.com/youtube/answer/15424877), [YouTube: Content ID claims](https://support.google.com/youtube/answer/6013276),
[Toby Fox asks streamers to dispute claims](https://www.gamesradar.com/games/rpg/toby-fox-urges-streamers-to-please-dispute-any-copyright-claims-they-get-over-undertale-and-deltarune-content-because-his-rpg-music-is-so-popular-it-hit-a-threshold-for-increased-copyright-strike-aggression-not-kidding),
[Undertale soundtrack](https://en.wikipedia.org/wiki/Undertale_Soundtrack), [Molina on Tambourhinoceros](https://tambourhinoceros.net/blogs/placements/tagged/molina),
[Hey Kids](https://lefsetz.com/wordpress/2023/05/12/hey-kids), [Comfort Chain, Instupendo](https://recapio.com/digest/instupendo-comfort-chain-by-instupendo).
