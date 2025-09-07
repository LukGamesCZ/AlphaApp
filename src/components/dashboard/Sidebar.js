import React, { useState } from 'react';
import { useNotes } from '../../contexts/NotesContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Star, 
  Folder, 
  Plus, 
  Settings, 
  Download, 
  Upload,
  Trash2,
  Edit3
} from 'lucide-react';
import CategoryModal from '../modals/CategoryModal';

const Sidebar = ({ onNoteSelect, selectedNote, onCreateNote }) => {
  const { 
    categories, 
    createCategory, 
    updateCategory, 
    deleteCategory,
    exportNotes,
    importNotes,
    clearFilters,
    selectedCategory,
    setSelectedCategory,
    favoritesOnly,
    setFavoritesOnly
  } = useNotes();
  const { user } = useAuth();
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const handleCategoryClick = (categoryId) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const handleFavoritesClick = () => {
    setFavoritesOnly(!favoritesOnly);
  };

  const handleAllNotesClick = () => {
    clearFilters();
  };

  const handleCreateCategory = async (name, color) => {
    const result = await createCategory(name, color);
    if (result.success) {
      setShowCategoryModal(false);
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setShowCategoryModal(true);
  };

  const handleUpdateCategory = async (name, color) => {
    const result = await updateCategory(editingCategory.id, name, color);
    if (result.success) {
      setShowCategoryModal(false);
      setEditingCategory(null);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Opravdu chcete smazat tuto kategorii? Všechny poznámky v této kategorii budou přesunuty do "Všechny poznámky".')) {
      await deleteCategory(categoryId);
    }
  };

  const handleExport = async () => {
    const result = await exportNotes();
    if (result.success) {
      const dataStr = JSON.stringify(result.data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `apppamet-export-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        const text = await file.text();
        try {
          const data = JSON.parse(text);
          await importNotes(data);
        } catch (error) {
          console.error('Chyba při importu souboru:', error);
        }
      }
    };
    input.click();
  };

  return (
    <div className="flex flex-col h-full">
      {/* User Info */}
      <div className="p-4 border-b border-secondary-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium">
              {user?.email?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="font-medium text-secondary-900 truncate">
              {user?.email}
            </p>
            <p className="text-sm text-secondary-500">Přihlášen</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <nav className="p-4 space-y-2">
          {/* All Notes */}
          <button
            onClick={handleAllNotesClick}
            className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
              !selectedCategory && !favoritesOnly
                ? 'bg-primary-100 text-primary-700'
                : 'text-secondary-700 hover:bg-secondary-100'
            }`}
          >
            <Home className="w-5 h-5 mr-3" />
            Všechny poznámky
          </button>

          {/* Favorites */}
          <button
            onClick={handleFavoritesClick}
            className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
              favoritesOnly
                ? 'bg-primary-100 text-primary-700'
                : 'text-secondary-700 hover:bg-secondary-100'
            }`}
          >
            <Star className="w-5 h-5 mr-3" />
            Oblíbené
          </button>

          {/* Categories */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-secondary-500 uppercase tracking-wide">
                Kategorie
              </h3>
              <button
                onClick={() => setShowCategoryModal(true)}
                className="p-1 rounded hover:bg-secondary-100 transition-colors"
                title="Přidat kategorii"
              >
                <Plus className="w-4 h-4 text-secondary-500" />
              </button>
            </div>

            <div className="space-y-1">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className={`group flex items-center px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-secondary-700 hover:bg-secondary-100'
                  }`}
                >
                  <button
                    onClick={() => handleCategoryClick(category.id)}
                    className="flex items-center flex-1 text-left"
                  >
                    <div
                      className="w-3 h-3 rounded-full mr-3"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="truncate">{category.name}</span>
                  </button>
                  
                  <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditCategory(category)}
                      className="p-1 rounded hover:bg-secondary-200 transition-colors"
                      title="Upravit kategorii"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="p-1 rounded hover:bg-red-100 transition-colors"
                      title="Smazat kategorii"
                    >
                      <Trash2 className="w-3 h-3 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-secondary-200 space-y-2">
        <button
          onClick={onCreateNote}
          className="w-full btn-primary flex items-center justify-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nová poznámka
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleExport}
            className="btn-secondary flex items-center justify-center text-sm"
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </button>
          <button
            onClick={handleImport}
            className="btn-secondary flex items-center justify-center text-sm"
          >
            <Upload className="w-4 h-4 mr-1" />
            Import
          </button>
        </div>
      </div>

      {/* Category Modal */}
      {showCategoryModal && (
        <CategoryModal
          category={editingCategory}
          onSave={editingCategory ? handleUpdateCategory : handleCreateCategory}
          onClose={() => {
            setShowCategoryModal(false);
            setEditingCategory(null);
          }}
        />
      )}
    </div>
  );
};

export default Sidebar;
