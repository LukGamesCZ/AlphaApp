# 🏗️ Architektura AppPamet aplikace

## Přehled systému

AppPamet je **full-stack desktopová aplikace** s následující architekturou:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   MySQL DB      │
│   (Electron +   │◄──►│   (Node.js +    │◄──►│   (Externí      │
│   React)        │    │   Express)      │    │   databáze)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🖥️ Frontend (Electron + React)

### Technologie
- **Electron** - Desktop framework
- **React 18** - UI knihovna
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **React Context** - State management
- **Lucide React** - Ikony

### Struktura
```
src/
├── components/          # React komponenty
│   ├── auth/           # Autentifikační komponenty
│   ├── dashboard/      # Hlavní dashboard
│   ├── modals/         # Modální okna
│   └── ui/             # UI komponenty
├── contexts/           # React contexty
├── services/           # API služby
├── hooks/              # Custom hooks
└── utils/              # Utility funkce
```

### Klíčové funkce
- **Autentifikace** - Přihlášení/registrace
- **Správa poznámek** - CRUD operace
- **Kategorizace** - Organizace poznámek
- **Vyhledávání** - Real-time vyhledávání
- **Export/Import** - JSON export/import

## 🔧 Backend API (Node.js + Express)

### Technologie
- **Node.js** - Runtime prostředí
- **Express.js** - Web framework
- **MySQL2** - Databázový driver
- **JWT** - Autentifikace
- **bcrypt** - Hashování hesel
- **Express Validator** - Validace

### Struktura
```
backend/
├── config/             # Konfigurace
├── middleware/         # Middleware funkce
├── routes/             # API routes
├── scripts/            # Utility skripty
└── server.js           # Hlavní server
```

### API Endpoints

#### Autentifikace
- `POST /api/auth/register` - Registrace
- `POST /api/auth/login` - Přihlášení
- `GET /api/auth/verify` - Ověření tokenu

#### Poznámky
- `GET /api/notes` - Seznam poznámek
- `POST /api/notes` - Vytvoření poznámky
- `PUT /api/notes/:id` - Aktualizace poznámky
- `DELETE /api/notes/:id` - Smazání poznámky
- `PATCH /api/notes/:id/favorite` - Přepnutí oblíbené

#### Kategorie
- `GET /api/categories` - Seznam kategorií
- `POST /api/categories` - Vytvoření kategorie
- `PUT /api/categories/:id` - Aktualizace kategorie
- `DELETE /api/categories/:id` - Smazání kategorie

#### Export/Import
- `GET /api/export/notes` - Export poznámek
- `POST /api/export/notes` - Import poznámek

## 🗄️ Databáze (MySQL)

### Konfigurace
- **Host**: cz1.helkor.eu:3306
- **Databáze**: s2027_apppamet
- **Uživatel**: u2027_JlwndGD1rq
- **Heslo**: 5!Y8Yja5Z3lRKxKZdYjjzHD+

### Struktura tabulek

#### users
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### categories
```sql
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  color VARCHAR(7) DEFAULT '#3b82f6',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_category (user_id, name)
);
```

#### notes
```sql
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  category_id INT,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_user_created (user_id, created_at),
  INDEX idx_user_category (user_id, category_id),
  FULLTEXT idx_search (title, content)
);
```

## 🔒 Bezpečnost

### Autentifikace
- **JWT tokeny** s 24hodinovou platností
- **bcrypt hashování** hesel (12 salt rounds)
- **Bearer token** autentifikace

### API bezpečnost
- **Rate limiting** - 100 requestů za 15 minut
- **CORS** - Cross-origin resource sharing
- **Helmet** - HTTP hlavičky
- **Input validace** - Express-validator

### Databáze
- **Prepared statements** - Ochrana proti SQL injection
- **Connection pooling** - Optimalizace připojení
- **UTF-8 kódování** - Podpora českých znaků

## 🚀 Spuštění aplikace

### 1. Backend API
```bash
cd backend
npm install
npm run dev
```
Server běží na: `http://localhost:5000`

### 2. Frontend (Electron)
```bash
npm install
npm run electron-dev
```

### 3. Kompletní spuštění
```bash
# Windows
start-full.bat

# Linux/macOS
./start-full.sh
```

## 📊 Demo údaje

Po spuštění seed skriptu jsou k dispozici:
- **Email**: demo@apppamet.cz
- **Heslo**: demo123
- **4 kategorie** (Práce, Osobní, Nápady, Studium)
- **5 demo poznámek**

## 🔄 Data flow

1. **Uživatel** provede akci v Electron aplikaci
2. **Frontend** pošle HTTP požadavek na backend API
3. **Backend** ověří JWT token a zpracuje požadavek
4. **Backend** komunikuje s MySQL databází
5. **Backend** vrátí odpověď ve formátu JSON
6. **Frontend** aktualizuje UI podle odpovědi

## 🛠️ Vývoj

### Přidání nové funkce
1. Vytvořte API endpoint v backend/routes/
2. Přidejte frontend službu v src/services/
3. Aktualizujte React komponenty
4. Přidejte testy

### Debugging
- **Backend**: Logy v konzoli, Morgan middleware
- **Frontend**: React DevTools, Electron DevTools
- **Databáze**: MySQL query logy

## 📈 Škálovatelnost

### Backend
- **Connection pooling** pro databázi
- **Rate limiting** pro ochranu
- **Middleware** pro validaci
- **Error handling** pro robustnost

### Frontend
- **React Context** pro state management
- **Lazy loading** komponent
- **Memoization** pro optimalizaci
- **Electron** pro cross-platform

### Databáze
- **Indexy** pro rychlé vyhledávání
- **Foreign keys** pro integritu dat
- **UTF-8** pro mezinárodní podporu
- **Fulltext search** pro vyhledávání

---

**AppPamet** - Profesionální architektura připravená na rozšíření a škálování.
