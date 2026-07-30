const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('shiro', {
  // ── Sistema ──────────────────────────────────────────────
  getSystemInfo: () => ipcRenderer.invoke('system:info'),
  getCpuUsage:   () => ipcRenderer.invoke('system:cpu'),
  getRamUsage:   () => ipcRenderer.invoke('system:ram'),
  getDiskInfo:   () => ipcRenderer.invoke('system:disk'),
  getGpuInfo:    () => ipcRenderer.invoke('system:gpu'),
  getHealth:     () => ipcRenderer.invoke('system:health'),
  getRecommendations: () => ipcRenderer.invoke('system:recommendations'),

  // Live updates via push (Electron → React)
  onSystemTick: (cb) => {
    const handler = (_, data) => cb(data)
    ipcRenderer.on('system:tick', handler)
    return () => ipcRenderer.removeListener('system:tick', handler)
  },

  // ── Otimizador ───────────────────────────────────────────
  runOptimization: (options) => ipcRenderer.invoke('optimizer:run', options),
  getOptimizationStatus: () => ipcRenderer.invoke('optimizer:status'),
  onOptimizerProgress: (cb) => {
    const handler = (_, data) => cb(data)
    ipcRenderer.on('optimizer:progress', handler)
    return () => ipcRenderer.removeListener('optimizer:progress', handler)
  },

  // ── Limpeza ──────────────────────────────────────────────
  scanJunk:       () => ipcRenderer.invoke('cleaning:scan'),
  runCleanup:     (targets) => ipcRenderer.invoke('cleaning:run', targets),
  onCleanProgress: (cb) => {
    const handler = (_, data) => cb(data)
    ipcRenderer.on('cleaning:progress', handler)
    return () => ipcRenderer.removeListener('cleaning:progress', handler)
  },

  // ── Rede ─────────────────────────────────────────────────
  getNetworkStats: () => ipcRenderer.invoke('network:stats'),
  runNetworkOptimize: () => ipcRenderer.invoke('network:optimize'),
  pingTest: (host) => ipcRenderer.invoke('network:ping', host),

  // ── Gaming ───────────────────────────────────────────────
  getGamingStatus: () => ipcRenderer.invoke('gaming:status'),
  setGamingMode:   (on) => ipcRenderer.invoke('gaming:setmode', on),
  getPowerPlan:    () => ipcRenderer.invoke('gaming:powerplan'),
  setPowerPlan:    (plan) => ipcRenderer.invoke('gaming:setpowerplan', plan),

  // ── Histórico ────────────────────────────────────────────
  getHistory:    () => ipcRenderer.invoke('history:list'),
  clearHistory:  () => ipcRenderer.invoke('history:clear'),
  exportHistory: () => ipcRenderer.invoke('history:export'),

  // Backups e restauração de alterações reversíveis
  getBackups: () => ipcRenderer.invoke('backup:list'),
  restoreBackup: (id) => ipcRenderer.invoke('backup:restore', id),

  // ── Controles da janela ──────────────────────────────────
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close:    () => ipcRenderer.send('window:close'),
})
