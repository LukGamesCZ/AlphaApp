# AppPamet Backend API

RESTful API pro AppPamet desktopovou aplikaci.

## Funkce

- 🔐 **Autentifikace** - JWT tokeny, bcrypt hashování
- 📝 **Poznámky** - CRUD operace, vyhledávání, oblíbené
- 🗂️ **Kategorie** - Správa kategorií s barevným označením
- 📤 **Export/Import** - JSON export a import dat
- 🔒 **Bezpečnost** - Rate limiting, CORS, Helmet
- 📊 **Validace** - Express-validator pro vstupní data

## Instalace

### Požadavky
- Node.js 16+
- MySQL databáze

### Kroky

1. **Instalace závislostí**
   ```bash
   cd backend
   npm install
   ```

2. **Nastavení prostředí**
   ```bash
   cp env.example .env
   # Upravte .env soubor podle potřeby
   ```

3. **Spuštění serveru**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

4. **Seed databáze (volitelné)**
   ```bash
   npm run seed
   ```

## API Endpoints

### Autentifikace
- `POST /api/auth/register` - Registrace
- `POST /api/auth/login` - Přihlášení
- `GET /api/auth/verify` - Ověření tokenu

### Poznámky
- `GET /api/notes` - Seznam poznámek
- `GET /api/notes/:id` - Konkrétní poznámka
- `POST /api/notes` - Vytvoření poznámky
- `PUT /api/notes/:id` - Aktualizace poznámky
- `DELETE /api/notes/:id` - Smazání poznámky
- `PATCH /api/notes/:id/favorite` - Přepnutí oblíbené

### Kategorie
- `GET /api/categories` - Seznam kategorií
- `GET /api/categories/:id` - Konkrétní kategorie
- `POST /api/categories` - Vytvoření kategorie
- `PUT /api/categories/:id` - Aktualizace kategorie
- `DELETE /api/categories/:id` - Smazání kategorie
- `GET /api/categories/:id/stats` - Statistiky kategorie

### Export/Import
- `GET /api/export/notes` - Export poznámek
- `POST /api/export/notes` - Import poznámek

## Konfigurace

### Environment proměnné

```env
# Server
PORT=5000
NODE_ENV=development

# Databáze
DB_HOST=cz1.helkor.eu
DB_PORT=3306
DB_USER=u2027_JlwndGD1rq
DB_PASSWORD=5!Y8Yja5Z3lRKxKZdYjjzHD+
DB_NAME=s2027_apppamet

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h

# Bezpečnost
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=http://localhost:3000
```

## Bezpečnost

- **JWT tokeny** pro autentifikaci
- **bcrypt** pro hashování hesel
- **Rate limiting** proti DDoS útokům
- **CORS** pro cross-origin requests
- **Helmet** pro HTTP hlavičky
- **Input validace** pomocí express-validator

## Databáze

### Struktura tabulek

```sql
-- Uživatelé
users (id, email, password, created_at, updated_at)

-- Kategorie
categories (id, user_id, name, color, created_at, updated_at)

-- Poznámky
notes (id, user_id, category_id, title, content, is_favorite, created_at, updated_at)
```

### Vztahy
- Jeden uživatel má mnoho kategorií a poznámek
- Jedna kategorie má mnoho poznámek
- Poznámka může patřit k jedné kategorii (volitelné)

## Vývoj

### Spuštění v development módu
```bash
npm run dev
```

### Testování
```bash
npm test
```

### Linting
```bash
npm run lint
```

## Deployment

### Docker
```bash
docker build -t apppamet-backend .
docker run -p 5000:5000 apppamet-backend
```

### PM2
```bash
npm install -g pm2
pm2 start server.js --name apppamet-backend
```

## Monitoring

- Health check endpoint: `GET /health`
- Logging pomocí Morgan
- Error handling s detailními chybami v development módu

## Podpora

Pro podporu nebo hlášení chyb kontaktujte vývojáře.
