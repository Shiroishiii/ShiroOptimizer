const { exec } = require('child_process')
const { promisify } = require('util')
const execAsync = promisify(exec)
const os = require('os')

async function pingHost(host, count = 4) {
  try {
    const flag = process.platform === 'win32' ? '-n' : '-c'
    const { stdout } = await execAsync(`ping ${flag} ${count} ${host}`, { timeout: 15000 })
    // Parse average ms from Windows ping output
    const match = stdout.match(/Average = (\d+)ms/) || stdout.match(/avg\/max = [\d.]+\/([\d.]+)/)
    const avg = match ? parseInt(match[1]) : null
    return { host, avg, raw: stdout.slice(0, 400), success: avg !== null }
  } catch {
    return { host, avg: null, success: false }
  }
}

async function getNetworkInterfaces() {
  const ifaces = os.networkInterfaces()
  return Object.entries(ifaces)
    .map(([name, addrs]) => ({
      name,
      addresses: addrs.map((a) => ({ address: a.address, family: a.family, internal: a.internal })),
    }))
    .filter((i) => i.addresses.some((a) => !a.internal))
}

async function runNetworkFixes() {
  if (process.platform !== 'win32') return []
  const cmds = [
    { label: 'Flush DNS',         cmd: 'ipconfig /flushdns' },
    { label: 'Reset Winsock',     cmd: 'netsh winsock reset catalog' },
    { label: 'Reset TCP/IP',      cmd: 'netsh int ip reset' },
    { label: 'Release/Renew IP',  cmd: 'ipconfig /release && ipconfig /renew' },
  ]
  const results = []
  for (const item of cmds) {
    try {
      await execAsync(item.cmd, { timeout: 15000 })
      results.push({ label: item.label, success: true })
    } catch (err) {
      results.push({ label: item.label, success: false, error: err.message.slice(0, 100) })
    }
  }
  return results
}

function registerNetworkHandlers(ipcMain) {
  ipcMain.handle('network:stats', async () => {
    const [ifaces, ping8, ping1] = await Promise.all([
      getNetworkInterfaces(),
      pingHost('8.8.8.8'),
      pingHost('1.1.1.1'),
    ])
    return {
      interfaces: ifaces,
      latencyGoogle: ping8.avg,
      latencyCloudflare: ping1.avg,
      avgLatency: ping8.avg && ping1.avg ? Math.round((ping8.avg + ping1.avg) / 2) : null,
    }
  })

  ipcMain.handle('network:ping', async (_, host) => pingHost(host))

  ipcMain.handle('network:optimize', async () => {
    const results = await runNetworkFixes()
    return { results, ts: new Date().toISOString() }
  })
}

module.exports = { registerNetworkHandlers }
