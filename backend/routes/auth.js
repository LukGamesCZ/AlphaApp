const express = require('express');
const bcrypt = require('bcryptjs');
const { pool } = require('../config/database');
const { generateToken } = require('../middleware/auth');
const { validateRegister, validateLogin } = require('../middleware/validation');

const router = express.Router();

// Registrace
router.post('/register', validateRegister, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kontrola, zda uživatel již existuje
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Uživatel s tímto emailem již existuje'
      });
    }

    // Hashování hesla
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Vytvoření nového uživatele
    const [result] = await pool.execute(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );

    const userId = result.insertId;

    // Generování tokenu
    const token = generateToken(userId, email);

    res.status(201).json({
      success: true,
      message: 'Uživatel byl úspěšně vytvořen',
      token,
      user: {
        id: userId,
        email
      }
    });

  } catch (error) {
    console.error('Chyba při registraci:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba serveru při registraci'
    });
  }
});

// Přihlášení
router.post('/login', validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Najít uživatele podle emailu
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Neplatný email nebo heslo'
      });
    }

    const user = users[0];

    // Ověření hesla
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Neplatný email nebo heslo'
      });
    }

    // Generování tokenu
    const token = generateToken(user.id, user.email);

    res.json({
      success: true,
      message: 'Úspěšně přihlášen',
      token,
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.created_at
      }
    });

  } catch (error) {
    console.error('Chyba při přihlašování:', error);
    res.status(500).json({
      success: false,
      message: 'Chyba serveru při přihlašování'
    });
  }
});

// Ověření tokenu
router.get('/verify', async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token není poskytnut'
      });
    }

    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ověření uživatele v databázi
    const [users] = await pool.execute(
      'SELECT id, email, created_at FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Uživatel neexistuje'
      });
    }

    res.json({
      success: true,
      user: users[0]
    });

  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Neplatný token'
    });
  }
});

module.exports = router;
