# Viral script bank (started 10 Dec 2026)
Why (owner, 10 Dec 2026: "you can give way better scripts"): my scripts were written from titles and view counts. I had never read
the real scripts of the niche's current hits, and YouTube blocks Claude's cloud machine from downloading captions.
- `raw/` comes from the owner's PC: `.\research.cmd` (code: `engine/research/`; the video list: `engine/research/targets.txt`).
  Per video: `<id>.info.json` (views, length, channel...), `<id>.txt` (transcript, one timed line per sentence), `<id>.words.json`
  (every word with its time), `<id>.jpg` (contact sheet: the first 5 s frame by frame + one frame every 5 s), and `index.tsv`.
  The transcripts come from Whisper (`small.en`) on the PC: YouTube's caption server answers 429 to downloaders (first run, 10 Dec 2026).
  Re-running only fetches what is missing.
- Next (Claude): readable transcripts with timings -> what the hits do at 0-5 s (hook), 5-20 s (where our videos lose a third,
  hq/ANALYTICS.md) and at the payoff -> the bank of patterns + the PROCESS.md rules they prove.
