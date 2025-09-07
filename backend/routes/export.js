const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Všechny routes vyžadují autentifikaci
router.use(authenticateToken);

// Export poznámek
router.get('/notes', async (req, res) => {
  try {
    const userId = req.user.id;

    // Získat všechny poznámky uživatele
    const [notes] = await pool.execute(`
      SELECT n.*, c.name as category_name, c.color as category_color 
      FROM notes n 
      LEFT JOIN categories c ON n.category_id = c.id 
      WHERE n.user_id = ? 
      ORDER BY n.created_at ASC
    `, [userId]);

    // Získat všechny kategorie uživatele
    const [categories] = await pool.execute(
      'SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC',
      [userId]
    );

    const exportData = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      user: {
        id: userId,
        email: req.user.email
      },
      categories: categories,
      notes: notes.map(note => ({
        title: note.title,
        content: note.content,
        category_name: note.category_name,
        is_favorite: note.is_favorite,
        created_at: note.created_at,
        updated_at: note.updated_at
      }))
    };

    res.json({
      success: true,
      data: exportData
    });

  } catch (error) {
    console.error('Chyba při exportu poznámek:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při exportu poznámek'
    });
  }
});

// Import poznámek
router.post('/notes', async (req, res) => {
  try {
    const userId = req.user.id;
    const importData = req.body;

    // Validace import dat
    if (!importData || !importData.notes || !Array.isArray(importData.notes)) {
      return res.status(400).json({
        success: false,
        message: 'Neplatný formát importu'
      });
    }

    let importedCount = 0;
    let errorCount = 0;
    const errors = [];

    // Import kategorií
    const categoryMap = {};
    if (importData.categories && Array.isArray(importData.categories)) {
      for (const category of importData.categories) {
        try {
          // Kontrola, zda kategorie již existuje
          const [existingCategories] = await pool.execute(
            'SELECT id FROM categories WHERE name = ? AND user_id = ?',
            [category.name, userId]
          );

          if (existingCategories.length === 0) {
            const [result] = await pool.execute(
              'INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)',
              [userId, category.name, category.color || '#3b82f6']
            );
            categoryMap[category.name] = result.insertId;
          } else {
            categoryMap[category.name] = existingCategories[0].id;
          }
        } catch (error) {
          console.error('Chyba při importu kategorie:', error);
          errors.push(`Chyba při importu kategorie "${category.name}": ${error.message}`);
        }
      }
    }

    // Import poznámek
    for (const note of importData.notes) {
      try {
        if (!note.title && !note.content) {
          errors.push('Poznámka musí mít alespoň název nebo obsah');
          errorCount++;
          continue;
        }

        const categoryId = note.category_name ? categoryMap[note.category_name] : null;

        await pool.execute(
          'INSERT INTO notes (user_id, title, content, category_id, is_favorite) VALUES (?, ?, ?, ?, ?)',
          [
            userId,
            note.title || '',
            note.content || '',
            categoryId,
            note.is_favorite || false
          ]
        );

        importedCount++;
      } catch (error) {
        console.error('Chyba při importu poznámky:', error);
        errors.push(`Chyba při importu poznámky "${note.title}": ${error.message}`);
        errorCount++;
      }
    }

    res.json({
      success: true,
      message: `Import dokončen: ${importedCount} poznámek importováno, ${errorCount} chyb`,
      data: {
        importedCount,
        errorCount,
        errors: errors.slice(0, 10) // Pouze prvních 10 chyb
      }
    });

  } catch (error) {
    console.error('Chyba při importu poznámek:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba při importu poznámek'
    });
  }
});

module.exports = router;
