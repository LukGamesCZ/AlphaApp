import React, { useState, useEffect } from 'react';
import { useNotes } from '../../contexts/NotesContext';
import { 
  Save, 
  Trash2, 
  Star, 
  StarOff, 
  Folder,
  X,
  Check
} from 'lucide-react';
import { format } from 'date-fns';
import { cs } from 'date-fns/locale';

const NoteEditor = ({ note, isCreating, onNoteSaved, onNoteDeleted }) => {
  const { 
    categories, 
    createNote, 
    updateNote, 
    deleteNote, 
    toggleFavorite 
  } = useNotes();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setCategoryId(note.category_id || null);
      setIsFavorite(note.is_favorite || false);
    } else if (isCreating) {
      setTitle('');
      setContent('');
      setCategoryId(null);
      setIsFavorite(false);
    }
  }, [note, isCreating]);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) return;

    setSaving(true);
    try {
      if (isCreating) {
        const result = await createNote(title.trim(), content.trim(), categoryId);
        if (result.success) {
          onNoteSaved(result.note);
        }
      } else if (note) {
        const result = await updateNote(note.id, title.trim(), content.trim(), categoryId);
        if (result.success) {
          onNoteSaved(result.note);
        }
      }
    } catch (error) {
      console.error('Chyba při ukládání poznámky:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!note) return;

    setSaving(true);
    try {
      const result = await deleteNote(note.id);
      if (result.success) {
        onNoteDeleted();
      }
    } catch (error) {
      console.error('Chyba při mazání poznámky:', error);
    } finally {
      setSaving(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!note) return;

    const result = await toggleFavorite(note.id);
    if (result.success) {
      setIsFavorite(!isFavorite);
    }
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'dd. MM. yyyy HH:mm', { locale: cs });
    } catch {
      return 'Neznámé datum';
    }
  };

  if (!note && !isCreating) {
    return (
      <div className="h-full flex items-center justify-center bg-secondary-50">
        <div className="text-center">
          <div className="text-secondary-400 mb-4">
            <Folder className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">
            Vyberte poznámku
          </h3>
          <p className="text-secondary-600">
            Vyberte poznámku ze seznamu nebo vytvořte novou
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-secondary-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Název poznámky..."
              className="w-full text-xl font-semibold bg-transparent border-none outline-none placeholder-secondary-400"
            />
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            {note && (
              <button
                onClick={handleToggleFavorite}
                className={`p-2 rounded-lg transition-colors ${
                  isFavorite 
                    ? 'text-yellow-500 hover:bg-yellow-50' 
                    : 'text-secondary-400 hover:bg-secondary-100'
                }`}
                title={isFavorite ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}
              >
                {isFavorite ? (
                  <Star className="w-5 h-5 fill-current" />
                ) : (
                  <StarOff className="w-5 h-5" />
                )}
              </button>
            )}

            <button
              onClick={handleSave}
              disabled={saving || (!title.trim() && !content.trim())}
              className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {saving ? 'Ukládání...' : 'Uložit'}
            </button>

            {note && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="btn-danger flex items-center"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Smazat
              </button>
            )}
          </div>
        </div>

        {/* Category and Date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <select
              value={categoryId || ''}
              onChange={(e) => setCategoryId(e.target.value ? parseInt(e.target.value) : null)}
              className="px-3 py-1 border border-secondary-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Bez kategorie</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {note && (
            <div className="text-sm text-secondary-500">
              <div>Vytvořeno: {formatDate(note.created_at)}</div>
              <div>Upraveno: {formatDate(note.updated_at)}</div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Začněte psát svou poznámku..."
          className="w-full h-full resize-none border-none outline-none text-secondary-900 placeholder-secondary-400"
          style={{ minHeight: '400px' }}
        />
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-secondary-900 mb-4">
              Smazat poznámku
            </h3>
            <p className="text-secondary-600 mb-6">
              Opravdu chcete smazat tuto poznámku? Tato akce je nevratná.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-secondary flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Zrušit
              </button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="btn-danger flex-1"
              >
                {saving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Trash2 className="w-4 h-4 mr-2" />
                )}
                {saving ? 'Mazání...' : 'Smazat'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
