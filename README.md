# AppPamet - Desktopová paměťová aplikace

Profesionální desktopová aplikace pro osobní paměť vyvinutá pomocí Electron, React a MySQL.

## Funkce

### 🔐 Uživatelské účty
- Registrace a přihlášení s validací emailu a hesla
- Bezpečné ukládání hesel pomocí bcrypt
- Automatické přihlašování

### 📝 Správa poznámek
- Vytváření, úpravy a mazání poznámek
- Třídění podle kategorií
- Označování oblíbených poznámek
- Vyhledávání v poznámkách
- Automatické ukládání

### 🗂️ Kategorizace
- Vytváření vlastních kategorií
- Barevné označení kategorií
- Správa kategorií (úpravy, mazání)

### 🔍 Vyhledávání
- Rychlé vyhledávání v názvech a obsahu poznámek
- Filtrování podle kategorií
- Zobrazení pouze oblíbených poznámek

### 📤 Export/Import
- Export poznámek do JSON souboru
- Import poznámek z JSON souboru
- Zachování kategorií při importu

### 🎨 Moderní UI
- Responzivní design inspirovaný Notion/Evernote
- Tmavý/světlý režim
- Intuitivní ovládání
- Klávesové zkratky

## Technologie

- **Frontend**: React 18, Tailwind CSS, Lucide React
- **Backend**: Node.js, Electron
- **Databáze**: MySQL
- **Autentifikace**: bcrypt
- **Styling**: Tailwind CSS, Styled Components

## Instalace

### Požadavky
- Node.js (verze 16 nebo vyšší)
- MySQL databáze

### Kroky instalace

1. **Klonování repozitáře**
   ```bash
   git clone <repository-url>
   cd apppamet
   ```

2. **Instalace závislostí**
   ```bash
   npm install
   ```

3. **Nastavení databáze**
   - Databáze je již nakonfigurována s následujícími údaji:
     - Host: cz1.helkor.eu:3306
     - Databáze: s2027_apppamet
     - Uživatel: u2027_JlwndGD1rq
     - Heslo: 5!Y8Yja5Z3lRKxKZdYjjzHD+

4. **Spuštění v development módu**
   ```bash
   npm run electron-dev
   ```

5. **Sestavení pro produkci**
   ```bash
   npm run build
   npm run electron-pack
   ```

## Použití

### První spuštění
1. Spusťte aplikaci
2. Zaregistrujte se pomocí emailu a hesla
3. Začněte vytvářet poznámky

### Klávesové zkratky
- `Ctrl+N` - Nová poznámka
- `Ctrl+S` - Uložit poznámku
- `Ctrl+E` - Export poznámek
- `Ctrl+I` - Import poznámek
- `Ctrl+F` - Vyhledávání

### Kategorizace
1. Klikněte na tlačítko "+" vedle "Kategorie" v postranním panelu
2. Zadejte název kategorie
3. Vyberte barvu
4. Uložte kategorii

### Export/Import
- **Export**: Klikněte na "Export" v postranním panelu
- **Import**: Klikněte na "Import" a vyberte JSON soubor

## Struktura projektu

```
apppamet/
├── public/
│   ├── electron.js          # Electron main process
│   ├── preload.js           # Preload script
│   └── index.html           # HTML template
├── src/
│   ├── components/
│   │   ├── auth/            # Autentifikační komponenty
│   │   ├── dashboard/       # Hlavní dashboard
│   │   ├── modals/          # Modální okna
│   │   └── ui/              # UI komponenty
│   ├── contexts/            # React contexty
│   ├── services/            # API služby
│   └── App.js               # Hlavní React komponenta
├── package.json
└── README.md
```

## Bezpečnost

- Hesla jsou hashována pomocí bcrypt s 12 salt rounds
- Každý uživatel má přístup pouze ke svým poznámkám
- Tokeny mají omezenou platnost (24 hodin)
- Všechna data jsou bezpečně uložena v MySQL databázi

## Vývoj

### Přidání nové funkce
1. Vytvořte novou komponentu v `src/components/`
2. Přidejte potřebné API endpointy v `src/services/`
3. Aktualizujte contexty pokud je potřeba
4. Přidejte testy

### Debugging
- Pro development mód: `npm run electron-dev`
- DevTools jsou automaticky otevřeny v development módu
- Logy jsou zobrazovány v konzoli

## Podpora

Pro podporu nebo hlášení chyb kontaktujte vývojáře.

## Licence

Tento projekt je vytvořen pro vzdělávací účely.
