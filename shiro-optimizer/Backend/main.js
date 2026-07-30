const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const { registerAllHandlers } = require('./ipc/index')

const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 600,
    frame: false,
    backgroundColor: '#0d0d0f',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
    // Descomente para abrir DevTools automaticamente:
    // win.webContents.openDevTools()
  } else {
    win.loadFile(path.join(__dirname, '../Frontend/shiro-optimizer/dist/index.html'))
  }

  ipcMain.on('window:minimize', () => win.minimize())
  ipcMain.on('window:maximize', () => (win.isMaximized() ? win.restore() : win.maximize()))
  ipcMain.on('window:close', () => win.close())
}

app.whenReady().then(() => {
  registerAllHandlers()
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
