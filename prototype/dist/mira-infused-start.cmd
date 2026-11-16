@echo off
REM Start de Mira Infused auto-injector nu (verborgen venster)
start "" powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%~dp0mira-infused-injector.ps1"
