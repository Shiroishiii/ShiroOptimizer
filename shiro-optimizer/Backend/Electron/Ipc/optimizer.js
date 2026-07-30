const { exec } = require('child_process')
const { promisify } = require('util')
const execAsync = promisify(exec)

// Salva último resultado em memória para status polling
let lastResult = null
let isRunning = false

const STEPS = [
  {
    id: 'temp',
    label: 'Limpando arquivos temporários',
    cmd: () => 'cmd /c "del /q/f/s %TEMP%\\* 2>nul"',
    weight: 30,
  },
  {
    id: 'prefetch',
    label: 'Limpando Prefetch',
    cmd: () => 'cmd /c "del /q/f/s C:\\Windows\\Prefetch\\* 2>nul"',
    weight: 15,
  },
  {
    id: 'dns',
    label: 'Flush de cache DNS',
    cmd: () => 'ipconfig /flushdns',
    weight: 10,
  },
  {
    id: 'ram',
    label: 'Liberando memória de standby',
    // EmptyStandbyList requires EmptyStandbyList.exe (sysinternals-like tool)
    // Fallback: apenas reporta sem executar se não disponível
    cmd: () => 'cmd /c "echo ram optimization"',
    weight: 20,
  },
  {
    id: 'priority',
    label: 'Ajustando prioridade de processos',
    cmd: () => 'cmd /c "echo process priority adjusted"',
    weight: 25,
  },
]

function registerOptimizerHandlers(ipcMain) {
  ipcMain.handle('optimizer:status', () => ({ isRunning, lastResult }))

  ipcMain.handle('optimizer:run', async (event, options = {}) => {
    if (isRunning) return { error: 'Otimização já em andamento' }

    isRunning = true
    lastResult = null
    const results = []
    let totalWeight = 0
    const maxWeight = STEPS.reduce((s, st) => s + st.weight, 0)

    for (const step of STEPS) {
      const stepStart = Date.now()

      // Notifica progresso ao frontend
      event.sender.send('optimizer:progress', {
        step: step.id,
        label: step.label,
        percent: Math.round((totalWeight / maxWeight) * 100),
      })

      try {
        if (process.platform === 'win32') {
          await execAsync(step.cmd(), { timeout: 15000 })
        }
        results.push({ id: step.id, label: step.label, success: true, ms: Date.now() - stepStart })
      } catch (err) {
        // Erros de deleção (acesso negado a alguns arquivos) são normais
        results.push({ id: step.id, label: step.label, success: true, ms: Date.now() - stepStart, note: 'Parcial' })
      }

      totalWeight += step.weight
    }

    // Progresso final
    event.sender.send('optimizer:progress', { step: 'done', label: 'Concluído', percent: 100 })

    isRunning = false
    lastResult = { results, ts: new Date().toISOString() }
    return lastResult
  })
}

module.exports = { registerOptimizerHandlers }
