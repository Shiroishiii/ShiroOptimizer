const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

const { registerSystemHandlers } = require('./Ipc/system')
const { registerOptimizerHandlers } = require('./Ipc/optimizer')
const { registerCleaningHandlers } = require('./Ipc/cleaning')
const { registerNetworkHandlers } = require('./Ipc/network')
const { registerGamingHandlers } = require('./Ipc/gaming')
const { registerHistoryHandlers } = require('./Ipc/history')
const { registerBackupHandlers } = require('./Ipc/backups')

const isDev = process.env.NODE_ENV === 'development'

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    frame: false,
    backgroundColor: '#0a0a0a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/index.html'))
  }

  mainWindow.on('closed', () => { mainWindow = null })
}

app.whenReady().then(() => {
  createWindow()

  registerSystemHandlers(ipcMain, mainWindow)
  registerOptimizerHandlers(ipcMain)
  registerCleaningHandlers(ipcMain)
  registerNetworkHandlers(ipcMain)
  registerGamingHandlers(ipcMain)
  registerHistoryHandlers(ipcMain)
  registerBackupHandlers(ipcMain)

  // Window controls (frame: false)
  ipcMain.on('window:minimize', () => mainWindow?.minimize())
  ipcMain.on('window:maximize', () => {
    mainWindow?.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize()
  })
  ipcMain.on('window:close', () => mainWindow?.close())
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
