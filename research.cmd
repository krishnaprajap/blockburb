@echo off
rem research.cmd : downloads the captions + contact sheets of the viral Shorts Claude picked (engine\research\targets.txt) and pushes them to GitHub.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0engine\research\research.ps1" %*
