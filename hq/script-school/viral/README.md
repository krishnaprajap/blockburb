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
