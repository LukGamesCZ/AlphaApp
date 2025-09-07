import { databaseService } from './databaseService';

class DemoDataService {
  async createDemoUser() {
    try {
      // Kontrola, zda demo uživatel již existuje
      const existingUser = await databaseService.getUserByEmail('demo@apppamet.cz');
      if (existingUser) {
        return existingUser;
      }

      // Vytvoření demo uživatele
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash('demo123', 12);
      const userId = await databaseService.createUser('demo@apppamet.cz', hashedPassword);
      
      if (userId) {
        // Vytvoření demo kategorií
        const workCategoryId = await databaseService.createCategory(userId, 'Práce', '#3b82f6');
        const personalCategoryId = await databaseService.createCategory(userId, 'Osobní', '#10b981');
        const ideasCategoryId = await databaseService.createCategory(userId, 'Nápady', '#f59e0b');

        // Vytvoření demo poznámek
        const demoNotes = [
          {
            title: 'Vítejte v AppPamet!',
            content: `Toto je vaše první poznámka v AppPamet aplikaci.

Funkce aplikace:
• Vytváření a úpravy poznámek
• Organizace do kategorií
• Vyhledávání v poznámkách
• Export a import dat
• Označování oblíbených poznámek

Začněte vytvářením svých vlastních poznámek!`,
            categoryId: null,
            isFavorite: true
          },
          {
            title: 'Důležité schůzky',
            content: `Pondělí 9:00 - Týmová schůze
Středa 14:00 - Prezentace projektu
Pátek 10:00 - Jednání s klientem

Připravit:
- Prezentace pro středu
- Materiály pro klienta
- Aktualizace statusu projektu`,
            categoryId: workCategoryId,
            isFavorite: false
          },
          {
            title: 'Nákupní seznam',
            content: `Potraviny:
- Chléb
- Mléko
- Vejce
- Ovoce
- Zelenina

Drogerie:
- Zubní pasta
- Šampon
- Toaletní papír`,
            categoryId: personalCategoryId,
            isFavorite: false
          },
          {
            title: 'Nápady na nové funkce',
            content: `Možná vylepšení pro AppPamet:
• Štítky pro poznámky
• Připomínky a notifikace
• Synchronizace mezi zařízeními
• Tematické vzhledy
• Klávesové zkratky
• Vložení obrázků
• Markdown podpora`,
            categoryId: ideasCategoryId,
            isFavorite: true
          }
        ];

        for (const note of demoNotes) {
          await databaseService.createNote(userId, note.title, note.content, note.categoryId);
        }

        console.log('Demo uživatel a data byla vytvořena');
        return await databaseService.getUserById(userId);
      }
    } catch (error) {
      console.error('Chyba při vytváření demo dat:', error);
    }
  }
}

export const demoDataService = new DemoDataService();
