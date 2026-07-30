const fs = require('fs')
const path = require('path')
const { app } = require('electron')

function getHistoryPath() {
  const dir = app.getPath('userData')
  return path.join(dir, 'shiro-history.json')
}

function readHistory() {
  try {
    const raw = fs.readFileSync(getHistoryPath(), 'utf8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeHistory(entries) {
  fs.writeFileSync(getHistoryPath(), JSON.stringify(entries, null, 2), 'utf8')
}

// Chamado pelos outros handlers para registrar ações
function logAction(type, detail, success = true) {
  try {
    const history = readHistory()
    history.unshift({
      id: Date.now(),
      type,
      detail,
      success,
      ts: new Date().toISOString(),
    })
    // Mantém últimas 200 entradas
    writeHistory(history.slice(0, 200))
  } catch { /* silently fail */ }
}

function registerHistoryHandlers(ipcMain) {
  ipcMain.handle('history:list', () => readHistory())

  ipcMain.handle('history:clear', () => {
    writeHistory([])
    return { success: true }
  })

  ipcMain.handle('history:export', () => {
    try {
      const p = getHistoryPath()
      return { success: true, path: p }
    } catch {
      return { success: false }
    }
  })
}

module.exports = { registerHistoryHandlers, logAction }
