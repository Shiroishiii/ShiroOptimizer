import { useEffect } from 'react'
import { useSystemStore } from '../store/systemStore'

// Verifica se estamos rodando dentro do Electron com preload
const hasShiro = typeof window !== 'undefined' && !!window.shiro

export function useSystemInfo() {
  const setSystemTick = useSystemStore((s) => s.setSystemTick)
  const setDisk = useSystemStore((s) => s.setDisk)
  const setGpu = useSystemStore((s) => s.setGpu)

  useEffect(() => {
    if (!hasShiro) return

    // Busca disco e GPU uma vez na montagem (muda raramente)
    window.shiro.getDiskInfo().then(setDisk)
    window.shiro.getGpuInfo().then(setGpu)

    // Busca tick inicial imediatamente
    Promise.all([window.shiro.getCpuUsage(), window.shiro.getRamUsage()])
      .then(([cpu, ram]) => {
        window.shiro.getHealth().then((health) => setSystemTick({ cpu, ram, health }))
      })

    // Assina push automático (Electron envia a cada 2s via system:tick)
    const unsub = window.shiro.onSystemTick(setSystemTick)
    return unsub
  }, [])
}

// Hook para gaming status (usado na página Gaming)
export function useGamingStatus() {
  const setGamingMode = useSystemStore((s) => s.setGamingMode)
  const setPowerPlan = useSystemStore((s) => s.setPowerPlan)
  const setActiveOverlays = useSystemStore((s) => s.setActiveOverlays)

  useEffect(() => {
    if (!hasShiro) return
    window.shiro.getGamingStatus().then((data) => {
      setGamingMode(data.gamingModeActive)
      setPowerPlan(data.powerPlan)
      setActiveOverlays(data.activeOverlays)
    })
  }, [])
}

// Hook para network stats (usado na página Network)
export function useNetworkStats() {
  const setNetworkStats = useSystemStore((s) => s.setNetworkStats)

  useEffect(() => {
    if (!hasShiro) return
    window.shiro.getNetworkStats().then(setNetworkStats)
  }, [])
}
