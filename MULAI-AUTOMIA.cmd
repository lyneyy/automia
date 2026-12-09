@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Pasang Node.js versi 24 terlebih dahulu, lalu buka file ini lagi.
  pause
  exit /b 1
)
echo Buka http://127.0.0.1:4173 setelah pesan Automia siap muncul.
node local/server.mjs
pause
