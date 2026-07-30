import { create } from 'zustand'

const MAX_HISTORY_POINTS = 30

function addPoint(history, value) {
  return [...history, { time: new Date().toLocaleTimeString('pt-BR'), usage: value }]
    .slice(-MAX_HISTORY_POINTS)
}

export const useSystemStore = create((set) => ({
  loading: true,
  cpu: null,
  ram: null,
  disk: null,
  gpu: null,
  health: {
    score: 0,
    status: 'Coletando dados',
    message: 'Conectando aos sensores do sistema.',
  },
  cpuHistory: [],
  ramHistory: [],

  gamingMode: false,
  powerPlan: 'balanced',
  activeOverlays: [],
  networkStats: null,

  cleanScan: null,
  cleanProgress: '',
  isOptimizing: false,
  optimizationProgress: 0,
  optimizationStep: '',
  lastOptimizationResult: null,

  setSystemTick: ({ cpu, ram, health }) => set((state) => ({
    cpu,
    ram,
    health: health ?? state.health,
    loading: false,
    cpuHistory: cpu ? addPoint(state.cpuHistory, cpu.average) : state.cpuHistory,
    ramHistory: ram ? addPoint(state.ramHistory, ram.usedPercent) : state.ramHistory,
  })),
  setDisk: (disk) => set({ disk }),
  setGpu: (gpu) => set({ gpu }),
  setGamingMode: (gamingMode) => set({ gamingMode }),
  setPowerPlan: (powerPlan) => set({ powerPlan }),
  setActiveOverlays: (activeOverlays) => set({ activeOverlays }),
  setNetworkStats: (networkStats) => set({ networkStats }),
  setCleanScan: (cleanScan) => set({ cleanScan }),
  setCleanProgress: (cleanProgress) => set({ cleanProgress }),
  setOptimizing: (isOptimizing) => set({ isOptimizing }),
  setOptimizationProgress: (optimizationProgress) => set({ optimizationProgress }),
  setOptimizationStep: (optimizationStep) => set({ optimizationStep }),
  setLastOptimizationResult: (lastOptimizationResult) => set({ lastOptimizationResult }),
}))
