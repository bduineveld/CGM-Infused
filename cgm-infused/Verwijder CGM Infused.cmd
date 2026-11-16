@echo off
title CGM Infused verwijderen
echo CGM Infused verwijderen...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1" -Uninstall
echo.
pause
