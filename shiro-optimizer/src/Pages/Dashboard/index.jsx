import { Activity, ArrowRight, Cpu, Gamepad2, HardDrive, MemoryStick, Network, Settings2, ShieldCheck, Trash2, Video } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Card from '../../Components/Ui/Card'
import DashboardHeader from '../../Components/Dashboard/DashboardHeader'
import ResourceChart from '../../Components/Dashboard/ResourceChart'
import ResourceGrid from '../../Components/Dashboard/ResourceGrid'
import SuggestionsPanel from '../../Components/Dashboard/SuggestionsPanel'
import SystemHealthCard from '../../Components/Dashboard/SystemHealthCard'
import { useSystemStore } from '../../store/systemStore'

function buildResources(cpu, ram, disk, gpu) {
  const resources = []

  if (cpu) {
    resources.push({
      label: 'Processador',
      value: `${cpu.average}%`,
      progress: cpu.average,
      detail: cpu.model ? cpu.model.slice(0, 20) : `${cpu.cores} núcleos`,
      icon: Cpu,
    })
  }

  if (ram) {
    resources.push({
      label: 'Memória RAM',
      value: `${ram.usedPercent}%`,
      progress: ram.usedPercent,
      detail: `${ram.usedGb} / ${ram.totalGb} GB`,
      icon: MemoryStick,
    })
  }

  if (disk && disk[0]) {
    resources.push({
      label: 'Armazenamento',
      value: `${disk[0].usedPercent}%`,
      progress: disk[0].usedPercent,
      detail: `${disk[0].usedGb} / ${disk[0].totalGb} GB`,
      icon: HardDrive,
    })
  }

  if (gpu) {
    resources.push({
      label: 'Placa de vídeo',
      value: gpu.ramGb && gpu.ramGb !== '?' ? `${gpu.ramGb} GB` : 'Detectada',
      progress: null,
      detail: gpu.name?.slice(0, 24) ?? 'GPU',
      icon: Video,
    })
  }

  return resources
}

export default function DashboardPage() {
  const health = useSystemStore((s) => s.health)
  const cpu = useSystemStore((s) => s.cpu)
  const ram = useSystemStore((s) => s.ram)
  const disk = useSystemStore((s) => s.disk)
  const gpu = useSystemStore((s) => s.gpu)
  const loading = useSystemStore((s) => s.loading)
  const navigate = useNavigate()

  const resources = buildResources(cpu, ram, disk, gpu)
  const modules = [
    { title: 'Limpeza seletiva', detail: 'Arquivos temporários e caches', icon: Trash2, path: '/cleaning', tone: 'text-success' },
    { title: 'Perfil de jogo', detail: 'Energia, GPU e baixa latência', icon: Gamepad2, path: '/gaming', tone: 'text-primary' },
    { title: 'Rede', detail: 'Diagnóstico e ações seguras', icon: Network, path: '/network', tone: 'text-tertiary' },
    { title: 'Central de ações', detail: 'Perfis, segurança e restauração', icon: Settings2, path: '/settings', tone: 'text-warning' },
  ]

  return (
    <>
      <DashboardHeader message={health.message} onOpenCenter={() => navigate('/settings')} />
      <section className="grid grid-cols-12 gap-4">
        <SystemHealthCard health={health} loading={loading} />
        <ResourceGrid resources={resources} loading={loading} />
        <ResourceChart />
        <SuggestionsPanel onOpenCenter={() => navigate('/settings')} />
      </section>
      <section className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_.8fr]">
        <Card className="p-6" hover={false}>
          <div className="mb-5 flex items-center justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-primary">Acesso rápido</p><h3 className="mt-1 text-xl font-bold text-white">Módulos operacionais</h3></div>
            <Activity className="h-5 w-5 text-on-muted" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {modules.map(({ title, detail, icon: Icon, path, tone }) => <button className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[.03] p-4 text-left transition hover:border-primary/40 hover:bg-primary-strong/10" key={title} onClick={() => navigate(path)}><Icon className={`h-5 w-5 ${tone}`} /><span className="min-w-0 flex-1"><span className="block font-semibold text-white">{title}</span><span className="block truncate text-xs text-on-muted">{detail}</span></span><ArrowRight className="h-4 w-4 text-on-muted transition group-hover:translate-x-1 group-hover:text-primary" /></button>)}
          </div>
        </Card>
        <Card className="flex flex-col justify-between p-6" hover={false}>
          <div><ShieldCheck className="h-7 w-7 text-success" /><h3 className="mt-4 text-lg font-bold text-white">Alterações sob controle</h3><p className="mt-2 text-sm leading-6 text-on-muted">Ações avançadas só são liberadas com confirmação e mecanismo de restauração verificado.</p></div>
          <button className="mt-6 text-left text-sm font-bold text-primary hover:underline" onClick={() => navigate('/history')}>Ver histórico de ações →</button>
        </Card>
      </section>
    </>
  )
}
