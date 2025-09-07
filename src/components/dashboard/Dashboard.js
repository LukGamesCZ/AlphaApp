import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotes } from '../../contexts/NotesContext';
import { useElectron } from '../../hooks/useElectron';
import Sidebar from './Sidebar';
import NotesList from './NotesList';
import NoteEditor from './NoteEditor';
import SearchBar from './SearchBar';
import { Plus, Menu, X } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { notes, loading } = useNotes();
  const { isElectron } = useElectron();
  const [selectedNote, setSelectedNote] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Načtení poznámek při spuštění
  useEffect(() => {
    if (notes.length > 0 && !selectedNote && !isCreating) {
      setSelectedNote(notes[0]);
    }
  }, [notes, selectedNote, isCreating]);

  // Electron menu eventy
  useEffect(() => {
    if (isElectron) {
      const handleMenuNewNote = () => {
        handleCreateNote();
      };

      const handleMenuExportNotes = () => {
        // Implementace exportu přes context
        console.log('Export notes from menu');
      };

      const handleMenuImportNotes = () => {
        // Implementace importu přes context
        console.log('Import notes from menu');
      };

      window.addEventListener('electron-menu-new-note', handleMenuNewNote);
      window.addEventListener('electron-menu-export-notes', handleMenuExportNotes);
      window.addEventListener('electron-menu-import-notes', handleMenuImportNotes);

      return () => {
        window.removeEventListener('electron-menu-new-note', handleMenuNewNote);
        window.removeEventListener('electron-menu-export-notes', handleMenuExportNotes);
        window.removeEventListener('electron-menu-import-notes', handleMenuImportNotes);
      };
    }
  }, [isElectron]);

  const handleCreateNote = () => {
    setIsCreating(true);
    setSelectedNote(null);
  };

  const handleNoteSelect = (note) => {
    setSelectedNote(note);
    setIsCreating(false);
  };

  const handleNoteSaved = (note) => {
    setSelectedNote(note);
    setIsCreating(false);
  };

  const handleNoteDeleted = () => {
    setSelectedNote(null);
    setIsCreating(false);
  };

  return (
    <div className="h-screen bg-secondary-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-secondary-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-secondary-100 transition-colors mr-3"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h1 className="text-xl font-semibold text-secondary-900">AppPamet</h1>
        </div>

        <div className="flex items-center space-x-4">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <button
            onClick={handleCreateNote}
            className="btn-primary flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nová poznámka
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.email?.charAt(0).toUpperCase()}
              </span>
            </div>
            <button
              onClick={logout}
              className="text-secondary-600 hover:text-secondary-800 text-sm"
            >
              Odhlásit
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <div className="w-80 bg-white border-r border-secondary-200 flex flex-col">
            <Sidebar
              onNoteSelect={handleNoteSelect}
              selectedNote={selectedNote}
              onCreateNote={handleCreateNote}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-secondary-600">Načítání poznámek...</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex">
              {/* Notes List */}
              <div className="w-1/3 bg-white border-r border-secondary-200">
                <NotesList
                  onNoteSelect={handleNoteSelect}
                  selectedNote={selectedNote}
                  searchTerm={searchTerm}
                />
              </div>

              {/* Note Editor */}
              <div className="flex-1 bg-white">
                <NoteEditor
                  note={selectedNote}
                  isCreating={isCreating}
                  onNoteSaved={handleNoteSaved}
                  onNoteDeleted={handleNoteDeleted}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;