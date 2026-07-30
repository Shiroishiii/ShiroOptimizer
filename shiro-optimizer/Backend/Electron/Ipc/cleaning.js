const { exec } = require('child_process')
const fs = require('fs')
const path = require('path')
const { promisify } = require('util')
const execAsync = promisify(exec)

const JUNK_TARGETS = [
  {
    id: 'temp_user',
    label: 'Arquivos temporários do usuário',
    path: () => process.env.TEMP || process.env.TMP,
  },
  {
    id: 'temp_win',
    label: 'Temporários do Windows',
    path: () => 'C:\\Windows\\Temp',
  },
  {
    id: 'directx_shader_cache',
    label: 'Cache de shaders DirectX',
    path: () => process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'D3DSCache'),
  },
]

async function removeFolderContents(folderPath) {
  const entries = await fs.promises.readdir(folderPath, { withFileTypes: true })
  await Promise.allSettled(entries.map((entry) =>
    fs.promises.rm(path.join(folderPath, entry.name), { recursive: true, force: true, maxRetries: 2 })
  ))
}

async function getFolderSize(folderPath) {
  try {
    if (process.platform !== 'win32') return 0
    const { stdout } = await execAsync(
      `powershell -Command "(Get-ChildItem '${folderPath}' -Recurse -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum"`,
      { timeout: 10000 }
    )
    return parseInt(stdout.trim()) || 0
  } catch {
    return 0
  }
}

function formatSize(bytes) {
  if (bytes >= 1e9) return (bytes / 1e9).toFixed(1) + ' GB'
  if (bytes >= 1e6) return (bytes / 1e6).toFixed(0) + ' MB'
  if (bytes >= 1e3) return (bytes / 1e3).toFixed(0) + ' KB'
  return bytes + ' B'
}

function registerCleaningHandlers(ipcMain) {
  ipcMain.handle('cleaning:scan', async () => {
    const results = []
    for (const target of JUNK_TARGETS) {
      const folderPath = target.path()
      if (!folderPath) continue
      const bytes = await getFolderSize(folderPath)
      results.push({
        id: target.id,
        label: target.label,
        path: folderPath,
        bytes,
        size: formatSize(bytes),
        status: bytes > 100e6 ? 'warning' : bytes > 0 ? 'info' : 'success',
      })
    }
    const totalBytes = results.reduce((s, r) => s + r.bytes, 0)
    return { targets: results, totalSize: formatSize(totalBytes), totalBytes }
  })

  ipcMain.handle('cleaning:run', async (event, targetIds = null) => {
    const targets = targetIds
      ? JUNK_TARGETS.filter((t) => targetIds.includes(t.id))
      : JUNK_TARGETS

    let freed = 0
    const results = []

    for (const target of targets) {
      const folderPath = target.path()
      if (!folderPath) continue

      event.sender.send('cleaning:progress', { label: `Limpando ${target.label}...` })

      const beforeBytes = await getFolderSize(folderPath)
      try {
        await removeFolderContents(folderPath)
        freed += beforeBytes
        results.push({ id: target.id, label: target.label, freed: formatSize(beforeBytes), success: true })
      } catch {
        results.push({ id: target.id, label: target.label, freed: '0', success: false })
      }
    }

    event.sender.send('cleaning:progress', { label: 'Limpeza concluída', done: true })
    return { results, totalFreed: formatSize(freed), ts: new Date().toISOString() }
  })
}

module.exports = { registerCleaningHandlers }
