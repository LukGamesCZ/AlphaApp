const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { testConnection, createTables } = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const notesRoutes = require('./routes/notes');
const categoriesRoutes = require('./routes/categories');
const exportRoutes = require('./routes/export');

const app = express();
const PORT = process.env.PORT || 5001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minut
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit každého IP na 100 requestů za windowMs
  message: {
    success: false,
    message: 'Příliš mnoho požadavků z této IP adresy, zkuste to znovu později.'
  }
});

app.use(limiter);

// CORS
app.use(cors({
  origin: (origin, callback) => callback(null, true),
  credentials: true
}));

// Compression
app.use(compression());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server je funkční',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/export', exportRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint nenalezen'
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  res.status(error.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'development' 
      ? error.message 
      : 'Interní chyba serveru'
  });
});

// Inicializace serveru
const startServer = async () => {
  try {
    // Test databázového připojení
    console.log('🔌 Testování databázového připojení...');
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ Nelze se připojit k databázi. Server se nespustí.');
      process.exit(1);
    }

    // Vytvoření tabulek
    console.log('🏗️  Vytváření databázových tabulek...');
    await createTables();

    // Spuštění serveru
    app.listen(PORT, () => {
      console.log('🚀 Server běží na portu', PORT);
      console.log('📡 API dostupné na:', `http://localhost:${PORT}/api`);
      console.log('🏥 Health check:', `http://localhost:${PORT}/health`);
      console.log('🌍 Prostředí:', process.env.NODE_ENV || 'development');
    });

  } catch (error) {
    console.error('❌ Chyba při spuštění serveru:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM přijat. Ukončuji server...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 SIGINT přijat. Ukončuji server...');
  process.exit(0);
});

// Spuštění serveru
startServer();
