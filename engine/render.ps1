# render.ps1 : ONE command to render an episode on the owner's Windows PC (graphics card) and push it to GitHub.
# Easiest:  .\render.cmd eu\episodes\v1.03-<name>        (from the repo folder, in PowerShell)
# Options:  -FinishOnly  (skip the frame render, only redo audio + captions + video)   -NoPush  (don't commit/push)
# Reads the episode's episode.json: { "title": "...", "frames": 840, "seconds": 28.0, "audio": "audio_v103.py" }
param([Parameter(Mandatory = $true)][string]$Episode, [switch]$FinishOnly, [switch]$NoPush)
$ErrorActionPreference = "Stop"
$Repo = Split-Path -Parent $PSScriptRoot
$Eng = Join-Path $Repo "engine"
$EngFwd = $Eng -replace '\\', '/'
function Step($name, [scriptblock]$cmd) {
  Write-Host ""; Write-Host "=== $name ===" -ForegroundColor Cyan
  $global:LASTEXITCODE = 0; & $cmd
  if ($LASTEXITCODE -ne 0) { Write-Host ""; Write-Host "STOPPED at: $name. Send Claude a screenshot of the red text above." -ForegroundColor Red; exit 1 }
}
Set-Location $Repo
# ---- check + fix EVERYTHING the render needs, all at once, before starting (owner, 3 Dec 2026)
Write-Host ""; Write-Host "=== 0/7 check the PC has everything ===" -ForegroundColor Cyan
$miss = @()
$Py = (Get-Command python -ErrorAction SilentlyContinue).Source
if (-not $Py -or $Py -like "*WindowsApps*") { $miss += "Python (install from python.org, tick 'Add python.exe to PATH')" }
else {
  & $Py -c "import numpy, scipy, PIL" 2>$null
  if ($LASTEXITCODE -ne 0) { Write-Host "installing numpy scipy pillow..."; & $Py -m pip install -q numpy scipy pillow }
  $env:PYTHON = $Py -replace '\\', '/'
}
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { $miss += "ffmpeg (winget install ffmpeg, then reopen PowerShell)" }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $miss += "Node.js (nodejs.org)" }
else {
  Push-Location $Eng
  if (-not (Test-Path "node_modules\playwright")) { npm i -s playwright }
  $exe = node -e "console.log(require('playwright').chromium.executablePath())" 2>$null
  if (-not $exe -or -not (Test-Path $exe)) { Write-Host "installing the render browser..."; npx playwright install chromium }
  Pop-Location
}
if ($miss.Count) { Write-Host "Missing on this PC (install these, then run the same command again):" -ForegroundColor Red; $miss | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }; exit 1 }
Write-Host "all good" -ForegroundColor Green
Step "1/7 get the latest from GitHub (new episodes + fixes)" { git pull --no-edit }
$EpDir = Join-Path $Repo $Episode
$Cfg = Join-Path $EpDir "episode.json"
if (-not (Test-Path $Cfg)) { Write-Host "No episode.json in $Episode (check the folder name)" -ForegroundColor Red; exit 1 }
$c = Get-Content $Cfg -Raw | ConvertFrom-Json
$Bash = "C:\Program Files\Git\bin\bash.exe"
if (-not (Test-Path $Bash)) { $Bash = "bash" }
Write-Host "Episode: $($c.title)  ($($c.frames) frames, $($c.seconds) s)" -ForegroundColor Green

Set-Location $EpDir
$env:GPU = "1"
$last = [int]$c.frames - 1
if (-not $FinishOnly) { Step "2/7 render all frames on the graphics card" { node "$Eng\render.mjs" frames "0-$last" } }
Step "3/7 music + sound effects" { python $c.audio }
Step "4/7 pad the voice to the video length" { ffmpeg -y -loglevel error -i voice.wav -af "apad=whole_dur=$($c.seconds)" -ar 48000 -ac 1 work/voice28.wav }
Step "5/7 mix voice + music + sound" { python "$Eng\mix.py" work/voice28.wav work/music.wav work/sfx.wav }
Step "6/7 final video + captions + QA" { & $Bash "$EngFwd/finish.sh" "$($c.title)" }
if (-not $NoPush) {
  Step "7/7 save to GitHub" {
    git add out; git commit -q -m "$($c.title): final render"; $global:LASTEXITCODE = 0
    git pull --no-edit; if ($LASTEXITCODE -ne 0) { return }
    git push
  }
}
Write-Host ""; Write-Host "DONE. Video: $Episode\out\" -ForegroundColor Green
Write-Host "Good result: 1080x1920, freeze/black none, about -14 LUFS." -ForegroundColor Green
