# Render on the owner's Windows PC (GPU, about 1 minute per episode)
Tested 3 Dec 2026 on the owner's own PC (repo at `C:\Users\asus\blockburb\blockburb`). Use **PowerShell**, one command at a time.
Never paste `&&` (PowerShell 5 rejects it). If a command shows `^S` in front, press Esc and retype it.

## Once per PC
```
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```
Close and reopen PowerShell, then:
```
git clone https://github.com/krishnaprajap/blockburb.git      # log in as the repo owner
cd blockburb
pip install numpy scipy pillow
cd engine
npm i playwright
npx playwright install chromium
cd ..
Copy-Item (Get-Command python).Source ((Split-Path (Get-Command python).Source) + "\python3.exe")   # finish.sh calls python3
```
Font: double-click `engine\web\Anton.ttf` -> Install (captions use it).
If a render stops with "Executable doesn't exist ... ms-playwright" (Playwright updated itself): run `npx playwright install chromium` once, then the render command again.

## Every episode: ONE command (PowerShell, in the repo folder)
```
cd C:\Users\asus\blockburb\blockburb      # Asus PC   (Deepak PC: cd C:\Users\deepak\blockburb)
.\render.cmd eu\episodes\v1.03-<name>
```
It does everything in order and stops with a red "STOPPED at ..." line if a step fails (send Claude a screenshot):
get the latest from GitHub -> render all frames (GPU) -> music + sound -> pad voice -> mix -> final video + captions + QA -> commit -> pull -> push.
Each episode folder has an `episode.json` (title, frames, seconds, audio script) that Claude writes.
- Only redo the captions/audio/video (no frame render): `.\render.cmd eu\episodes\v1.03-<name> -FinishOnly`
- Render without pushing: add `-NoPush`.
- Always type the FULL episode folder (eu\episodes\... or town\episodes\...); never run it from inside another episode's folder.
Good result: 1080x1920, 30 fps, freeze/black "none", loudness about -14.1 LUFS, `out/qa_sheet.jpg` written.
Then the last lines: **VIDEO CHECK GREEN** = ready to post (`out/videocheck.txt`); RED = don't post, send Claude a screenshot.
Step 1b: the render only starts if Claude's render gate (`engine/gate.sh render`) passed on this exact version (`gate.ok`); `-FinishOnly` skips that check.

## Manual steps (only if render.cmd is not available)
git pull; cd eu\episodes\<id>; $env:GPU="1"; node ..\..\..\engine\render.mjs frames "0-<frames-1>"; python <audio script>;
ffmpeg -y -i voice.wav -af apad=whole_dur=<seconds> -ar 48000 -ac 1 work/voice28.wav; python ..\..\..\engine\mix.py work/voice28.wav work/music.wav work/sfx.wav;
& "C:\Program Files\Git\bin\bash.exe" ../../../engine/finish.sh "<title>"; git add out; git commit -m "..."; git pull; git push  (one command per line)
Mistakes seen: see `hq/LESSONS.md`.
