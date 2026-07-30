// Frontend/shiro-optimizer/src/services/electron.js
// Wrapper seguro para o IPC do Electron.
// Se o app estiver rodando no browser (dev sem Electron), retorna dados mockados.

const isElectron = typeof window !== 'undefined' && !!window.electron

export const electronAPI = {
  isElectron,

  async getSystemStats() {
    if (!isElectron) return null
    const res = await window.electron.system.getStats()
    return res.success ? res.data : null
  },

  async getSystemInfo() {
    if (!isElectron) return null
    const res = await window.electron.system.getInfo()
    return res.success ? res.data : null
  },

  async cleanTemp() {
    if (!isElectron) return { success: false, message: 'Modo browser — sem acesso ao sistema' }
    return window.electron.optimizer.cleanTemp()
  },

  async getStartupApps() {
    if (!isElectron) return []
    const res = await window.electron.optimizer.getStartupApps()
    return res.success ? res.data : []
  },

  window: {
    minimize: () => isElectron && window.electron.window.minimize(),
    maximize: () => isElectron && window.electron.window.maximize(),
    close: () => isElectron && window.electron.window.close(),
  },
}
