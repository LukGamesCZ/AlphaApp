import mysql from 'mysql2/promise';

class DatabaseService {
  constructor() {
    this.config = {
      host: 'cz1.helkor.eu',
      port: 3306,
      user: 'u2027_JlwndGD1rq',
      password: '5!Y8Yja5Z3lRKxKZdYjjzHD+',
      database: 's2027_apppamet',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      acquireTimeout: 60000,
      timeout: 60000,
      reconnect: true
    };
    
    this.pool = null;
    this.initializePool();
  }

  async initializePool() {
    try {
      this.pool = mysql.createPool(this.config);
      console.log('Databázové připojení inicializováno');
      
      // Test připojení
      await this.testConnection();
      
      // Vytvoření tabulek pokud neexistují
      await this.createTables();
    } catch (error) {
      console.error('Chyba při inicializaci databáze:', error);
    }
  }

  async testConnection() {
    try {
      const connection = await this.pool.getConnection();
      console.log('Databázové připojení úspěšné');
      connection.release();
    } catch (error) {
      console.error('Chyba při testování databázového připojení:', error);
      throw error;
    }
  }

  async createTables() {
    try {
      // Tabulka uživatelů
      await this.pool.execute(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);

      // Tabulka kategorií
      await this.pool.execute(`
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
      await this.pool.execute(`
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

      console.log('Databázové tabulky byly vytvořeny nebo ověřeny');
    } catch (error) {
      console.error('Chyba při vytváření tabulek:', error);
    }
  }

  // Uživatelské operace
  async createUser(email, hashedPassword) {
    try {
      const [result] = await this.pool.execute(
        'INSERT INTO users (email, password) VALUES (?, ?)',
        [email, hashedPassword]
      );
      return result.insertId;
    } catch (error) {
      console.error('Chyba při vytváření uživatele:', error);
      throw error;
    }
  }

  async getUserByEmail(email) {
    try {
      const [rows] = await this.pool.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0] || null;
    } catch (error) {
      console.error('Chyba při hledání uživatele podle emailu:', error);
      throw error;
    }
  }

  async getUserById(id) {
    try {
      const [rows] = await this.pool.execute(
        'SELECT * FROM users WHERE id = ?',
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      console.error('Chyba při hledání uživatele podle ID:', error);
      throw error;
    }
  }

  // Kategorie operace
  async createCategory(userId, name, color = '#3b82f6') {
    try {
      const [result] = await this.pool.execute(
        'INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)',
        [userId, name, color]
      );
      return result.insertId;
    } catch (error) {
      console.error('Chyba při vytváření kategorie:', error);
      throw error;
    }
  }

  async getCategoriesByUserId(userId) {
    try {
      const [rows] = await this.pool.execute(
        'SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC',
        [userId]
      );
      return rows;
    } catch (error) {
      console.error('Chyba při načítání kategorií:', error);
      throw error;
    }
  }

  async updateCategory(categoryId, name, color) {
    try {
      await this.pool.execute(
        'UPDATE categories SET name = ?, color = ? WHERE id = ?',
        [name, color, categoryId]
      );
      return true;
    } catch (error) {
      console.error('Chyba při aktualizaci kategorie:', error);
      throw error;
    }
  }

  async deleteCategory(categoryId) {
    try {
      await this.pool.execute(
        'DELETE FROM categories WHERE id = ?',
        [categoryId]
      );
      return true;
    } catch (error) {
      console.error('Chyba při mazání kategorie:', error);
      throw error;
    }
  }

  // Poznámky operace
  async createNote(userId, title, content, categoryId = null) {
    try {
      const [result] = await this.pool.execute(
        'INSERT INTO notes (user_id, title, content, category_id) VALUES (?, ?, ?, ?)',
        [userId, title, content, categoryId]
      );
      return result.insertId;
    } catch (error) {
      console.error('Chyba při vytváření poznámky:', error);
      throw error;
    }
  }

  async getNotesByUserId(userId, categoryId = null, searchTerm = null) {
    try {
      let query = `
        SELECT n.*, c.name as category_name, c.color as category_color 
        FROM notes n 
        LEFT JOIN categories c ON n.category_id = c.id 
        WHERE n.user_id = ?
      `;
      let params = [userId];

      if (categoryId) {
        query += ' AND n.category_id = ?';
        params.push(categoryId);
      }

      if (searchTerm) {
        query += ' AND (n.title LIKE ? OR n.content LIKE ?)';
        params.push(`%${searchTerm}%`, `%${searchTerm}%`);
      }

      query += ' ORDER BY n.updated_at DESC';

      const [rows] = await this.pool.execute(query, params);
      return rows;
    } catch (error) {
      console.error('Chyba při načítání poznámek:', error);
      throw error;
    }
  }

  async getNoteById(noteId, userId) {
    try {
      const [rows] = await this.pool.execute(
        'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.id = ? AND n.user_id = ?',
        [noteId, userId]
      );
      return rows[0] || null;
    } catch (error) {
      console.error('Chyba při načítání poznámky:', error);
      throw error;
    }
  }

  async updateNote(noteId, userId, title, content, categoryId = null) {
    try {
      await this.pool.execute(
        'UPDATE notes SET title = ?, content = ?, category_id = ? WHERE id = ? AND user_id = ?',
        [title, content, categoryId, noteId, userId]
      );
      return true;
    } catch (error) {
      console.error('Chyba při aktualizaci poznámky:', error);
      throw error;
    }
  }

  async deleteNote(noteId, userId) {
    try {
      await this.pool.execute(
        'DELETE FROM notes WHERE id = ? AND user_id = ?',
        [noteId, userId]
      );
      return true;
    } catch (error) {
      console.error('Chyba při mazání poznámky:', error);
      throw error;
    }
  }

  async toggleFavorite(noteId, userId) {
    try {
      await this.pool.execute(
        'UPDATE notes SET is_favorite = NOT is_favorite WHERE id = ? AND user_id = ?',
        [noteId, userId]
      );
      return true;
    } catch (error) {
      console.error('Chyba při změně oblíbené poznámky:', error);
      throw error;
    }
  }

  async getFavoriteNotes(userId) {
    try {
      const [rows] = await this.pool.execute(
        'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.user_id = ? AND n.is_favorite = TRUE ORDER BY n.updated_at DESC',
        [userId]
      );
      return rows;
    } catch (error) {
      console.error('Chyba při načítání oblíbených poznámek:', error);
      throw error;
    }
  }

  // Uzavření připojení
  async close() {
    if (this.pool) {
      await this.pool.end();
      console.log('Databázové připojení uzavřeno');
    }
  }
}

export const databaseService = new DatabaseService();
