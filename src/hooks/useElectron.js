import { useEffect } from 'react';

export const useElectron = () => {
  useEffect(() => {
    // Kontrola, zda běžíme v Electron prostředí
    if (window.electronAPI) {
      // Nastavení event listenerů pro menu akce
      const handleMenuNewNote = () => {
        // Toto bude implementováno v Dashboard komponentě
        window.dispatchEvent(new CustomEvent('electron-menu-new-note'));
      };

      const handleMenuExportNotes = () => {
        window.dispatchEvent(new CustomEvent('electron-menu-export-notes'));
      };

      const handleMenuImportNotes = () => {
        window.dispatchEvent(new CustomEvent('electron-menu-import-notes'));
      };

      // Registrace event listenerů
      window.electronAPI.onMenuNewNote(handleMenuNewNote);
      window.electronAPI.onMenuExportNotes(handleMenuExportNotes);
      window.electronAPI.onMenuImportNotes(handleMenuImportNotes);

      // Cleanup při unmount
      return () => {
        window.electronAPI.removeAllListeners('menu-new-note');
        window.electronAPI.removeAllListeners('menu-export-notes');
        window.electronAPI.removeAllListeners('menu-import-notes');
      };
    }
  }, []);

  return {
    isElectron: !!window.electronAPI,
    getAppVersion: window.electronAPI?.getAppVersion,
    getAppName: window.electronAPI?.getAppName
  };
};
