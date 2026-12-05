@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0atualizar-config.ps1"
if errorlevel 1 (
  echo Nao foi possivel atualizar a configuracao.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
