@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Pasang Node.js 24 LTS lalu jalankan kembali.
  pause
  exit /b 1
)
echo Buka http://127.0.0.1:4174 di browser komputer ini.
node website/serve.mjs
pause
