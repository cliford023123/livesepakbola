@echo off
setlocal EnableDelayedExpansion
chcp 65001 >nul
title Setup Git ke GitHub - Polimdo

echo ============================================================
echo   SETUP GIT KE GITHUB - Politeknik Negeri Manado
echo ============================================================
echo.
echo Script ini akan:
echo   1. Konfigurasi identitas Git (nama dan email)
echo   2. Inisialisasi repo lokal (jika belum)
echo   3. Sambungkan ke repository GitHub
echo   4. Lakukan push pertama ke GitHub
echo.
echo PENTING: Saat 'git push' diminta password,
echo          paste Personal Access Token (PAT) Anda.
echo          JANGAN paste PAT ke script ini.
echo.
pause
echo.

REM ---------- Cek Git terinstall ----------
where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git tidak ditemukan di sistem.
    echo Silakan install Git dari: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [OK] Git terdeteksi.
git --version
echo.

REM ---------- Input pengguna ----------
set /p GIT_NAME=Masukkan nama lengkap Anda:
if "!GIT_NAME!"=="" (
    echo [ERROR] Nama tidak boleh kosong.
    pause
    exit /b 1
)

set /p GIT_EMAIL=Masukkan email GitHub Anda:
if "!GIT_EMAIL!"=="" (
    echo [ERROR] Email tidak boleh kosong.
    pause
    exit /b 1
)

set /p GH_USER=Masukkan username GitHub Anda:
if "!GH_USER!"=="" (
    echo [ERROR] Username GitHub tidak boleh kosong.
    pause
    exit /b 1
)

set /p GH_REPO=Masukkan nama repository GitHub:
if "!GH_REPO!"=="" (
    echo [ERROR] Nama repository tidak boleh kosong.
    pause
    exit /b 1
)

set /p PROJECT_DIR=Path folder project lokal (Enter = folder saat ini):
if "!PROJECT_DIR!"=="" set PROJECT_DIR=%CD%

echo.
echo ------------------------------------------------------------
echo  Ringkasan
echo ------------------------------------------------------------
echo  Nama         : !GIT_NAME!
echo  Email        : !GIT_EMAIL!
echo  GitHub User  : !GH_USER!
echo  Repository   : !GH_REPO!
echo  Folder       : !PROJECT_DIR!
echo  Remote URL   : https://github.com/!GH_USER!/!GH_REPO!.git
echo ------------------------------------------------------------
echo.
set /p CONFIRM=Lanjutkan? (Y/N):
if /i not "!CONFIRM!"=="Y" (
    echo Dibatalkan.
    pause
    exit /b 0
)

REM ---------- Mulai konfigurasi ----------
echo.
echo [1/6] Konfigurasi identitas Git...
git config --global user.name "!GIT_NAME!"
git config --global user.email "!GIT_EMAIL!"
git config --global init.defaultBranch main
echo       OK
echo.

echo [2/6] Aktifkan Windows Credential Manager...
git config --global credential.helper manager
echo       OK (Token akan disimpan otomatis setelah push pertama)
echo.

echo [3/6] Pindah ke folder project...
cd /d "!PROJECT_DIR!"
if errorlevel 1 (
    echo [ERROR] Folder tidak ditemukan: !PROJECT_DIR!
    pause
    exit /b 1
)
echo       Sekarang di: %CD%
echo.

echo [4/6] Inisialisasi repository...
if exist ".git" (
    echo       Repo Git sudah ada, lewati init.
) else (
    git init
    echo       OK
)
echo.

echo [5/6] Stage semua file dan buat commit...
git add .
git diff --cached --quiet
if errorlevel 1 (
    git commit -m "Initial commit dari setup-git-github.bat"
    echo       OK
) else (
    echo       Tidak ada perubahan untuk di-commit.
)
git branch -M main
echo.

echo [6/6] Set remote dan push ke GitHub...
git remote remove origin 2>nul
git remote add origin "https://github.com/!GH_USER!/!GH_REPO!.git"
echo.
echo ============================================================
echo  Saatnya push. Jika muncul jendela login GitHub:
echo    - Username : !GH_USER!
echo    - Password : PASTE Personal Access Token Anda
echo ============================================================
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo [GAGAL] Push tidak berhasil. Cek hal berikut:
    echo   - Repository "!GH_REPO!" sudah dibuat di github.com/new ?
    echo   - Repo GitHub harus kosong (jangan centang Add README).
    echo   - PAT punya scope "repo" dan belum expired ?
    echo   - Koneksi internet OK ?
    echo.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo  SELESAI! Repository sudah terhubung ke:
echo  https://github.com/!GH_USER!/!GH_REPO!
echo ============================================================
echo.
echo Untuk push berikutnya cukup jalankan:
echo   git add .
echo   git commit -m "pesan commit"
echo   git push
echo.
pause
endlocal
