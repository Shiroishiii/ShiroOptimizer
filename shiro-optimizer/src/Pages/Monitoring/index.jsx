import { Cpu, HardDrive, MemoryStick, RefreshCw } from 'lucide-react'
import Card from '../../Components/Ui/Card'
import StatusBadge from '../../Components/Ui/StatusBadge'
import ProgressBar from '../../Components/Ui/ProgressBar'
import { useSystemStore } from '../../store/systemStore'

function statusFromPercent(p) {
  if (p == null) return 'info'
  if (p < 60) return 'success'
  if (p < 80) return 'info'
  return 'warning'
}

export default function MonitoringPage() {
  const cpu = useSystemStore((s) => s.cpu)
  const ram = useSystemStore((s) => s.ram)
  const disk = useSystemStore((s) => s.disk)
  const gpu = useSystemStore((s) => s.gpu)
  const loading = useSystemStore((s) => s.loading)

  const sensors = [
    {
      label: 'CPU',
      value: cpu ? `${cpu.average}%` : '---',
      detail: cpu?.model ?? 'Processador',
      progress: cpu?.average ?? 0,
      status: statusFromPercent(cpu?.average),
      icon: Cpu,
    },
    {
      label: 'RAM',
      value: ram ? `${ram.usedPercent}%` : '---',
      detail: ram ? `${ram.usedGb} / ${ram.totalGb} GB` : 'Memória',
      progress: ram?.usedPercent ?? 0,
      status: statusFromPercent(ram?.usedPercent),
      icon: MemoryStick,
    },
    ...(disk ?? []).map((d) => ({
      label: `Disco ${d.drive}`,
      value: `${d.usedPercent}%`,
      detail: `${d.usedGb} / ${d.totalGb} GB`,
      progress: d.usedPercent,
      status: statusFromPercent(d.usedPercent),
      icon: HardDrive,
    })),
    ...(gpu ? [{
      label: 'GPU',
      value: gpu.name,
      detail: gpu.ramGb !== '?' ? `${gpu.ramGb} GB VRAM` : 'VRAM desconhecida',
      progress: 0,
      status: 'info',
      icon: Cpu,
    }] : []),
  ]

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <Cpu className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Monitoramento</h1>
          <p className="mt-2 max-w-2xl text-on-muted">
            Sensores ao vivo — atualiza automaticamente a cada 2 segundos.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary-strong/10 px-3 py-2 text-xs text-primary">
          <RefreshCw className="h-3 w-3 animate-spin" />
          Ao vivo
        </div>
      </section>

      {loading && (
        <p className="text-center text-on-muted">Coletando dados do sistema...</p>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sensors.map((sensor) => {
          const Icon = sensor.icon
          return (
            <Card className="p-6" key={sensor.label}>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-strong/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-on-surface">{sensor.label}</span>
                </div>
                <StatusBadge pulse status={sensor.status}>ao vivo</StatusBadge>
              </div>
              <p className="font-mono text-3xl font-bold text-white">{sensor.value}</p>
              <p className="mt-1 text-xs text-on-muted">{sensor.detail}</p>
              {sensor.progress > 0 && <ProgressBar className="mt-3 h-1.5" value={sensor.progress} />}
            </Card>
          )
        })}
      </div>

      {cpu?.perCore && (
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Uso por núcleo</h3>
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))' }}>
            {cpu.perCore.map((usage, i) => (
              <div className="text-center" key={i}>
                <p className="mb-1 text-xs text-on-muted">Core {i}</p>
                <p className="font-mono text-lg font-bold text-white">{usage}%</p>
                <ProgressBar className="mt-1 h-1" value={usage} />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
