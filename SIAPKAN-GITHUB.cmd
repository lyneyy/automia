@echo off
setlocal
cd /d "%~dp0"
echo.
echo  Menyiapkan Automia untuk GitHub
echo  ===============================
echo.
where git >nul 2>nul
if errorlevel 1 (
  echo  Git belum terpasang. Unduh dari https://git-scm.com/download/win lalu jalankan file ini lagi.
  pause
  exit /b 1
)
rem Gambar lama yang tidak dipakai laporan mana pun
for %%F in (docs\gambar\v02_kalenderkan.png docs\gambar\v10_kalenderkan.png docs\gambar\v10_majemuk.png) do if exist "%%F" del /q "%%F"
if not exist .git git init -b main >nul
git add -A
rem Pastikan file rahasia tidak ikut
git ls-files --cached | findstr /i /r "local/data/ google-client.json client_secret survey/jawaban survey/hasil/ \.env" >nul
if not errorlevel 1 (
  echo  BERHENTI: ada file rahasia yang ikut terpilih. Periksa .gitignore, lalu jalankan lagi.
  git ls-files --cached | findstr /i /r "local/data/ google-client.json client_secret survey/jawaban survey/hasil/ \.env"
  git reset -q
  pause
  exit /b 1
)
git diff --cached --quiet
if errorlevel 1 (
  set "ID="
  git config user.email >nul 2>nul || set "ID=-c user.name=Kelompok9 -c user.email=kelompok9@users.noreply.github.com"
  git %ID% commit -q -m "Automia 2.0: asisten kerja berbahasa Indonesia dengan model AI yang dilatih sendiri"
  echo  Commit dibuat.
) else (
  echo  Tidak ada perubahan baru untuk di-commit.
)
echo.
echo  Langkah berikutnya:
echo   1. Buat repositori KOSONG di https://github.com/new (jangan centang README).
echo   2. Jalankan dua perintah ini di folder ini (ganti NAMA-AKUN):
echo        git remote add origin https://github.com/NAMA-AKUN/automia.git
echo        git push -u origin main
echo.
pause
