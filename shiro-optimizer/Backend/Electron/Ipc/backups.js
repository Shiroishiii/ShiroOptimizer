const fs = require('fs')
const path = require('path')
const { app } = require('electron')
const { exec } = require('child_process')
const { promisify } = require('util')

const execAsync = promisify(exec)

function backupPath() {
  return path.join(app.getPath('userData'), 'shiro-backups.json')
}

function readBackups() {
  try { return JSON.parse(fs.readFileSync(backupPath(), 'utf8')) } catch { return [] }
}

function writeBackups(backups) {
  fs.writeFileSync(backupPath(), JSON.stringify(backups.slice(0, 50), null, 2), 'utf8')
}

async function readGameBarValue() {
  if (process.platform !== 'win32') return null
  try {
    const { stdout } = await execAsync('reg query "HKCU\\SOFTWARE\\Microsoft\\GameBar" /v ShowStartupPanel', { timeout: 5000 })
    const match = stdout.match(/ShowStartupPanel\s+REG_DWORD\s+(0x[0-9a-f]+)/i)
    return match ? parseInt(match[1], 16) : null
  } catch { return null }
}

async function captureGamingBackup() {
  let activePlanGuid = null
  try {
    const { stdout } = await execAsync('powercfg /getactivescheme', { timeout: 5000 })
    const match = stdout.match(/([a-f0-9-]{36})/i)
    activePlanGuid = match?.[1] ?? null
  } catch { /* state stays unavailable */ }

  const backup = {
    id: `gaming-${Date.now()}`,
    kind: 'gaming',
    label: 'Modo de jogo e plano de energia',
    createdAt: new Date().toISOString(),
    state: { activePlanGuid, gameBarStartupPanel: await readGameBarValue() },
  }
  const backups = readBackups()
  backups.unshift(backup)
  writeBackups(backups)
  return backup
}

async function restoreGamingBackup(backup) {
  const { activePlanGuid, gameBarStartupPanel } = backup.state
  const results = []
  if (activePlanGuid) {
    try { await execAsync(`powercfg /setactive ${activePlanGuid}`, { timeout: 5000 }); results.push('Plano de energia restaurado') }
    catch { results.push('Não foi possível restaurar o plano de energia') }
  }
  if (process.platform === 'win32') {
    try {
      const command = gameBarStartupPanel == null
        ? 'reg delete "HKCU\\SOFTWARE\\Microsoft\\GameBar" /v ShowStartupPanel /f'
        : `reg add "HKCU\\SOFTWARE\\Microsoft\\GameBar" /v ShowStartupPanel /t REG_DWORD /d ${gameBarStartupPanel} /f`
      await execAsync(command, { timeout: 5000 })
      results.push('Configuração da Game Bar restaurada')
    } catch { results.push('Não foi possível restaurar a Game Bar') }
  }
  return { success: results.some((item) => item.includes('restaurad')), results }
}

function registerBackupHandlers(ipcMain) {
  ipcMain.handle('backup:list', () => readBackups())
  ipcMain.handle('backup:restore', async (_, id) => {
    const backup = readBackups().find((item) => item.id === id)
    if (!backup) return { success: false, error: 'Backup não encontrado' }
    if (backup.kind === 'gaming') return restoreGamingBackup(backup)
    return { success: false, error: 'Tipo de backup não suportado' }
  })
}

module.exports = { captureGamingBackup, registerBackupHandlers }
