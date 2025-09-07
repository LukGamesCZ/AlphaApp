const { contextBridge, ipcRenderer } = require('electron');

// Bezpečné API pro renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Aplikace info
  getAppVersion: () => ipcRenderer.invoke('app-version'),
  getAppName: () => ipcRenderer.invoke('app-name'),
  
  // Menu eventy
  onMenuNewNote: (callback) => ipcRenderer.on('menu-new-note', callback),
  onMenuExportNotes: (callback) => ipcRenderer.on('menu-export-notes', callback),
  onMenuImportNotes: (callback) => ipcRenderer.on('menu-import-notes', callback),
  
  // Odstranění listenerů
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel)
});
