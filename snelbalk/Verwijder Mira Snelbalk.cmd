@echo off
title Mira Snelbalk verwijderen
echo Mira Snelbalk verwijderen...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1" -Uninstall
echo.
pause
