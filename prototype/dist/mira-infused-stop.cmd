@echo off
REM Stopt alleen de Mira Infused injector (andere PowerShell-processen blijven draaien)
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-CimInstance Win32_Process -Filter \"Name='powershell.exe'\" | Where-Object { $_.CommandLine -match 'mira-infused-injector' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
echo Injector gestopt.
pause
