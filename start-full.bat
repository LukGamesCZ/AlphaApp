@echo off
echo ========================================
echo    AppPamet - Kompletni aplikace
echo ========================================
echo.

echo Kontrola Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo CHYBA: Node.js neni nainstalovan!
    echo Stahnete si Node.js z https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js je nainstalovan.
echo.

echo ========================================
echo    Instalace a spusteni Backend API
echo ========================================
echo.

cd backend
echo Instalace backend zavislosti...
call npm install
if %errorlevel% neq 0 (
    echo CHYBA: Nepodarilo se nainstalovat backend zavislosti!
    pause
    exit /b 1
)

echo Spusteni backend serveru...
start "AppPamet Backend" cmd /k "npm run dev"

echo Cekani na spusteni backend serveru...
timeout /t 5 /nobreak >nul

cd ..

echo ========================================
echo    Instalace a spusteni Frontend
echo ========================================
echo.

echo Instalace frontend zavislosti...
call npm install
if %errorlevel% neq 0 (
    echo CHYBA: Nepodarilo se nainstalovat frontend zavislosti!
    pause
    exit /b 1
)

echo.
echo Spusteni Electron aplikace...
echo.
call npm run electron-dev

pause
