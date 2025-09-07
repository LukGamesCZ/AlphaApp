#!/bin/bash

echo "========================================"
echo "   AppPamet - Kompletní aplikace"
echo "========================================"
echo

echo "Kontrola Node.js..."
if ! command -v node &> /dev/null; then
    echo "CHYBA: Node.js není nainstalován!"
    echo "Stáhněte si Node.js z https://nodejs.org/"
    exit 1
fi

echo "Node.js je nainstalován."
echo

echo "========================================"
echo "   Instalace a spuštění Backend API"
echo "========================================"
echo

cd backend
echo "Instalace backend závislostí..."
npm install
if [ $? -ne 0 ]; then
    echo "CHYBA: Nepodařilo se nainstalovat backend závislosti!"
    exit 1
fi

echo "Spuštění backend serveru..."
npm run dev &
BACKEND_PID=$!

echo "Čekání na spuštění backend serveru..."
sleep 5

cd ..

echo "========================================"
echo "   Instalace a spuštění Frontend"
echo "========================================"
echo

echo "Instalace frontend závislostí..."
npm install
if [ $? -ne 0 ]; then
    echo "CHYBA: Nepodařilo se nainstalovat frontend závislosti!"
    kill $BACKEND_PID
    exit 1
fi

echo
echo "Spuštění Electron aplikace..."
echo
npm run electron-dev

# Cleanup při ukončení
kill $BACKEND_PID
