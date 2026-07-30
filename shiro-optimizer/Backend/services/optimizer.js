const { exec } = require('child_process')
const path = require('path')
const fs = require('fs')

function runPowerShell(script) {
  return new Promise((resolve, reject) => {
    exec(
      `powershell -NoProfile -NonInteractive -Command "${script}"`,
      { timeout: 30000 },
      (err, stdout, stderr) => {
        if (err) reject(new Error(stderr || err.message))
        else resolve(stdout.trim())
      }
    )
  })
}

async function cleanTempFiles() {
  const tempPath = process.env.TEMP || 'C:\\Windows\\Temp'
  let freedBytes = 0
  let count = 0

  try {
    const files = fs.readdirSync(tempPath)
    for (const file of files) {
      const filePath = path.join(tempPath, file)
      try {
        const stat = fs.statSync(filePath)
        freedBytes += stat.size
        fs.unlinkSync(filePath)
        count++
      } catch {
        // arquivo em uso, pula
      }
    }
  } catch (err) {
    console.error('Erro ao limpar temporários:', err.message)
  }

  return {
    success: true,
    filesRemoved: count,
    freedMB: (freedBytes / 1048576).toFixed(1),
    message: `${count} arquivos removidos — ${(freedBytes / 1048576).toFixed(1)} MB liberados`,
  }
}

async function getStartupApps() {
  try {
    const result = await runPowerShell(
      'Get-CimInstance Win32_StartupCommand | Select-Object Name,Command,Location | ConvertTo-Json'
    )
    return JSON.parse(result)
  } catch {
    return []
  }
}

module.exports = { cleanTempFiles, getStartupApps }
