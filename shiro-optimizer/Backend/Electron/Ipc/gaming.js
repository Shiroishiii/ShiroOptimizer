const { exec } = require('child_process')
const { promisify } = require('util')
const execAsync = promisify(exec)
const { captureGamingBackup } = require('./backups')

// GUIDs comuns de plano de energia do Windows
const POWER_PLANS = {
  balanced:    '381b4222-f694-41f0-9685-ff5bb260df2e',
  performance: '8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c',
  ultimate:    'e9a42b02-d5df-448d-aa00-03f14749eb61',
}

async function getActivePowerPlan() {
  try {
    const { stdout } = await execAsync('powercfg /getactivescheme', { timeout: 5000 })
    if (stdout.includes(POWER_PLANS.ultimate)) return 'ultimate'
    if (stdout.includes(POWER_PLANS.performance)) return 'performance'
    return 'balanced'
  } catch {
    return 'balanced'
  }
}

async function setPowerPlan(plan) {
  const guid = POWER_PLANS[plan]
  if (!guid) return { success: false, error: 'Plano desconhecido' }
  try {
    await execAsync(`powercfg /setactive ${guid}`, { timeout: 5000 })
    return { success: true, plan }
  } catch (err) {
    // Tenta criar Ultimate Performance se não existir
    if (plan === 'ultimate') {
      try {
        await execAsync(
          `powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61`,
          { timeout: 5000 }
        )
        await execAsync(`powercfg /setactive ${guid}`, { timeout: 5000 })
        return { success: true, plan, created: true }
      } catch {
        return { success: false, error: 'Ultimate Performance não disponível nesta versão do Windows' }
      }
    }
    return { success: false, error: err.message.slice(0, 100) }
  }
}

async function getOverlayProcesses() {
  if (process.platform !== 'win32') return []
  const known = ['Discord.exe', 'GeForce Experience.exe', 'MSIAfterburner.exe', 'XboxApp.exe', 'steam.exe']
  try {
    const { stdout } = await execAsync('tasklist /fo csv /nh', { timeout: 5000 })
    return known.filter((name) => stdout.toLowerCase().includes(name.toLowerCase()))
  } catch {
    return []
  }
}

let gamingModeActive = false

function registerGamingHandlers(ipcMain) {
  ipcMain.handle('gaming:status', async () => {
    const [plan, overlays] = await Promise.all([getActivePowerPlan(), getOverlayProcesses()])
    return { gamingModeActive, powerPlan: plan, activeOverlays: overlays }
  })

  ipcMain.handle('gaming:powerplan', () => getActivePowerPlan())

  ipcMain.handle('gaming:setpowerplan', (_, plan) => setPowerPlan(plan))

  ipcMain.handle('gaming:setmode', async (_, on) => {
    if (on) {
      const backup = await captureGamingBackup()
      gamingModeActive = true
      // Ativa Ultimate Performance e desativa Xbox Game Bar
      const [planResult] = await Promise.all([
        setPowerPlan('ultimate'),
        execAsync('reg add "HKCU\\SOFTWARE\\Microsoft\\GameBar" /v "ShowStartupPanel" /t REG_DWORD /d 0 /f').catch(() => {}),
      ])
      return { success: true, gamingModeActive: true, powerPlan: planResult, backupId: backup.id }
    } else {
      gamingModeActive = false
      const planResult = await setPowerPlan('balanced')
      return { success: true, gamingModeActive: false, powerPlan: planResult }
    }
  })
}

module.exports = { registerGamingHandlers }
