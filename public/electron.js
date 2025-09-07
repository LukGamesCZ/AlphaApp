const { app, BrowserWindow, Menu, ipcMain, dialog, globalShortcut } = require('electron');
let autoUpdater = null;
try {
  ({ autoUpdater } = require('electron-updater'));
} catch (_) {
  autoUpdater = null;
}
const path = require('path');
const http = require('http');

let mainWindow;

function startBackend() {
  try {
    const isPackaged = app.isPackaged;
    const backendEntry = isPackaged
      ? path.join(process.resourcesPath, 'backend', 'server.js')
      : path.join(__dirname, '..', 'backend', 'server.js');

    // Spuštění backend serveru ve stejném procesu
    require(backendEntry);
  } catch (e) {
    console.error('Nepodařilo se spustit backend server:', e);
  }
}

function waitForBackend(url = 'http://127.0.0.1:5001/health', retries = 50, delayMs = 300) {
  return new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      const req = http.get(url, (res) => {
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 500) {
          res.resume();
          resolve(true);
        } else {
          res.resume();
          if (remaining <= 0) return reject(new Error('Backend healthcheck failed'));
          setTimeout(() => attempt(remaining - 1), delayMs);
        }
      });
      req.on('error', () => {
        if (remaining <= 0) return reject(new Error('Backend not reachable'));
        setTimeout(() => attempt(remaining - 1), delayMs);
      });
    };
    attempt(retries);
  });
}

function createWindow() {
  // Vytvoření hlavního okna
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png'),
    titleBarStyle: 'default',
    show: false
  });

  // Načtení aplikace (vždy z buildu, bez lokálního web serveru)
  mainWindow.loadFile(path.join(__dirname, '../build/index.html'));

  // Zobrazení okna až po načtení
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    try { mainWindow.webContents.openDevTools({ mode: 'detach' }); } catch (_) {}
  });

  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Renderer failed to load:', { errorCode, errorDescription, validatedURL });
  });

  // Otevření DevTools v development módu
  // Pro debugging lze otevřít DevTools ručně z menu Zobrazení -> Toggle DevTools

  // Zavření okna
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Aplikace je připravena
app.whenReady().then(async () => {
  app.setAppUserModelId('com.apppamet.app');
  if (autoUpdater) {
    try {
      // Logování updateru
      try {
        const log = require('electron-log');
        autoUpdater.logger = log;
        autoUpdater.logger.transports.file.level = 'info';
      } catch (_) {}

      autoUpdater.autoDownload = false;
      autoUpdater.on('update-available', async (info) => {
        const { response } = await dialog.showMessageBox({
          type: 'info',
          title: 'Dostupná aktualizace',
          message: `Je dostupná nová verze ${info.version}. Chcete ji stáhnout?`,
          buttons: ['Stáhnout', 'Později'],
          defaultId: 0,
          cancelId: 1
        });
        if (response === 0) {
          autoUpdater.downloadUpdate();
        }
      });
      autoUpdater.on('update-not-available', async (info) => {
        console.log('Updater: žádná aktualizace', info?.version);
      });
      autoUpdater.on('error', (error) => {
        console.error('Updater error:', error);
      });
      autoUpdater.on('update-downloaded', async () => {
        const { response } = await dialog.showMessageBox({
          type: 'info',
          title: 'Aktualizace připravena',
          message: 'Aktualizace byla stažena. Nainstalovat nyní?',
          buttons: ['Instalovat a restartovat', 'Později'],
          defaultId: 0,
          cancelId: 1
        });
        if (response === 0) {
          autoUpdater.quitAndInstall();
        }
      });
      // Nekritická kontrola – pokud není nakonfigurován provider, prostě nic nenajde
      autoUpdater.checkForUpdatesAndNotify().catch(() => {});
    } catch (_) {}
  }
  startBackend();
  try {
    await waitForBackend();
  } catch (_) {}
  createWindow();

  // macOS - znovu vytvoření okna při kliknutí na dock ikonu
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  // Skrytí menu
  Menu.setApplicationMenu(null);

  // Globální zkratky pro DevTools
  try {
    globalShortcut.register('CommandOrControl+Shift+I', () => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        if (mainWindow.webContents.isDevToolsOpened()) {
          mainWindow.webContents.closeDevTools();
        } else {
          mainWindow.webContents.openDevTools({ mode: 'detach' });
        }
      }
    });
    globalShortcut.register('F12', () => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        if (mainWindow.webContents.isDevToolsOpened()) {
          mainWindow.webContents.closeDevTools();
        } else {
          mainWindow.webContents.openDevTools({ mode: 'detach' });
        }
      }
    });
  } catch (_) {}
});

// Ukončení aplikace
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  try { globalShortcut.unregisterAll(); } catch (_) {}
});

// Menu bylo odebráno

// IPC komunikace
ipcMain.handle('app-version', () => {
  return app.getVersion();
});

ipcMain.handle('app-name', () => {
  return app.getName();
});
