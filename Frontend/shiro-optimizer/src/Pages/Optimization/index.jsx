import { Bolt } from 'lucide-react'
import { useEffect } from 'react'
import OptimizationActionCard from '../../components/optimization/OptimizationActionCard'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import ProgressBar from '../../components/ui/ProgressBar'
import { optimizationActions } from '../../data/suggestions'
import { optimizationStats } from '../../data/systemStats'
import { useSystemStore } from '../../store/systemStore'

export default function OptimizationPage() {
  const { isOptimizing, optimizationProgress, setOptimizationProgress, setOptimizing } = useSystemStore()

  useEffect(() => {
    if (!isOptimizing) return undefined
    const timer = window.setInterval(() => {
      setOptimizationProgress(Math.min(optimizationProgress + 4, 100))
    }, 120)
    if (optimizationProgress >= 100) window.setTimeout(() => setOptimizing(false), 600)
    return () => window.clearInterval(timer)
  }, [isOptimizing, optimizationProgress, setOptimizationProgress, setOptimizing])

  const startOptimization = () => {
    setOptimizationProgress(0)
    setOptimizing(true)
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
      <div className="relative flex flex-col items-center py-8 text-center">
        <div className="absolute inset-0 animate-pulse rounded-full bg-primary-strong/10 blur-[100px]" />
        <button className="relative z-10 flex h-64 w-64 flex-col items-center justify-center gap-2 rounded-full bg-gradient-to-br from-primary-strong to-primary-deep text-white shadow-[0_0_50px_rgba(139,92,246,0.4)] transition hover:scale-[1.05] active:scale-95" onClick={startOptimization} style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}>
          <Bolt className="h-16 w-16 fill-white" />
          <span className="text-lg font-extrabold tracking-widest">OTIMIZAR AGORA</span>
        </button>
        <div className="mt-14 grid w-full max-w-4xl grid-cols-3 gap-6">
          {optimizationStats.map((stat) => (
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

      <Card className="w-full p-6" hover={false}>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-on-muted">Status global</span>
            <h4 className="text-lg font-bold text-white">Sistema operando em modo normal</h4>
          </div>
          <span className="font-mono text-2xl text-primary">{optimizationProgress}%</span>
        </div>
        <ProgressBar className="h-3" value={optimizationProgress} />
        <div className="mt-4 flex justify-between text-xs italic text-on-muted">
          <span>Última otimização: há 2 dias</span>
          <span>Saúde do SSD: 98% (Excelente)</span>
        </div>
      </Card>

      <Modal open={isOptimizing} title="Otimizando" onClose={() => setOptimizing(false)}>
        <p className="mb-6 text-on-muted">Escaneando registros, limpando caches e ajustando prioridade de recursos.</p>
        <ProgressBar className="h-3" value={optimizationProgress} />
        <Button className="mt-6 w-full" variant="secondary" onClick={() => setOptiming(false)}>
          Cancelar
        </Button>
      </Modal>
    </div>
  )
}
