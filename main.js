const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
app.setName('The Drunkard’s Punishment');
function createWindow() {
  const win = new BrowserWindow({
    width: 470, height: 900, minWidth: 350, minHeight: 620,
    backgroundColor: '#101010', autoHideMenuBar: true,
    title: 'The Drunkard’s Punishment',
    icon: path.join(__dirname, 'can-you-blow-logo.png'),
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({url}) => {
    if (url.startsWith('https://') || url.startsWith('http://')) shell.openExternal(url);
    return {action:'deny'};
  });
}
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length===0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
