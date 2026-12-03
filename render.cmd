@echo off
rem render.cmd <episode folder> : renders an episode on this PC and pushes it. Example: render.cmd eu\episodes\v1.03-night-shift
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0engine\render.ps1" %*
