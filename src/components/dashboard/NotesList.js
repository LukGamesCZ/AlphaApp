import React from 'react';
import { useNotes } from '../../contexts/NotesContext';
import { Star, Clock, Folder } from 'lucide-react';
import { format } from 'date-fns';
import { cs } from 'date-fns/locale';

const NotesList = ({ onNoteSelect, selectedNote, searchTerm }) => {
  const { notes, loading } = useNotes();

  const filteredNotes = notes.filter(note => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      note.title.toLowerCase().includes(searchLower) ||
      note.content.toLowerCase().includes(searchLower)
    );
  });

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'dd. MM. yyyy', { locale: cs });
    } catch {
      return 'Neznámé datum';
    }
  };

  const getNotePreview = (content) => {
    if (!content) return 'Žádný obsah';
    return content.length > 100 ? content.substring(0, 100) + '...' : content;
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-secondary-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (filteredNotes.length === 0) {
    return (
      <div className="p-4 text-center">
        <div className="text-secondary-400 mb-2">
          <Folder className="w-12 h-12 mx-auto" />
        </div>
        <p className="text-secondary-600">
          {searchTerm ? 'Žádné poznámky neodpovídají vyhledávání' : 'Žádné poznámky'}
        </p>
        {!searchTerm && (
          <p className="text-sm text-secondary-500 mt-1">
            Vytvořte svou první poznámku
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-secondary-900">
            {searchTerm ? `Výsledky vyhledávání (${filteredNotes.length})` : 'Poznámky'}
          </h2>
          {searchTerm && (
            <p className="text-sm text-secondary-600">
              Hledáno: "{searchTerm}"
            </p>
          )}
        </div>

        <div className="space-y-2">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => onNoteSelect(note)}
              className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                selectedNote?.id === note.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-secondary-200 bg-white hover:border-secondary-300'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-secondary-900 truncate flex-1">
                  {note.title || 'Bez názvu'}
                </h3>
                {note.is_favorite && (
                  <Star className="w-4 h-4 text-yellow-500 fill-current ml-2 flex-shrink-0" />
                )}
              </div>

              <p className="text-sm text-secondary-600 mb-3 line-clamp-2">
                {getNotePreview(note.content)}
              </p>

              <div className="flex items-center justify-between text-xs text-secondary-500">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatDate(note.updated_at)}
                </div>
                
                {note.category_name && (
                  <div className="flex items-center">
                    <div
                      className="w-2 h-2 rounded-full mr-1"
                      style={{ backgroundColor: note.category_color }}
                    />
                    <span className="truncate max-w-20">
                      {note.category_name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotesList;
