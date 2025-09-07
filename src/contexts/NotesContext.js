import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { notesService } from '../services/notesService';
import toast from 'react-hot-toast';

const NotesContext = createContext();

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};

export const NotesProvider = ({ children }) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // Načtení poznámek při změně uživatele
  useEffect(() => {
    if (user) {
      loadNotes();
      loadCategories();
    } else {
      setNotes([]);
      setCategories([]);
    }
  }, [user]);

  // Filtrování poznámek při změně filtru
  useEffect(() => {
    if (user) {
      loadNotes();
    }
  }, [searchTerm, selectedCategory, favoritesOnly, user]);

  const loadNotes = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const notesData = await notesService.getNotes({
        categoryId: selectedCategory,
        search: searchTerm,
        favoritesOnly: favoritesOnly
      });
      setNotes(notesData);
    } catch (error) {
      console.error('Chyba při načítání poznámek:', error);
      toast.error('Chyba při načítání poznámek');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    if (!user) return;
    
    try {
      const categoriesData = await notesService.getCategories();
      setCategories(categoriesData);
    } catch (error) {
      console.error('Chyba při načítání kategorií:', error);
      toast.error('Chyba při načítání kategorií');
    }
  };

  const createNote = async (title, content, categoryId = null) => {
    if (!user) return { success: false };
    
    try {
      const newNote = await notesService.createNote(title, content, categoryId);
      setNotes(prevNotes => [newNote, ...prevNotes]);
      toast.success('Poznámka byla vytvořena');
      return { success: true, note: newNote };
    } catch (error) {
      console.error('Chyba při vytváření poznámky:', error);
      toast.error('Chyba při vytváření poznámky');
      return { success: false };
    }
  };

  const updateNote = async (noteId, title, content, categoryId = null) => {
    if (!user) return { success: false };
    
    try {
      const updatedNote = await notesService.updateNote(noteId, title, content, categoryId);
      setNotes(prevNotes => 
        prevNotes.map(note => 
          note.id === noteId ? { ...note, ...updatedNote } : note
        )
      );
      toast.success('Poznámka byla aktualizována');
      return { success: true, note: updatedNote };
    } catch (error) {
      console.error('Chyba při aktualizaci poznámky:', error);
      toast.error('Chyba při aktualizaci poznámky');
      return { success: false };
    }
  };

  const deleteNote = async (noteId) => {
    if (!user) return { success: false };
    
    try {
      await notesService.deleteNote(noteId);
      setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
      toast.success('Poznámka byla smazána');
      return { success: true };
    } catch (error) {
      console.error('Chyba při mazání poznámky:', error);
      toast.error('Chyba při mazání poznámky');
      return { success: false };
    }
  };

  const toggleFavorite = async (noteId) => {
    if (!user) return { success: false };
    
    try {
      const updatedNote = await notesService.toggleFavorite(noteId);
      setNotes(prevNotes => 
        prevNotes.map(note => 
          note.id === noteId ? updatedNote : note
        )
      );
      return { success: true };
    } catch (error) {
      console.error('Chyba při změně oblíbené poznámky:', error);
      toast.error('Chyba při změně oblíbené poznámky');
      return { success: false };
    }
  };

  const createCategory = async (name, color = '#3b82f6') => {
    if (!user) return { success: false };
    
    try {
      const newCategory = await notesService.createCategory(name, color);
      setCategories(prevCategories => [...prevCategories, newCategory]);
      toast.success('Kategorie byla vytvořena');
      return { success: true, category: newCategory };
    } catch (error) {
      console.error('Chyba při vytváření kategorie:', error);
      toast.error('Chyba při vytváření kategorie');
      return { success: false };
    }
  };

  const updateCategory = async (categoryId, name, color) => {
    if (!user) return { success: false };
    
    try {
      const updatedCategory = await notesService.updateCategory(categoryId, name, color);
      setCategories(prevCategories => 
        prevCategories.map(category => 
          category.id === categoryId ? updatedCategory : category
        )
      );
      toast.success('Kategorie byla aktualizována');
      return { success: true };
    } catch (error) {
      console.error('Chyba při aktualizaci kategorie:', error);
      toast.error('Chyba při aktualizaci kategorie');
      return { success: false };
    }
  };

  const deleteCategory = async (categoryId) => {
    if (!user) return { success: false };
    
    try {
      await notesService.deleteCategory(categoryId);
      setCategories(prevCategories => prevCategories.filter(category => category.id !== categoryId));
      setNotes(prevNotes => 
        prevNotes.map(note => 
          note.category_id === categoryId ? { ...note, category_id: null, category_name: null, category_color: null } : note
        )
      );
      toast.success('Kategorie byla smazána');
      return { success: true };
    } catch (error) {
      console.error('Chyba při mazání kategorie:', error);
      toast.error('Chyba při mazání kategorie');
      return { success: false };
    }
  };

  const exportNotes = async () => {
    if (!user) return { success: false };
    
    try {
      const exportData = await notesService.exportNotes();
      return { success: true, data: exportData };
    } catch (error) {
      console.error('Chyba při exportu poznámek:', error);
      toast.error('Chyba při exportu poznámek');
      return { success: false };
    }
  };

  const importNotes = async (importData) => {
    if (!user) return { success: false };
    
    try {
      const result = await notesService.importNotes(importData);
      if (result.success) {
        await loadNotes();
        await loadCategories();
        toast.success('Poznámky byly úspěšně importovány');
      }
      return result;
    } catch (error) {
      console.error('Chyba při importu poznámek:', error);
      toast.error('Chyba při importu poznámek');
      return { success: false };
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory(null);
    setFavoritesOnly(false);
  };

  const value = {
    notes,
    categories,
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    favoritesOnly,
    setFavoritesOnly,
    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    createCategory,
    updateCategory,
    deleteCategory,
    exportNotes,
    importNotes,
    clearFilters,
    loadNotes,
    loadCategories
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
};
