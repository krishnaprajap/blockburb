@echo off
rem research.cmd : makes the transcripts + contact sheets of the viral Shorts Claude picked (engine\research\targets.txt) and pushes them to GitHub.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0engine\research\research.ps1" %*
