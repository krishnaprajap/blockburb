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
# RED RULE: only a version that passed Claude's RENDER gate (every check, every frame) gets rendered (gate.ok is written by engine/gate.sh).
# -FinishOnly (re-encode only, frames untouched) skips this check.
if (-not $FinishOnly) { Step "1b/7 Claude's checks passed on this exact version" {
  $g = $null; try { $g = Get-Content (Join-Path $EpDir "gate.ok") -Raw | ConvertFrom-Json } catch { $g = $null }
  $h = (node "$Eng\gatehash.mjs" $EpDir | Out-String).Trim()
  if (-not $g -or $g.hash -ne $h -or $g.mode -ne "render" -or -not $g.green) {
    Write-Host "This version did NOT pass Claude's render check. Don't render: tell Claude 'run the render gate and push'." -ForegroundColor Red
    # the PC's copy can differ from GitHub (a half-finished merge, a local edit, a stray file): show Claude exactly what differs
    Write-Host "What this PC has (send Claude this screenshot): hash here $h, gate.ok $($g.hash)" -ForegroundColor Yellow
    git --no-pager log -1 --format="on: %D | last commit: %h %s"
    git fetch -q origin main
    Write-Host "files that differ from GitHub main:" -ForegroundColor Yellow
    git --no-pager diff --stat origin/main -- engine $Episode
    git status --short -- engine $Episode
    $global:LASTEXITCODE = 1
  } else { Write-Host "passed ($h)" -ForegroundColor Green }
} }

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
    # commit only when out/ has something new: a test's out/ never goes to GitHub, and "git commit" with
    # nothing to save prints a red list of the PC's leftover files that looks like an error (TOWN-TEST 1)
    if (git status --porcelain out) {
      git add out
      # GitHub refuses the WHOLE push if one file is over 100 MB (TOWN Ep25's 121 MB video blocked every push after it, 21 Dec 2026):
      # a video that big stays on this PC only, the rest of out/ (checks, QA sheet) still goes up
      Get-ChildItem out -File | Where-Object { $_.Length -gt 95MB } | ForEach-Object {
        git rm --cached -q --ignore-unmatch "out/$($_.Name)"
        Write-Host "kept on this PC only (GitHub takes 100 MB max): out\$($_.Name)" -ForegroundColor Yellow }
      if (git diff --cached --name-only) { git commit -q -m "$($c.title): final render" }
    }
    else { Write-Host "nothing new to save (a test's video stays on this PC)" }
    $global:LASTEXITCODE = 0
    git pull --no-edit -q; if ($LASTEXITCODE -ne 0) { return }
    git push -q
  }
}
Write-Host ""; Write-Host "DONE. Video: $Episode\out\" -ForegroundColor Green
$vc = Join-Path $EpDir "out\videocheck.txt"
if ((Test-Path $vc) -and ((Get-Content $vc -TotalCount 1) -eq "GREEN")) { Write-Host "VIDEO CHECK GREEN: ready to post." -ForegroundColor Green }
else { Write-Host "VIDEO CHECK RED (or missing): DON'T POST. Send Claude a screenshot of the lines above." -ForegroundColor Red }
