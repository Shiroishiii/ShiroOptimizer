import { Bolt, CheckCircle2, Cpu, MonitorCog } from 'lucide-react'
import { useEffect, useState } from 'react'
import OptimizationActionCard from '../../Components/optimization/OptimizationActionCard'
import Card from '../../Components/Ui/Card'
import Modal from '../../Components/Ui/Modal'
import ProgressBar from '../../Components/Ui/ProgressBar'
import { optimizationActions } from '../../data/suggestions'
import { useSystemStore } from '../../store/systemStore'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

export default function OptimizationPage() {
  const { cpu, ram, isOptimizing, optimizationProgress, optimizationStep,
          lastOptimizationResult, setOptimizing, setOptimizationProgress,
          setOptimizationStep, setLastOptimizationResult } = useSystemStore()
  const [recommendations, setRecommendations] = useState(null)
  const [enabled, setEnabled] = useState({})

  useEffect(() => {
    if (!hasShiro) return
    const unsub = window.shiro.onOptimizerProgress((data) => {
      setOptimizationProgress(data.percent)
      setOptimizationStep(data.label)
      if (data.step === 'done') {
        setTimeout(() => setOptimizing(false), 800)
      }
    })
    return unsub
  }, [])

  useEffect(() => {
    if (!hasShiro) return
    window.shiro.getRecommendations().then((data) => {
      setRecommendations(data)
      const defaults = [...data.cpu.recommendations, ...data.gpu.recommendations]
        .reduce((settings, item) => ({ ...settings, [item.id]: item.recommended }), {})
      setEnabled(defaults)
    }).catch(() => setRecommendations(null))
  }, [])

  const startOptimization = async () => {
    if (!hasShiro) {
      // Modo demo sem Electron
      setOptimizationProgress(0)
      setOptimizing(true)
      let p = 0
      const t = setInterval(() => {
        p = Math.min(p + 4, 100)
        setOptimizationProgress(p)
        if (p >= 100) { clearInterval(t); setTimeout(() => setOptimizing(false), 600) }
      }, 120)
      return
    }
    setOptimizationProgress(0)
    setOptimizationStep('Iniciando...')
    setOptimizing(true)
    const result = await window.shiro.runOptimization()
    setLastOptimizationResult(result)
  }

  const stats = [
    { label: 'CPU LOAD', value: cpu ? `${cpu.average}%` : '--' },
    { label: 'RAM USAGE', value: ram ? `${ram.usedGb} GB` : '--' },
    { label: 'ÚLTIMO RESULTADO', value: lastOptimizationResult ? '✓ Concluído' : 'Nenhum' },
  ]

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
      <div className="relative flex flex-col items-center py-8 text-center">
        <div className="absolute inset-0 animate-pulse rounded-full bg-primary-strong/10 blur-[100px]" />
        <button
          className="relative z-10 flex h-64 w-64 flex-col items-center justify-center gap-2 rounded-full bg-gradient-to-br from-primary-strong to-primary-deep text-white shadow-[0_0_50px_rgba(139,92,246,0.4)] transition hover:scale-[1.05] active:scale-95 disabled:opacity-60"
          disabled={isOptimizing}
          onClick={startOptimization}
          style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}
        >
          <Bolt className="h-16 w-16 fill-white" />
          <span className="text-lg font-extrabold tracking-widest">
            {isOptimizing ? 'OTIMIZANDO...' : 'OTIMIZAR AGORA'}
          </span>
        </button>

        <div className="mt-14 grid w-full max-w-4xl grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div className="border-white/5 px-4 text-center even:border-x" key={stat.label}>
              <span className="text-xs font-bold text-on-muted">{stat.label}</span>
              <p className="font-mono text-2xl font-semibold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="grid w-full gap-6 md:grid-cols-2">
        {optimizationActions.map((action, index) => (
          <OptimizationActionCard action={action} key={action.title} wide={index === 2} />
        ))}
      </section>

      <section className="w-full space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Configuração orientada pelo hardware</p>
          <h2 className="mt-1 text-2xl font-bold text-white">Recomendações para este PC</h2>
          <p className="mt-1 text-sm text-on-muted">As opções abaixo são uma lista personalizada. Elas não alteram drivers automaticamente.</p>
        </div>
        {!recommendations && <Card className="p-5 text-sm text-on-muted">Detectando processador e placa de vídeo…</Card>}
        {recommendations && (
          <div className="grid gap-5 lg:grid-cols-2">
            <RecommendationGroup
              icon={Cpu}
              title="CPU e Windows"
              subtitle={`${recommendations.cpu.model} · ${recommendations.cpu.cores} núcleos · uso atual ${recommendations.cpu.usage}%`}
              items={recommendations.cpu.recommendations}
              enabled={enabled}
              setEnabled={setEnabled}
            />
            <RecommendationGroup
              icon={MonitorCog}
              title={recommendations.gpu.vendor === 'nvidia' ? 'GPU NVIDIA' : recommendations.gpu.vendor === 'amd' ? 'GPU AMD' : 'GPU e gráficos'}
              subtitle={recommendations.gpu.name}
              items={recommendations.gpu.recommendations}
              enabled={enabled}
              setEnabled={setEnabled}
            />
          </div>
        )}
      </section>

      <Card className="w-full p-6" hover={false}>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-on-muted">Status global</span>
            <h4 className="text-lg font-bold text-white">
              {isOptimizing ? optimizationStep || 'Processando...' : 'Sistema operando em modo normal'}
            </h4>
          </div>
          <span className="font-mono text-2xl text-primary">{optimizationProgress}%</span>
        </div>
        <ProgressBar className="h-3" value={optimizationProgress} />
        {lastOptimizationResult && (
          <p className="mt-3 text-xs text-success">
            Última otimização: {new Date(lastOptimizationResult.ts).toLocaleString('pt-BR')}
            {' '}— {lastOptimizationResult.results?.length ?? 0} etapas concluídas
          </p>
        )}
      </Card>

      <Modal open={isOptimizing} title="Otimizando" onClose={() => {}}>
        <p className="mb-2 text-on-muted">
          {optimizationStep || 'Escaneando registros, limpando caches e ajustando prioridade de recursos.'}
        </p>
        <ProgressBar className="mt-4 h-3" value={optimizationProgress} />
        <p className="mt-2 text-right font-mono text-sm text-primary">{optimizationProgress}%</p>
      </Modal>
    </div>
  )
}

function RecommendationGroup({ icon: Icon, title, subtitle, items, enabled, setEnabled }) {
  return (
    <Card className="p-6" hover={false}>
      <div className="mb-5 flex gap-3">
        <Icon className="mt-0.5 h-6 w-6 text-primary" />
        <div><h3 className="font-bold text-white">{title}</h3><p className="text-xs text-on-muted">{subtitle}</p></div>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <label className="flex cursor-pointer gap-3" key={item.id}>
            <input
              checked={Boolean(enabled[item.id])}
              className="mt-1 h-4 w-4 accent-violet-500"
              onChange={() => setEnabled((current) => ({ ...current, [item.id]: !current[item.id] }))}
              type="checkbox"
            />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2 font-medium text-white">
                {item.title}
                {item.recommended && <span className="inline-flex items-center gap-1 text-xs text-success"><CheckCircle2 className="h-3.5 w-3.5" />Recomendado</span>}
              </span>
              <span className="mt-1 block text-xs text-primary">{item.action}</span>
              <span className="mt-1 block text-xs leading-5 text-on-muted">{item.note}</span>
            </span>
          </label>
        ))}
      </div>
    </Card>
  )
}
