import { Gamepad2, Zap } from 'lucide-react'
import { useState } from 'react'
import Card from '../../Components/Ui/Card'
import Button from '../../Components/Ui/Button'
import StatusBadge from '../../Components/Ui/StatusBadge'
import { useSystemStore } from '../../store/systemStore'
import { useGamingStatus } from '../../hooks/useSystemInfo'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

const POWER_PLANS = [
  { id: 'balanced',    label: 'Balanceado',            desc: 'Equilíbrio entre desempenho e economia' },
  { id: 'performance', label: 'Alto Desempenho',       desc: 'Prioriza CPU e GPU em detrimento da bateria' },
  { id: 'ultimate',    label: 'Ultimate Performance',  desc: 'Máximo desempenho — apenas Windows Pro/Enterprise' },
]

export default function GamingPage() {
  useGamingStatus()

  const gamingMode = useSystemStore((s) => s.gamingMode)
  const powerPlan = useSystemStore((s) => s.powerPlan)
  const activeOverlays = useSystemStore((s) => s.activeOverlays)
  const setGamingMode = useSystemStore((s) => s.setGamingMode)
  const setPowerPlan = useSystemStore((s) => s.setPowerPlan)

  const [planLoading, setPlanLoading] = useState(false)
  const [modeLoading, setModeLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const handleToggleGaming = async () => {
    if (!hasShiro) { setGamingMode(!gamingMode); return }
    setModeLoading(true)
    const result = await window.shiro.setGamingMode(!gamingMode)
    if (result.success) {
      setGamingMode(!gamingMode)
      setPowerPlan(result.powerPlan?.plan ?? powerPlan)
      setFeedback(gamingMode ? 'Modo jogo desativado.' : 'Modo jogo ativado! Plano Ultimate aplicado.')
    } else {
      setFeedback(`Erro: ${result.powerPlan?.error ?? 'Não foi possível ativar o modo jogo.'}`)
    }
    setModeLoading(false)
    setTimeout(() => setFeedback(null), 4000)
  }

  const handleSetPlan = async (planId) => {
    if (!hasShiro) { setPowerPlan(planId); return }
    setPlanLoading(true)
    const result = await window.shiro.setPowerPlan(planId)
    if (result.success) {
      setPowerPlan(planId)
      setFeedback(`Plano "${planId}" ativado com sucesso.`)
    } else {
      setFeedback(`Erro: ${result.error}`)
    }
    setPlanLoading(false)
    setTimeout(() => setFeedback(null), 4000)
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <Gamepad2 className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Jogos</h1>
          <p className="mt-2 max-w-2xl text-on-muted">Priorize FPS, latência baixa e recursos para o jogo ativo.</p>
        </div>
        <Button
          disabled={modeLoading}
          onClick={handleToggleGaming}
          variant={gamingMode ? 'secondary' : 'primary'}
        >
          <Gamepad2 className="h-4 w-4" />
          {modeLoading ? 'Aguarde...' : gamingMode ? 'Desativar modo jogo' : 'Ativar modo jogo'}
        </Button>
      </section>

      {feedback && (
        <div className="rounded-lg border border-primary/20 bg-primary-strong/10 px-4 py-3 text-sm text-primary">
          {feedback}
        </div>
      )}

      {/* Status cards */}
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-on-muted">Modo Jogo</span>
            <StatusBadge status={gamingMode ? 'success' : 'info'}>
              {gamingMode ? 'Ativo' : 'Inativo'}
            </StatusBadge>
          </div>
          <div className="flex items-center gap-3">
            <Gamepad2 className="h-8 w-8 text-primary" />
            <p className="text-lg font-bold text-white">{gamingMode ? 'Ativado' : 'Desativado'}</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-on-muted">Overlays ativos</span>
            <StatusBadge status={activeOverlays.length > 0 ? 'warning' : 'success'}>
              {activeOverlays.length > 0 ? `${activeOverlays.length} ativos` : 'Nenhum'}
            </StatusBadge>
          </div>
          {activeOverlays.length > 0
            ? activeOverlays.map((o) => <p className="text-sm text-on-muted" key={o}>{o}</p>)
            : <p className="text-sm text-on-muted">Nenhum overlay detectado.</p>}
        </Card>

        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-on-muted">Plano de energia</span>
            <StatusBadge status="info">live</StatusBadge>
          </div>
          <p className="text-lg font-bold capitalize text-white">{powerPlan}</p>
        </Card>
      </section>

      {/* Power plan selector */}
      <Card className="p-6">
        <h3 className="mb-4 text-lg font-bold text-white">Plano de Energia</h3>
        <div className="grid gap-3 md:grid-cols-3">
          {POWER_PLANS.map((plan) => (
            <button
              className={`rounded-xl border p-4 text-left transition hover:border-primary/50 ${
                powerPlan === plan.id
                  ? 'border-primary bg-primary-strong/10'
                  : 'border-white/10 bg-surface-low'
              } ${planLoading ? 'opacity-50' : ''}`}
              disabled={planLoading}
              key={plan.id}
              onClick={() => handleSetPlan(plan.id)}
            >
              <Zap className={`mb-2 h-5 w-5 ${powerPlan === plan.id ? 'text-primary' : 'text-on-muted'}`} />
              <p className="font-semibold text-white">{plan.label}</p>
              <p className="mt-1 text-xs text-on-muted">{plan.desc}</p>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
