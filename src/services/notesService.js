import { apiService } from './apiService';

class NotesService {
  async getNotes(filters = {}) {
    try {
      const response = await apiService.getNotes(filters);
      return response.data;
    } catch (error) {
      console.error('Chyba při načítání poznámek:', error);
      throw error;
    }
  }

  async getNoteById(noteId) {
    try {
      const response = await apiService.getNote(noteId);
      return response.data;
    } catch (error) {
      console.error('Chyba při načítání poznámky:', error);
      throw error;
    }
  }

  async createNote(title, content, categoryId = null) {
    try {
      const response = await apiService.createNote(title, content, categoryId);
      return response.data;
    } catch (error) {
      console.error('Chyba při vytváření poznámky:', error);
      throw error;
    }
  }

  async updateNote(noteId, title, content, categoryId = null) {
    try {
      const response = await apiService.updateNote(noteId, title, content, categoryId);
      return response.data;
    } catch (error) {
      console.error('Chyba při aktualizaci poznámky:', error);
      throw error;
    }
  }

  async deleteNote(noteId) {
    try {
      await apiService.deleteNote(noteId);
      return true;
    } catch (error) {
      console.error('Chyba při mazání poznámky:', error);
      throw error;
    }
  }

  async toggleFavorite(noteId) {
    try {
      const response = await apiService.toggleFavorite(noteId);
      return response.data;
    } catch (error) {
      console.error('Chyba při změně oblíbené poznámky:', error);
      throw error;
    }
  }

  async getCategories() {
    try {
      const response = await apiService.getCategories();
      return response.data;
    } catch (error) {
      console.error('Chyba při načítání kategorií:', error);
      throw error;
    }
  }

  async createCategory(name, color = '#3b82f6') {
    try {
      const response = await apiService.createCategory(name, color);
      return response.data;
    } catch (error) {
      console.error('Chyba při vytváření kategorie:', error);
      throw error;
    }
  }

  async updateCategory(categoryId, name, color) {
    try {
      const response = await apiService.updateCategory(categoryId, name, color);
      return response.data;
    } catch (error) {
      console.error('Chyba při aktualizaci kategorie:', error);
      throw error;
    }
  }

  async deleteCategory(categoryId) {
    try {
      await apiService.deleteCategory(categoryId);
      return true;
    } catch (error) {
      console.error('Chyba při mazání kategorie:', error);
      throw error;
    }
  }

  async exportNotes() {
    try {
      const response = await apiService.exportNotes();
      return response.data;
    } catch (error) {
      console.error('Chyba při exportu poznámek:', error);
      throw error;
    }
  }

  async importNotes(importData) {
    try {
      const response = await apiService.importNotes(importData);
      return response;
    } catch (error) {
      console.error('Chyba při importu poznámek:', error);
      return { success: false, message: error.message || 'Chyba při importu poznámek' };
    }
  }

  async searchNotes(searchTerm) {
    try {
      return await this.getNotes({ search: searchTerm });
    } catch (error) {
      console.error('Chyba při vyhledávání poznámek:', error);
      throw error;
    }
  }

  async getFavoriteNotes() {
    try {
      return await this.getNotes({ favoritesOnly: true });
    } catch (error) {
      console.error('Chyba při načítání oblíbených poznámek:', error);
      throw error;
    }
  }
}

export const notesService = new NotesService();
