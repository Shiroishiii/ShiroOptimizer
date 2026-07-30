const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electron', {
  system: {
    getStats: () => ipcRenderer.invoke('system:getStats'),
    getInfo: () => ipcRenderer.invoke('system:getInfo'),
  },
  optimizer: {
    cleanTemp: () => ipcRenderer.invoke('optimizer:cleanTemp'),
    getStartupApps: () => ipcRenderer.invoke('optimizer:getStartupApps'),
  },
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    close: () => ipcRenderer.send('window:close'),
  },
})
