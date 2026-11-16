@echo off
title CGM Infused installeren
echo CGM Infused installeren...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1"
echo.
pause
