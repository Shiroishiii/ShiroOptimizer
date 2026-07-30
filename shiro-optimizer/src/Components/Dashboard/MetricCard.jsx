import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'

export default function MetricCard({ metric }) {
  const Icon = metric.icon

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-strong/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-mono text-xs text-on-muted">{metric.detail}</span>
      </div>
      <p className="mb-1 text-sm text-on-muted">{metric.label}</p>
      <h4 className="font-mono text-2xl font-semibold text-white">{metric.value}</h4>
      {typeof metric.progress === 'number' && <ProgressBar className="mt-3 h-1" value={metric.progress} />}
    </Card>
  )
}
