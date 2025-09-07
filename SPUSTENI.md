# 🚀 Spuštění AppPamet aplikace

## ✅ Aktuální stav

**Backend API server** běží na: `http://localhost:5001`  
**Frontend Electron aplikace** se spouští...

## 📋 Demo údaje

- **Email**: `demo@apppamet.cz`
- **Heslo**: `demo123`

## 🔧 Jak spustit aplikaci

### Automatické spuštění (doporučeno)
```bash
# Windows
start-full.bat

# Linux/macOS
./start-full.sh
```

### Manuální spuštění

#### 1. Backend API (Terminál 1)
```bash
cd backend
npm install
node server.js
```

#### 2. Frontend (Terminál 2)
```bash
npm install
npm run electron-dev
```

## 🧪 Testování API

Spusťte test script:
```bash
node test-api.js
```

Očekávaný výstup:
```
🧪 Testování API...
Status: 200
✅ API server je funkční!
```

## 🗄️ Databáze

**MySQL databáze** je externí a běží na:
- **Host**: cz1.helkor.eu:3306
- **Databáze**: s2027_apppamet
- **Uživatel**: u2027_JlwndGD1rq

## 📊 Demo data

V databázi jsou připravena demo data:
- **1 demo uživatel** (demo@apppamet.cz)
- **4 kategorie** (Práce, Osobní, Nápady, Studium)
- **5 demo poznámek**

## 🔍 Řešení problémů

### Backend neběží
```bash
# Zkontrolujte, zda port 5001 není používán
netstat -ano | findstr :5001

# Restartujte backend
cd backend
node server.js
```

### Frontend se nespustí
```bash
# Zkontrolujte závislosti
npm install

# Spusťte znovu
npm run electron-dev
```

### API chyby
- Zkontrolujte, zda backend běží na portu 5001
- Ověřte připojení k databázi
- Zkontrolujte console logy

## 🎯 Funkce aplikace

### ✅ Implementované
- **Registrace a přihlášení** s JWT autentifikací
- **CRUD operace** pro poznámky
- **Správa kategorií** s barevným označením
- **Vyhledávání** v poznámkách
- **Export/Import** do JSON
- **Oblíbené poznámky**
- **Moderní UI** s Tailwind CSS
- **Desktop aplikace** s Electron

### 🔒 Bezpečnost
- **bcrypt hashování** hesel
- **JWT tokeny** pro autentifikaci
- **Rate limiting** API
- **Input validace**
- **CORS ochrana**

## 📱 Použití

1. **Spusťte aplikaci** pomocí `start-full.bat`
2. **Přihlaste se** s demo údaji
3. **Vytvářejte poznámky** a organizujte je do kategorií
4. **Používejte vyhledávání** pro rychlé nalezení poznámek
5. **Exportujte data** pro zálohování

## 🆘 Podpora

Pokud máte problémy:
1. Zkontrolujte, zda backend běží na portu 5001
2. Ověřte připojení k internetu (pro databázi)
3. Restartujte aplikaci
4. Zkontrolujte console logy pro chyby

---

**AppPamet** - Vaše osobní paměťová aplikace je připravena k použití! 🎉
