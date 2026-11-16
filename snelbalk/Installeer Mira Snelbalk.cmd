@echo off
title Mira Snelbalk installeren
echo Mira Snelbalk installeren...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1"
echo.
pause
