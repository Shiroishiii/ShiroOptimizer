// Backend/ipc/system.ipc.js
const { ipcMain } = require('electron')
const { getSystemStats, getSystemInfo } = require('../services/systemInfo')

function registerSystemHandlers() {
  ipcMain.handle('system:getStats', async () => {
    try {
      return { success: true, data: await getSystemStats() }
    } catch (err) {
      return { success: false, error: err.message }
    }
  })

  ipcMain.handle('system:getInfo', async () => {
    try {
      return { success: true, data: await getSystemInfo() }
    } catch (err) {
      return { success: false, error: err.message }
    }
  })
}

module.exports = { registerSystemHandlers }
