import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';

let count = 1;

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('disable-software-rasterizer');

app.whenReady().then(() => {
  createWindow();

  // WINDOWS AUTO UPDATE
  if (process.platform === 'win32') {
    const { autoUpdater } = require('electron-updater');

    autoUpdater.checkForUpdatesAndNotify();

    autoUpdater.on('update-downloaded', () => {
      dialog.showMessageBox({
        type: 'info',
        message: 'Update ready. Restart now?',
        buttons: ['Restart', 'Later']
      }).then(res => {
        if (res.response === 0) {
          autoUpdater.quitAndInstall(false, true);
        }
      });
    });
  }
});

// IPC
ipcMain.handle('increment', () => ++count);
ipcMain.handle('decrement', () => --count);
ipcMain.handle('reset', () => (count = 0));