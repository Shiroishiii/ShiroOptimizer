const si = require('systeminformation')

async function getSystemStats() {
  const [cpu, mem, disk, temp] = await Promise.all([
    si.currentLoad(),
    si.mem(),
    si.fsSize(),
    si.cpuTemperature(),
  ])

  const totalDisk = disk.reduce((acc, d) => acc + d.size, 0)
  const usedDisk = disk.reduce((acc, d) => acc + d.used, 0)

  return {
    cpu: {
      label: 'Processador',
      value: `${Math.round(cpu.currentLoad)}%`,
      progress: Math.round(cpu.currentLoad),
      detail: `${cpu.cpus.length} núcleos`,
    },
    ram: {
      label: 'Memória RAM',
      value: `${Math.round((mem.used / mem.total) * 100)}%`,
      progress: Math.round((mem.used / mem.total) * 100),
      detail: `${(mem.total / 1073741824).toFixed(0)} GB total`,
    },
    disk: {
      label: 'Armazenamento',
      value: `${Math.round((usedDisk / totalDisk) * 100)}%`,
      progress: Math.round((usedDisk / totalDisk) * 100),
      detail: `${(totalDisk / 1073741824).toFixed(0)} GB total`,
    },
    temperature: {
      label: 'Temperatura',
      value: temp.main ? `${Math.round(temp.main)}°C` : 'N/A',
      progress: temp.main ? Math.min(Math.round(temp.main), 100) : 0,
      detail: 'CPU Package',
    },
  }
}

async function getSystemInfo() {
  const [cpu, os, bios] = await Promise.all([
    si.cpu(),
    si.osInfo(),
    si.bios(),
  ])
  return { cpu, os, bios }
}

module.exports = { getSystemStats, getSystemInfo }
