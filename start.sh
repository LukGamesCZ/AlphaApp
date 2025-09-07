#!/bin/bash

echo "========================================"
echo "   AppPamet - Paměťová aplikace"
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

echo "Instalace závislostí..."
npm install
if [ $? -ne 0 ]; then
    echo "CHYBA: Nepodařilo se nainstalovat závislosti!"
    exit 1
fi

echo
echo "Spuštění aplikace..."
echo
npm run electron-dev
