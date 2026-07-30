import { Cpu, Fan, Gauge, HardDrive, MemoryStick, Network, Thermometer, Video } from 'lucide-react'

export const systemHealth = {
  score: 95,
  status: 'Estado ótimo',
  message: 'Seu sistema está operando em excelente performance.',
}

export const resourceStats = [
  { label: 'Processador', value: '24%', progress: 24, detail: '4.2 GHz', icon: Cpu },
  { label: 'Memória RAM', value: '42%', progress: 42, detail: '32 GB DDR5', icon: MemoryStick },
  { label: 'Placa de Vídeo', value: '12%', progress: 12, detail: 'RTX 4080', icon: Video },
  { label: 'Armazenamento', value: '68%', progress: 68, detail: 'NVMe SSD', icon: HardDrive },
  { label: 'Rede', value: '2.4 Gbps', progress: 85, detail: '9 ms', icon: Network },
  { label: 'Temperatura', value: '48°C', progress: 48, detail: 'Cooler: 1200rpm', icon: Thermometer },
]

export const liveResourceData = [
  { time: '10:00', usage: 24 },
  { time: '10:05', usage: 38 },
  { time: '10:10', usage: 32 },
  { time: '10:15', usage: 47 },
  { time: '10:20', usage: 35 },
  { time: '10:25', usage: 52 },
  { time: '10:30', usage: 44 },
  { time: '10:35', usage: 61 },
]

export const optimizationStats = [
  { label: 'CPU LOAD', value: '12%' },
  { label: 'RAM USAGE', value: '4.2 GB' },
  { label: 'TEMP', value: '44°C' },
]

export const monitoringSensors = [
  { label: 'CPU Package', value: '48°C', status: 'success', icon: Thermometer },
  { label: 'GPU Core', value: '52°C', status: 'success', icon: Gauge },
  { label: 'Fan Speed', value: '1200 RPM', status: 'info', icon: Fan },
  { label: 'SSD Health', value: '98%', status: 'success', icon: HardDrive },
]
