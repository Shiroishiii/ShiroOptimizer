const os = require('os')
const { exec } = require('child_process')
const { promisify } = require('util')
const execAsync = promisify(exec)

// Intervalo de push automático em ms
const TICK_INTERVAL = 2000

let tickTimer = null

// Mede CPU com delta entre dois snapshots
function measureCpuPercent() {
    return new Promise((resolve) => {
        const snap1 = os.cpus()
        setTimeout(() => {
            const snap2 = os.cpus()
            const perCore = snap2.map((cpu, i) => {
                const t1 = snap1[i].times
                const t2 = cpu.times
                const idle1 = t1.idle
                const idle2 = t2.idle
                const total1 = Object.values(t1).reduce((a, b) => a + b, 0)
                const total2 = Object.values(t2).reduce((a, b) => a + b, 0)
                const idleDelta = idle2 - idle1
                const totalDelta = total2 - total1
                return Math.round(100 - (idleDelta / totalDelta) * 100)
            })
            const average = Math.round(perCore.reduce((a, b) => a + b, 0) / perCore.length)
            resolve({ perCore, average, model: snap2[0].model.trim(), cores: snap2.length })
        }, 200)
    })
}

function getRamData() {
    const total = os.totalmem()
    const free = os.freemem()
    const used = total - free
    return {
        total,
        free,
        used,
        totalGb: (total / 1e9).toFixed(1),
        usedGb: (used / 1e9).toFixed(1),
        freeGb: (free / 1e9).toFixed(1),
        usedPercent: Math.round((used / total) * 100),
    }
}

async function getDiskData() {
    try {
        if (process.platform === 'win32') {
            const { stdout } = await execAsync(
                'wmic logicaldisk where "DriveType=3" get DeviceID,Size,FreeSpace /format:csv',
                { timeout: 5000 }
            )
            const lines = stdout.trim().split('\n').filter(Boolean).slice(1)
            return lines.map((line) => {
                const parts = line.trim().split(',')
                // CSV columns: Node, DeviceID, FreeSpace, Size
                const drive = parts[1] || 'C:'
                const free = parseInt(parts[2]) || 0
                const total = parseInt(parts[3]) || 1
                const used = total - free
                return {
                    drive,
                    totalGb: (total / 1e9).toFixed(0),
                    usedGb: (used / 1e9).toFixed(0),
                    freeGb: (free / 1e9).toFixed(0),
                    usedPercent: Math.round((used / total) * 100),
                }
            }).filter(d => d.total > 0)
        }
        // Fallback linux/mac
        return [{ drive: '/', totalGb: '?', usedGb: '?', freeGb: '?', usedPercent: 0 }]
    } catch {
        return [{ drive: 'C:', totalGb: '?', usedGb: '?', freeGb: '?', usedPercent: 0 }]
    }
}

async function getGpuData() {
    try {
        if (process.platform !== 'win32') return null
        const { stdout } = await execAsync(
            'wmic path win32_VideoController get Name,AdapterRAM /format:csv',
            { timeout: 5000 }
        )
        const lines = stdout.trim().split('\n').filter(Boolean).slice(1)
        const gpus = lines.map((line) => {
            const parts = line.split(',')
            const ram = parseInt(parts[1]) || 0
            const name = parts[2]?.trim() || 'GPU'
            return { name, ramGb: ram > 0 ? (ram / 1e9).toFixed(0) : '?' }
        }).filter(g => g.name && g.name !== 'Name')
        return gpus[0] || null
    } catch {
        return null
    }
}

function getGpuVendor(name = '') {
    const normalized = name.toLowerCase()
    if (normalized.includes('nvidia') || normalized.includes('geforce') || normalized.includes('quadro')) return 'nvidia'
    if (normalized.includes('amd') || normalized.includes('radeon')) return 'amd'
    if (normalized.includes('intel') || normalized.includes('arc')) return 'intel'
    return 'other'
}

