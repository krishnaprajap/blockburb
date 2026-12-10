# research.ps1 : ONE command on the owner's PC: studies (1) the video files in research-videos\ (the owner's own: they stay on
# this PC, gitignored) and (2) the viral Shorts in engine/research/targets.txt (Claude picks them): per video the transcript
# (Whisper, on this PC) + a contact sheet + frame 0 + a shot sheet (cuts, camera, light), pushed to GitHub.
# YouTube blocks Claude's cloud machine, not a home PC.
# Easiest:  .\research.cmd        (from the repo folder, in PowerShell). About 1 minute a video. Safe to run again: it skips what it has.
# Options:  -Browser firefox  (only if it says YouTube wants a sign-in)   -NoPush  (don't commit/push)
param([string]$Browser = "", [switch]$NoPush)
$ErrorActionPreference = "Stop"
$Repo = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
function Step($name, [scriptblock]$cmd) {
  Write-Host ""; Write-Host "=== $name ===" -ForegroundColor Cyan
  $global:LASTEXITCODE = 0; & $cmd
  if ($LASTEXITCODE -ne 0) { Write-Host ""; Write-Host "STOPPED at: $name. Send Claude a screenshot of the red text above." -ForegroundColor Red; exit 1 }
}
Set-Location $Repo
# ---- check + fix EVERYTHING it needs, all at once, before starting (owner, 3 Dec 2026)
Write-Host ""; Write-Host "=== 0/3 check the PC has everything ===" -ForegroundColor Cyan
$miss = @()
$Py = (Get-Command python -ErrorAction SilentlyContinue).Source
if (-not $Py -or $Py -like "*WindowsApps*") { $miss += "Python (install from python.org, tick 'Add python.exe to PATH')" }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { $miss += "ffmpeg (winget install ffmpeg, then reopen PowerShell)" }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $miss += "Node.js (nodejs.org)" }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { $miss += "Git (git-scm.com)" }
if ($miss.Count) { Write-Host "Missing on this PC (install these, then run the same command again):" -ForegroundColor Red; $miss | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }; exit 1 }
Write-Host "updating the YouTube downloader (yt-dlp, always the newest: YouTube changes often) + the speech-to-text tool..."
$global:LASTEXITCODE = 0
& $Py -m pip install -U -q "yt-dlp[default]"
if ($LASTEXITCODE -ne 0) { Write-Host "STOPPED: pip could not install yt-dlp. Send Claude a screenshot of the red text above." -ForegroundColor Red; exit 1 }
& $Py -c "import importlib.util as u, sys; sys.exit(0 if u.find_spec('faster_whisper') and u.find_spec('PIL') else 1)"
if ($LASTEXITCODE -ne 0) {
  Write-Host "installing faster-whisper (speech-to-text, once)..."; $global:LASTEXITCODE = 0
  & $Py -m pip install -q faster-whisper pillow
  if ($LASTEXITCODE -ne 0) { Write-Host "STOPPED: pip could not install faster-whisper. Send Claude a screenshot of the red text above." -ForegroundColor Red; exit 1 }
}
Write-Host "all good" -ForegroundColor Green
Step "1/3 get the latest from GitHub (Claude's video list)" { git pull --no-edit }
$GrabArgs = @("engine/research/grab.py")
if ($Browser) { $GrabArgs += @("--browser", $Browser) }
Step "2/3 per video: frames, shots, transcript (about 1 minute a video, one line per video)" { & $Py @GrabArgs }
if (-not $NoPush) {
  Step "3/3 save to GitHub" {
    git add hq/script-school/viral; git commit -q -m "research: viral Shorts transcripts + contact sheets"; $global:LASTEXITCODE = 0
    git pull --no-edit; if ($LASTEXITCODE -ne 0) { return }
    git push
  }
}
Write-Host ""; Write-Host "DONE. Tell Claude: research pushed." -ForegroundColor Green
