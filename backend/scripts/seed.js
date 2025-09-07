const bcrypt = require('bcryptjs');
const { pool, testConnection } = require('../config/database');
require('dotenv').config();

async function seedDatabase() {
  try {
    console.log('🌱 Spouštění seed databáze...');

    // Test připojení
    const connected = await testConnection();
    if (!connected) {
      console.error('❌ Nelze se připojit k databázi');
      process.exit(1);
    }

    // Vytvoření demo uživatele
    console.log('👤 Vytváření demo uživatele...');
    
    const demoEmail = 'demo@apppamet.cz';
    const demoPassword = 'demo123';
    
    // Kontrola, zda demo uživatel již existuje
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [demoEmail]
    );

    let userId;
    if (existingUsers.length > 0) {
      userId = existingUsers[0].id;
      console.log('✅ Demo uživatel již existuje');
    } else {
      const hashedPassword = await bcrypt.hash(demoPassword, 12);
      const [result] = await pool.execute(
        'INSERT INTO users (email, password) VALUES (?, ?)',
        [demoEmail, hashedPassword]
      );
      userId = result.insertId;
      console.log('✅ Demo uživatel vytvořen');
    }

    // Vytvoření demo kategorií
    console.log('📁 Vytváření demo kategorií...');
    
    const categories = [
      { name: 'Prace', color: '#3b82f6' },
      { name: 'Osobni', color: '#10b981' },
      { name: 'Napady', color: '#f59e0b' },
      { name: 'Studium', color: '#8b5cf6' }
    ];

    const categoryMap = {};
    for (const category of categories) {
      const [existingCategories] = await pool.execute(
        'SELECT id FROM categories WHERE name = ? AND user_id = ?',
        [category.name, userId]
      );

      if (existingCategories.length === 0) {
        const [result] = await pool.execute(
          'INSERT INTO categories (user_id, name, color) VALUES (?, ?, ?)',
          [userId, category.name, category.color]
        );
        categoryMap[category.name] = result.insertId;
        console.log(`✅ Kategorie "${category.name}" vytvořena`);
      } else {
        categoryMap[category.name] = existingCategories[0].id;
        console.log(`✅ Kategorie "${category.name}" již existuje`);
      }
    }

    // Vytvoření demo poznámek
    console.log('📝 Vytváření demo poznámek...');
    
    const demoNotes = [
      {
        title: 'Vitejte v AppPamet!',
        content: `Toto je vase prvni poznamka v AppPamet aplikaci.

Funkce aplikace:
• Vytvareni a upravy poznamek
• Organizace do kategorii
• Vyhledavani v poznamkach
• Export a import dat
• Ozna covani oblibenych poznamek

Zacnete vytvarenim svych vlastnich poznamek!`,
        category: null,
        isFavorite: true
      },
      {
        title: 'Dulezite schuzky',
        content: `Pondeli 9:00 - Tymova schuze
Streda 14:00 - Prezentace projektu
Patek 10:00 - Jednani s klientem

Pripravit:
- Prezentace pro stredu
- Materialy pro klienta
- Aktualizace statusu projektu`,
        category: 'Prace',
        isFavorite: false
      },
      {
        title: 'Nakupni seznam',
        content: `Potraviny:
- Chleb
- Mleko
- Vejce
- Ovoce
- Zelenina

Drogerie:
- Zubni pasta
- Sampon
- Toaletni papir`,
        category: 'Osobni',
        isFavorite: false
      },
      {
        title: 'Napady na nove funkce',
        content: `Mozna vylepseni pro AppPamet:
• Stitky pro poznamky
• Pripominky a notifikace
• Synchronizace mezi zarizenimi
• Tematicke vzhledy
• Klavesove zkratky
• Vlozeni obrazku
• Markdown podpora`,
        category: 'Napady',
        isFavorite: true
      },
      {
        title: 'Studijni materialy',
        content: `Knihy k precteni:
1. Clean Code - Robert C. Martin
2. Design Patterns - Gang of Four
3. JavaScript: The Good Parts

Online kurzy:
- React Advanced Patterns
- Node.js Best Practices
- Database Design`,
        category: 'Studium',
        isFavorite: false
      }
    ];

    for (const note of demoNotes) {
      const [existingNotes] = await pool.execute(
        'SELECT id FROM notes WHERE title = ? AND user_id = ?',
        [note.title, userId]
      );

      if (existingNotes.length === 0) {
        const categoryId = note.category ? categoryMap[note.category] : null;
        
        await pool.execute(
          'INSERT INTO notes (user_id, title, content, category_id, is_favorite) VALUES (?, ?, ?, ?, ?)',
          [userId, note.title, note.content, categoryId, note.isFavorite]
        );
        
        console.log(`✅ Poznámka "${note.title}" vytvořena`);
      } else {
        console.log(`✅ Poznámka "${note.title}" již existuje`);
      }
    }

    console.log('\n🎉 Seed databáze dokončen!');
    console.log('\n📋 Demo údaje:');
    console.log(`Email: ${demoEmail}`);
    console.log(`Heslo: ${demoPassword}`);
    console.log('\n📊 Statistiky:');
    console.log(`- ${categories.length} kategorií`);
    console.log(`- ${demoNotes.length} poznámek`);

  } catch (error) {
    console.error('❌ Chyba při seed databáze:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

// Spuštění seed skriptu
seedDatabase();
