# SFX library: what to download (17 Dec 2026)
The owner's PC session fetches every row marked **TODO**, then marks it **OK** (or **NOT FOUND**). Claude adds new rows here when a script needs a sound; the owner re-runs the same prompt.
Files: `engine/sfx/<folder>/<name>.wav` · credits: `engine/sfx/LICENSES.csv` · how: "Rules" at the bottom.

## Rules (binding)
- **License: Creative Commons 0 (CC0) only.** The GitHub repo is PUBLIC, so the files are re-shared: CC0 is the only license that allows it. Source = freesound.org (API search filter `license:"Creative Commons 0"`).
  Never Pixabay, Mixkit, Zapsplat, myinstants, YouTube/TikTok rips, game/TV/film clips, or anything "free for personal use".
- **No music at all** (every episode's music = one of the owner's 6 songs, CLAUDE.md). No sound that contains a melody, a song, a famous jingle, or a real person saying words.
  Crowds/babies/screams are fine when they are wordless or generic.
- **Meme sounds = CC0 sound-alikes** (a deep "boom" hit, crickets, a rimshot), never the original clip.
- **Pick:** right length, clean (no background noise, no music, no clipping), highest avg_rating / num_downloads among CC0 results; read the description and skip any that mention music, a song, a voice line or a game.
- **Process every file with ffmpeg:** 48 kHz, 16-bit PCM WAV; mono for one-shots, stereo for loops/crowds/ambience; trim leading silence (`silenceremove`, start under 10 ms); one-shots max 4 s, loops 10-30 s;
  5 ms fade-in, 30 ms fade-out (loops: none, cut at a quiet point); peak-normalise to -1 dBFS. Each file under 1.5 MB.
- **Credits:** one line per file in `LICENSES.csv`: `path,freesound_id,url,author,license,seconds,notes`.
- **SYNTH rows** (17 Dec 2026: the first run had no Freesound key and made 63 sounds with code): replace each with a REAL CC0 recording (Freesound, or Wikimedia Commons CC0/public domain); keep the synth file only if no real one fits, and leave the row SYNTH.
- **Done:** set Status to OK / NOT FOUND (+ a 3-word reason), `git pull --rebase`, commit "engine/sfx: N sounds (CC0)", push to `main`. Report what's missing.

