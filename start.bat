@echo off
echo ========================================
echo    AppPamet - Pametova aplikace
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

echo Instalace zavislosti...
call npm install
if %errorlevel% neq 0 (
    echo CHYBA: Nepodarilo se nainstalovat zavislosti!
    pause
    exit /b 1
)

echo.
echo Spusteni aplikace...
echo.
call npm run electron-dev

pause
