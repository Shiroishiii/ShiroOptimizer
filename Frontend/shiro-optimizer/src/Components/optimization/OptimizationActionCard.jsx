import Button from '../ui/Button'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'

export default function OptimizationActionCard({ action, wide = false }) {
  const Icon = action.icon

  return (
    <Card className={`flex items-start gap-4 p-6 ${wide ? 'md:col-span-2' : ''}`}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-strong/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-white">{action.title}</h3>
          <StatusBadge status={action.tone}>Impacto: {action.impact}</StatusBadge>
        </div>
        <p className="mb-4 text-sm leading-6 text-on-muted">{action.description}</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-success">{action.status}</span>
          <Button variant="ghost">Configurar</Button>
        </div>
      </div>
    </Card>
  )
}
