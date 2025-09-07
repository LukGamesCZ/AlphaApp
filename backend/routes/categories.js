const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { validateCategory } = require('../middleware/validation');

const router = express.Router();

// Všechny routes vyžadují autentifikaci
router.use(authenticateToken);

// Získat všechny kategorie uživatele
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC',
      [userId]
    );

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    console.error('Chyba při načítání kategorií:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při načítání kategorií'
    });
  }
});

// Získat konkrétní kategorii
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategorie nenalezena'
      });
    }

    res.json({
      success: true,
      data: rows[0]
    });

  } catch (error) {
    console.error('Chyba při načítání kategorie:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při načítání kategorie'
    });
  }
});

// Vytvořit novou kategorii
router.post('/', validateCategory, async (req, res) => {
  try {
    const { name, color = '#3b82f6' } = req.body;
    const userId = req.user.id;

    // Kontrola, zda kategorie se stejným názvem již existuje
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE name = ? AND user_id = ?',
      [name, userId]
    );

    if (existingCategories.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Kategorie s tímto názvem již existuje'
      });
    }

    const [result] = await pool.execute(
      'INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)',
      [userId, name, color]
    );

    const categoryId = result.insertId;

    // Získat vytvořenou kategorii
    const [newCategory] = await pool.execute(
      'SELECT * FROM categories WHERE id = ?',
      [categoryId]
    );

    res.status(201).json({
      success: true,
      message: 'Kategorie byla vytvořena',
      data: newCategory[0]
    });

  } catch (error) {
    console.error('Chyba při vytváření kategorie:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při vytváření kategorie'
    });
  }
});

// Aktualizovat kategorii
router.put('/:id', validateCategory, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;
    const userId = req.user.id;

    // Kontrola, zda kategorie existuje a patří uživateli
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existingCategories.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategorie nenalezena'
      });
    }

    // Kontrola, zda kategorie se stejným názvem již existuje (kromě aktuální)
    const [duplicateCategories] = await pool.execute(
      'SELECT id FROM categories WHERE name = ? AND user_id = ? AND id != ?',
      [name, userId, id]
    );

    if (duplicateCategories.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Kategorie s tímto názvem již existuje'
      });
    }

    await pool.execute(
      'UPDATE categories SET name = ?, color = ? WHERE id = ? AND user_id = ?',
      [name, color, id, userId]
    );

    // Získat aktualizovanou kategorii
    const [updatedCategory] = await pool.execute(
      'SELECT * FROM categories WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Kategorie byla aktualizována',
      data: updatedCategory[0]
    });

  } catch (error) {
    console.error('Chyba při aktualizaci kategorie:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při aktualizaci kategorie'
    });
  }
});

// Smazat kategorii
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Kontrola, zda kategorie existuje a patří uživateli
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existingCategories.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategorie nenalezena'
      });
    }

    // Smazat kategorii (poznámky budou přesunuty do "bez kategorie" díky ON DELETE SET NULL)
    await pool.execute(
      'DELETE FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    res.json({
      success: true,
      message: 'Kategorie byla smazána'
    });

  } catch (error) {
    console.error('Chyba při mazání kategorie:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při mazání kategorie'
    });
  }
});

// Získat statistiky kategorií
router.get('/:id/stats', async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Kontrola, zda kategorie existuje a patří uživateli
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existingCategories.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategorie nenalezena'
      });
    }

    // Počet poznámek v kategorii
    const [noteCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM notes WHERE category_id = ? AND user_id = ?',
      [id, userId]
    );

    // Počet oblíbených poznámek v kategorii
    const [favoriteCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM notes WHERE category_id = ? AND user_id = ? AND is_favorite = TRUE',
      [id, userId]
    );

    res.json({
      success: true,
      data: {
        totalNotes: noteCount[0].count,
        favoriteNotes: favoriteCount[0].count
      }
    });

  } catch (error) {
    console.error('Chyba při načítání statistik kategorie:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při načítání statistik kategorie'
    });
  }
});

module.exports = router;