## Wanted
| Status | File | What | First used in |
|---|---|---|---|
| SYNTH | fire/crackle_loop.wav | soft cosy fireplace crackle, loopable 15-30 s, stereo | Ep23 |
| SYNTH | fire/whoosh_big.wav | big fire ignition WHOOSH (flames bursting up) | Ep23 |
| SYNTH | fire/whoosh_small.wav | small flame flare / lighter whoosh | Ep23 |
| SYNTH | fire/extinguish_hiss.wav | fire going out: extinguisher spray or water-on-fire hiss, 1-2 s | Ep23 |
| TODO | home/coffee_slurp.wav | one loud sip/slurp from a mug | Ep23 |
| SYNTH | home/toaster_pop.wav | toaster popping up | Ep23 |
| SYNTH | hospital/monitor_beep.wav | heart monitor, 3-4 steady beeps | Ep23 |
| OK | people/baby_cry.wav | newborn cry, 1-3 s, no words | Ep23 |
| TODO | people/baby_coo.wav | baby coo or tiny giggle | Ep23 |
| SYNTH | meme/deep_boom.wav | the "vine boom" style hit: one deep bass boom, ~1 s (a CC0 sound-alike) | Ep23 |
| SYNTH | meme/crickets.wav | crickets chirping, awkward-silence gag, 2-3 s | Ep23 |
| TODO | meme/cartoon_scream.wav | short comedic male panic scream "AAAH", under 1.5 s | Ep23 |
| SYNTH | meme/rimshot.wav | drum rimshot "ba-dum-tss" | Ep21 |
| SYNTH | christmas/sleigh_bells.wav | sleigh bells shaking, 2-3 s, no melody | Ep21 |
| TODO | crowd/groan.wav | a crowd groaning "uuugh" at a bad joke | Ep21 |
| TODO | crowd/laugh_big.wav | a crowd laughing hard, 2-3 s | Ep21 |
| SYNTH | impact/wood_crash.wav | something big crashing through a wooden wall | Ep21 |
| TODO | crowd/kids_cheer.wav | a crowd of kids cheering/shouting, wordless, 2-3 s | Ep22 |
| TODO | crowd/chant_big.wav | a big crowd chanting/stomping in rhythm, wordless | Ep22 |
| SYNTH | home/page_flip.wav | one paper page / calendar flip | Ep22 |
| SYNTH | home/clock_tick.wav | a wall clock ticking, loopable ~5 s | Ep22 |
| SYNTH | people/party_horn.wav | a party noisemaker blow | Ep22 |
| SYNTH | impact/thud.wav | soft body/object thud | library |
| SYNTH | impact/bonk.wav | cartoon head bonk | library |
| SYNTH | impact/glass_break.wav | glass breaking | library |
| SYNTH | impact/metal_clang.wav | metal pipe/pan clang | library |
| SYNTH | whoosh/swish_fast.wav | fast air swish (a punch, a throw) | library |
| SYNTH | whoosh/swoosh_transition.wav | a smooth transition whoosh, ~0.8 s | library |
| SYNTH | cartoon/boing.wav | spring boing | library |
| SYNTH | cartoon/slide_whistle_down.wav | slide whistle falling | library |
| SYNTH | cartoon/slide_whistle_up.wav | slide whistle rising | library |
| SYNTH | cartoon/pop.wav | bubble/cork pop | library |
| SYNTH | cartoon/sparkle.wav | magic sparkle/twinkle | library |
| SYNTH | cartoon/record_scratch.wav | vinyl record scratch | library |
| SYNTH | cartoon/sad_trombone.wav | "wah wah wah" sad trombone (CC0 performance only) | library |
| SYNTH | cartoon/ding_correct.wav | correct-answer ding | library |
| SYNTH | cartoon/buzzer_wrong.wav | wrong-answer buzzer | library |
| SYNTH | cartoon/clown_horn.wav | bicycle/clown horn honk | library |
| TODO | crowd/gasp.wav | a crowd gasping | library |
| TODO | crowd/aww.wav | a crowd going "awww" (wordless) | library |
| OK | crowd/applause.wav | applause, 3-5 s | library |
| TODO | crowd/murmur_loop.wav | crowd murmur/walla, loopable | library |
| TODO | crowd/playground_loop.wav | kids playing in a playground, loopable | library |
| TODO | people/footsteps_run.wav | running footsteps on pavement | library |
| TODO | people/footsteps_walk.wav | walking footsteps on pavement | library |
| TODO | people/snow_steps.wav | footsteps crunching in snow | library |
| OK | people/yawn.wav | a big yawn | library |
| OK | people/snore.wav | a snore (2-3 breaths) | library |
| OK | people/sneeze.wav | one sneeze | library |
| TODO | people/hiccup.wav | one hiccup | library |
| OK | people/gulp.wav | a nervous gulp/swallow | library |
| TODO | people/kid_laugh.wav | a child laughing | library |
| TODO | people/scream_female.wav | short scream, wordless | library |
| SYNTH | people/whistle.wav | a person whistling for attention (two notes) | library |
| TODO | home/door_open.wav | a door opening | library |
| TODO | home/door_slam.wav | a door slamming | library |
| SYNTH | home/door_knock.wav | three knocks on a door | library |
| SYNTH | home/doorbell.wav | a doorbell (ding-dong) | library |
| SYNTH | home/phone_buzz.wav | a phone vibrating | library |
| SYNTH | home/notification.wav | a short phone notification pop | library |
| SYNTH | home/typing.wav | keyboard typing, ~3 s | library |
| SYNTH | home/kettle_whistle.wav | kettle whistling | library |
| SYNTH | home/microwave_ding.wav | microwave finished beep/ding | library |
| SYNTH | home/dishes_clatter.wav | plates/cutlery clatter | library |
| SYNTH | home/fork_clink.wav | a fork on a plate | library |
| SYNTH | home/chair_creak.wav | a chair creaking | library |
| SYNTH | home/light_switch.wav | a light switch click | library |
| SYNTH | home/tv_static.wav | TV static, ~2 s | library |
| SYNTH | home/camera_shutter.wav | a camera shutter click | library |
| SYNTH | town/car_horn.wav | a car horn honk | library |
| TODO | town/car_start.wav | a car engine starting | library |
| SYNTH | town/bike_bell.wav | a bicycle bell | library |
| SYNTH | town/school_bell.wav | a school bell ringing | library |
| SYNTH | town/church_bell.wav | one church bell toll | library |
| SYNTH | town/siren.wav | a siren passing (no melody) | library |
| SYNTH | nature/birds_loop.wav | morning birds, loopable | library |
| SYNTH | nature/wind_loop.wav | wind, loopable | library |
| SYNTH | nature/rain_loop.wav | rain, loopable | library |
| SYNTH | nature/thunder.wav | one thunder crack + rumble | library |
| SYNTH | nature/splash.wav | a splash into water | library |
| SYNTH | nature/bubbles.wav | water bubbling | library |
| TODO | animal/dog_bark.wav | a dog barking twice | library |
| TODO | animal/cat_meow.wav | a cat meow | library |
| TODO | animal/rooster.wav | a rooster crow | library |
| TODO | animal/penguin.wav | penguin calls/squawk | library |
| TODO | animal/goat_scream.wav | a goat bleat/scream | library |
| SYNTH | spooky/heartbeat.wav | a heartbeat, 4-6 beats | library |
| SYNTH | spooky/door_creak.wav | a slow door creak | library |
| SYNTH | spooky/drone_hit.wav | a low cinematic hit/boom | library |
| SYNTH | magic/glitch.wav | a digital glitch | library |
| SYNTH | magic/zap.wav | an electric zap | library |
| SYNTH | magic/power_up.wav | a rising power-up sweep (no melody) | library |
| SYNTH | magic/rewind.wav | a tape rewind | library |
| SYNTH | ui/swipe.wav | a soft swipe | library |
