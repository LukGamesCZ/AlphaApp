# 🚀 Instalace a spuštění AppPamet

## Rychlé spuštění

### Windows
1. Dvojklikněte na `start.bat`
2. Aplikace se automaticky nainstaluje a spustí

### Linux/macOS
1. Spusťte v terminálu: `./start.sh`
2. Aplikace se automaticky nainstaluje a spustí

## Manuální instalace

### Požadavky
- Node.js verze 16 nebo vyšší
- Internetové připojení pro databázi

### Kroky
1. **Instalace závislostí**
   ```bash
   npm install
   ```

2. **Spuštění instalačního skriptu**
   ```bash
   npm run install-app
   ```

3. **Spuštění aplikace**
   ```bash
   npm run electron-dev
   ```

## První použití

1. **Registrace**
   - Zaregistrujte se pomocí emailu a hesla
   - Heslo musí mít alespoň 6 znaků

2. **Demo účet**
   - Email: `demo@apppamet.cz`
   - Heslo: `demo123`

3. **Začátek práce**
   - Vytvořte svou první poznámku
   - Organizujte poznámky do kategorií
   - Používejte vyhledávání

## Funkce aplikace

### 📝 Poznámky
- Vytváření, úpravy a mazání poznámek
- Automatické ukládání
- Označování oblíbených poznámek

### 🗂️ Kategorie
- Vytváření vlastních kategorií
- Barevné označení
- Organizace poznámek

### 🔍 Vyhledávání
- Rychlé vyhledávání v názvech a obsahu
- Filtrování podle kategorií
- Zobrazení oblíbených poznámek

### 📤 Export/Import
- Export do JSON souboru
- Import z JSON souboru
- Zachování kategorií

## Klávesové zkratky

- `Ctrl+N` - Nová poznámka
- `Ctrl+S` - Uložit poznámku
- `Ctrl+E` - Export poznámek
- `Ctrl+I` - Import poznámek
- `Ctrl+F` - Vyhledávání

## Řešení problémů

### Aplikace se nespustí
1. Zkontrolujte, zda máte Node.js verzi 16+
2. Spusťte `npm install` znovu
3. Zkontrolujte internetové připojení

### Chyba databáze
- Databáze je hostována externě
- Zkontrolujte internetové připojení
- Zkuste restartovat aplikaci

### Problémy s Electron
- Zkuste smazat `node_modules` a spustit `npm install` znovu
- Restartujte počítač

## Sestavení pro produkci

```bash
npm run build
npm run electron-pack
```

Výsledné soubory najdete ve složce `dist/`.

## Podpora

Pro podporu nebo hlášení chyb kontaktujte vývojáře.

---

**AppPamet** - Profesionální desktopová aplikace pro osobní paměť
