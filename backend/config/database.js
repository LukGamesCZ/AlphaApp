const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: 'cz1.helkor.eu',
  port: 3306,
  user: 'u2027_JlwndGD1rq',
  password: '5!Y8Yja5Z3lRKxKZdYjjzHD+',
  database: 's2027_apppamet',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Vytvoření connection pool
const pool = mysql.createPool(dbConfig);

// Test připojení
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Databázové připojení úspěšné');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Chyba při připojení k databázi:', error.message);
    return false;
  }
};

// Vytvoření tabulek
const createTables = async () => {
  try {
    // Tabulka uživatelů
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Tabulka kategorií
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        color VARCHAR(7) DEFAULT '#3b82f6',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_category (user_id, name)
      )
    `);

    // Tabulka poznámek
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS notes (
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
      )
    `);

    console.log('✅ Databázové tabulky byly vytvořeny nebo ověřeny');
  } catch (error) {
    console.error('❌ Chyba při vytváření tabulek:', error);
  }
};

module.exports = {
  pool,
  testConnection,
  createTables
};
