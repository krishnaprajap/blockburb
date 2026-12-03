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

## Every episode (from the repo folder; v1.02 shown, change folder, script and title)
```
git pull
cd eu\episodes\v1.02-words
$env:GPU="1"
node ..\..\..\engine\render.mjs frames "0-845"
python audio_v102.py
ffmpeg -y -i voice.wav -af apad=whole_dur=28.2 -ar 48000 -ac 1 work/voice28.wav
python ..\..\..\engine\mix.py work/voice28.wav work/music.wav work/sfx.wav
& "C:\Program Files\Git\bin\bash.exe" ../../../engine/finish.sh "Earth Update v1.02 - 10,000 Words a Day"
git add out
git commit -m "v1.02 final render"
git push
```
Good result: 1080x1920, 30 fps, freeze/black "none", loudness about -14.1 LUFS, `out/qa_sheet.jpg` written.
Captions in a plain font instead of Anton = old finish.sh (it now bundles the font itself; just re-run finish.sh, no re-render). Errors seen: `which`/`dirname` not found = Git Bash command run in PowerShell; `work/music.wav` missing = the audio script step was skipped.
