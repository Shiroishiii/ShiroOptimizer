import { create } from 'zustand'
import { resourceStats, systemHealth } from '../data/systemStats'

export const useSystemStore = create((set) => ({
  health: systemHealth,
  resources: resourceStats,
  optimizationProgress: 0,
  isOptimizing: false,
  setOptimizationProgress: (optimizationProgress) => set({ optimizationProgress }),
  setOptimizing: (isOptimizing) => set({ isOptimizing }),
}))
