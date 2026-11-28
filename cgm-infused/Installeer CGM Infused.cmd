@echo off
rem Fallback-starter. Gebruik liever 'Installeer CGM Infused.vbs' (start venstervrij).
rem Hier starten we PowerShell verborgen en sluiten dit venster meteen; de wizard verschijnt.
start "" powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0install.ps1"
