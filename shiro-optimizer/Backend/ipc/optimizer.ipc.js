// Backend/ipc/optimizer.ipc.js
const { ipcMain } = require('electron')
const { cleanTempFiles, getStartupApps } = require('../services/optimizer')

function registerOptimizerHandlers() {
  ipcMain.handle('optimizer:cleanTemp', async () => {
    try {
      return { success: true, data: await cleanTempFiles() }
    } catch (err) {
      return { success: false, error: err.message }
    }
  })

  ipcMain.handle('optimizer:getStartupApps', async () => {
    try {
      return { success: true, data: await getStartupApps() }
    } catch (err) {
      return { success: false, error: err.message }
    }
  })
}

module.exports = { registerOptimizerHandlers }