async function getRecommendations() {
    const [cpu, ram, gpu] = await Promise.all([measureCpuPercent(), Promise.resolve(getRamData()), getGpuData()])
    const vendor = getGpuVendor(gpu?.name)
    const gpuName = gpu?.name ?? 'GPU não identificada'
    const cpuRecommendations = [
        { id: 'game-mode', title: 'Modo de Jogo do Windows', recommended: true, action: 'Ativar', note: 'Prioriza o jogo em primeiro plano; desative se usar o PC principalmente para trabalho.' },
        { id: 'power-mode', title: 'Modo de energia', recommended: cpu.average > 70, action: cpu.average > 70 ? 'Usar Melhor desempenho durante jogos' : 'Manter Equilibrado', note: 'Evite Alto desempenho permanente em notebook para reduzir calor e consumo.' },
        { id: 'startup-apps', title: 'Aplicativos na inicialização', recommended: true, action: 'Desativar os não essenciais', note: 'Não desative antivírus, driver de áudio, touchpad ou software necessário.' },
    ]
    const vendorRecommendations = vendor === 'nvidia'
        ? [
            { id: 'nvidia-driver', title: 'Driver NVIDIA', recommended: true, action: 'Manter atualizado', note: 'Prefira Game Ready para jogos; Studio para criação e estabilidade.' },
            { id: 'nvidia-power', title: 'Modo de gerenciamento de energia', recommended: true, action: 'Preferir desempenho máximo por jogo', note: 'Aplique no perfil do jogo, não globalmente, para evitar gasto e temperatura desnecessários.' },
            { id: 'nvidia-latency', title: 'Modo de baixa latência', recommended: true, action: 'Ativar por jogo quando não houver NVIDIA Reflex', note: 'Se o jogo oferece Reflex, use Reflex dentro do jogo e deixe esta opção padrão.' },
          ]
        : vendor === 'amd'
          ? [
              { id: 'amd-driver', title: 'AMD Software: Adrenalin', recommended: true, action: 'Manter atualizado', note: 'Atualize pelo software AMD e crie perfis por jogo.' },
              { id: 'amd-anti-lag', title: 'AMD Anti-Lag', recommended: true, action: 'Ativar em jogos compatíveis', note: 'Reduz latência de entrada; desative se notar instabilidade em um jogo específico.' },
              { id: 'amd-chill', title: 'Radeon Chill', recommended: false, action: 'Desativar para FPS máximo', note: 'Ative apenas se sua prioridade for bateria, ruído e temperatura.' },
            ]
          : [
              { id: 'gpu-driver', title: 'Driver gráfico', recommended: true, action: 'Atualizar pelo fabricante', note: 'Use apenas Intel, NVIDIA, AMD ou fabricante do notebook.' },
              { id: 'gpu-power', title: 'GPU de alto desempenho', recommended: true, action: 'Selecionar por aplicativo', note: 'No Windows, defina jogos para Alto desempenho; preserve economia para uso comum.' },
            ]
    return { cpu: { model: cpu.model, usage: cpu.average, cores: cpu.cores, recommendations: cpuRecommendations }, ram: { totalGb: ram.totalGb, usedPercent: ram.usedPercent }, gpu: { name: gpuName, vendor, recommendations: vendorRecommendations } }
}

function calcHealth(cpu, ram) {
    let score = 100
    if (cpu.average > 80) score -= 25
    else if (cpu.average > 60) score -= 10
    if (ram.usedPercent > 85) score -= 25
    else if (ram.usedPercent > 70) score -= 10

    let status = 'Estado ótimo'
    let message = 'Seu sistema está operando em excelente performance.'
    if (score < 60) {
        status = 'Atenção necessária'
        message = 'CPU ou memória sob pressão. Considere uma otimização.'
    } else if (score < 80) {
        status = 'Desempenho normal'
        message = 'Sistema estável, pequenas melhorias disponíveis.'
    }
    return { score: Math.max(score, 0), status, message }
}

function registerSystemHandlers(ipcMain, mainWindow) {
    ipcMain.handle('system:cpu', () => measureCpuPercent())

    ipcMain.handle('system:ram', () => getRamData())

    ipcMain.handle('system:disk', () => getDiskData())

    ipcMain.handle('system:gpu', () => getGpuData())

    ipcMain.handle('system:info', async () => {
        const [cpu, ram, disk, gpu] = await Promise.all([
            measureCpuPercent(),
            Promise.resolve(getRamData()),
            getDiskData(),
            getGpuData(),
        ])
        return {
            platform: os.platform(),
            arch: os.arch(),
            hostname: os.hostname(),
            osVersion: os.release(),
            cpu,
            ram,
            disk,
            gpu,
            uptime: os.uptime(),
        }
    })

    ipcMain.handle('system:health', async () => {
        const cpu = await measureCpuPercent()
        const ram = getRamData()
        return calcHealth(cpu, ram)
    })

    ipcMain.handle('system:recommendations', () => getRecommendations())

    // Push automático a cada TICK_INTERVAL ms
    if (mainWindow) {
        tickTimer = setInterval(async () => {
            if (!mainWindow || mainWindow.isDestroyed()) return
            const [cpu, ram] = await Promise.all([measureCpuPercent(), Promise.resolve(getRamData())])
            const health = calcHealth(cpu, ram)
            mainWindow.webContents.send('system:tick', { cpu, ram, health, ts: Date.now() })
        }, TICK_INTERVAL)

        mainWindow.on('closed', () => {
            clearInterval(tickTimer)
        })
    }
}

module.exports = { registerSystemHandlers }
