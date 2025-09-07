const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { validateNote } = require('../middleware/validation');

const router = express.Router();

// Všechny routes vyžadují autentifikaci
router.use(authenticateToken);

// Získat všechny poznámky uživatele
router.get('/', async (req, res) => {
  try {
    const { categoryId, search, favoritesOnly } = req.query;
    const userId = req.user.id;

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

    if (search) {
      query += ' AND (n.title LIKE ? OR n.content LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (favoritesOnly === 'true') {
      query += ' AND n.is_favorite = TRUE';
    }

    query += ' ORDER BY n.updated_at DESC';

    const [rows] = await pool.execute(query, params);

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    console.error('Chyba při načítání poznámek:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při načítání poznámek'
    });
  }
});

// Získat konkrétní poznámku
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [rows] = await pool.execute(
      'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.id = ? AND n.user_id = ?',
      [id, userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Poznámka nenalezena'
      });
    }

    res.json({
      success: true,
      data: rows[0]
    });

  } catch (error) {
    console.error('Chyba při načítání poznámky:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při načítání poznámky'
    });
  }
});

// Vytvořit novou poznámku
router.post('/', validateNote, async (req, res) => {
  try {
    const { title, content, categoryId } = req.body;
    const userId = req.user.id;

    // Kontrola kategorie, pokud je poskytnuta
    if (categoryId) {
      const [categoryRows] = await pool.execute(
        'SELECT id FROM categories WHERE id = ? AND user_id = ?',
        [categoryId, userId]
      );

      if (categoryRows.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Kategorie neexistuje'
        });
      }
    }

    const [result] = await pool.execute(
      'INSERT INTO notes (user_id, title, content, category_id) VALUES (?, ?, ?, ?)',
      [userId, title || '', content || '', categoryId || null]
    );

    const noteId = result.insertId;

    // Získat vytvořenou poznámku s kategorií
    const [newNote] = await pool.execute(
      'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.id = ?',
      [noteId]
    );

    res.status(201).json({
      success: true,
      message: 'Poznámka byla vytvořena',
      data: newNote[0]
    });

  } catch (error) {
    console.error('Chyba při vytváření poznámky:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při vytváření poznámky'
    });
  }
});

// Aktualizovat poznámku
router.put('/:id', validateNote, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, categoryId } = req.body;
    const userId = req.user.id;

    // Kontrola, zda poznámka existuje a patří uživateli
    const [existingNotes] = await pool.execute(
      'SELECT id FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existingNotes.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Poznámka nenalezena'
      });
    }

    // Kontrola kategorie, pokud je poskytnuta
    if (categoryId) {
      const [categoryRows] = await pool.execute(
        'SELECT id FROM categories WHERE id = ? AND user_id = ?',
        [categoryId, userId]
      );

      if (categoryRows.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Kategorie neexistuje'
        });
      }
    }

    await pool.execute(
      'UPDATE notes SET title = ?, content = ?, category_id = ? WHERE id = ? AND user_id = ?',
      [title || '', content || '', categoryId || null, id, userId]
    );

    // Získat aktualizovanou poznámku
    const [updatedNote] = await pool.execute(
      'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Poznámka byla aktualizována',
      data: updatedNote[0]
    });

  } catch (error) {
    console.error('Chyba při aktualizaci poznámky:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při aktualizaci poznámky'
    });
  }
});

// Smazat poznámku
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await pool.execute(
      'DELETE FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Poznámka nenalezena'
      });
    }

    res.json({
      success: true,
      message: 'Poznámka byla smazána'
    });

  } catch (error) {
    console.error('Chyba při mazání poznámky:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při mazání poznámky'
    });
  }
});

// Přepnout oblíbenou poznámku
router.patch('/:id/favorite', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await pool.execute(
      'UPDATE notes SET is_favorite = NOT is_favorite WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Poznámka nenalezena'
      });
    }

    // Získat aktualizovanou poznámku
    const [updatedNote] = await pool.execute(
      'SELECT n.*, c.name as category_name, c.color as category_color FROM notes n LEFT JOIN categories c ON n.category_id = c.id WHERE n.id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Oblíbená poznámka byla aktualizována',
      data: updatedNote[0]
    });

  } catch (error) {
    console.error('Chyba při změně oblíbené poznámky:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při změně oblíbené poznámky'
    });
  }
});

module.exports = router;
