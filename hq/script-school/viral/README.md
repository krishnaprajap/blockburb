# Viral script bank (started 10 Dec 2026)
Why (owner, 10 Dec 2026: "you can give way better scripts"): my scripts were written from titles and view counts. I had never read
the real scripts of the niche's current hits, and YouTube blocks Claude's cloud machine from downloading captions.
- `raw/` comes from the owner's PC: `.\research.cmd` (code: `engine/research/`; the video list: `engine/research/targets.txt`).
  Per video: `<id>.info.json` (views, length, channel...), `<id>.txt` (transcript, one timed line per sentence), `<id>.words.json`
  (every word with its time), `<id>.jpg` (contact sheet: the first 5 s frame by frame + one frame every 5 s), and `index.tsv`.
  The transcripts come from Whisper (`small.en`) on the PC: YouTube's caption server answers 429 to downloaders (first run, 10 Dec 2026).
  Re-running only fetches what is missing.
- **Done 10 Dec 2026 (42 of 42):** the beats of the key hits + what they share are in `hq/script-school/outliers.md` (VIRAL BANK,
  WHAT THE 42 HITS SAY). Numbers: `python3 engine/research/analyze.py` (add `--ours <words.json>:<seconds>` to compare ours).
  Headlines: the short hits speak 3.8 words/s (ours 2.9); 41 of 42 ask no question in the first 5 s; hookscore gives their hooks a median 39
  (none reaches the gate's 65); their proofs are named two-beat gags and one comes back as the last line.
- Re-run with a new list: edit `engine/research/targets.txt` (ids from vidIQ outliers or a channel's Shorts tab), the owner runs `.\research.cmd`.
- **`local/` (10 Dec 2026): video files the owner already has.** On the PC they go in `research-videos\` in the repo folder (gitignored: the
  videos never leave the PC; any names; a subfolder's name = the channel; zips are unpacked), then `.\research.cmd`. If that folder is empty
  and the YouTube list is done, a folder window opens and the owner picks where the videos are (first run 10 Dec found the folder empty).
  More folders: `engine/research/videos.txt` (one per line, `~` = the user folder, `| N` = expected count: far more lists them by
  subfolder and asks first, so the owner's own phone videos never go to GitHub by accident). 10 Dec: `~/Downloads/Mobile Devices | 37`. Same files per video as raw/, plus
  `<id>.f0.jpg` (frame 0, 540x960), `<id>.shots.jpg` (the first 2 s at 10 points, then every shot as its first | last frame + camera move)
  and `<id>.shots.json` (every cut, shot lengths, camera zoom/pan per shot, light + colour, the sound in 0-3 s). Id = file name slug + 6 characters.
  Numbers: `python3 engine/research/analyze.py --dir local`. Our own renders the same way, to compare:
  `python3 engine/research/grab.py --study <mp4> --out <dir> --no-transcript`, then `analyze.py --dir <dir>`.
  The cut finder found all 30 known cuts of our ep06 (+2 real cuts inside code shots, 0 false) and passes `grab.py --selftest`
  (a made-up video with known cuts, a zoom, a pan and a flash that is not a cut). New YouTube targets get the shot files too;
  the 42 done before 10 Dec don't (they are not downloaded again for it).
