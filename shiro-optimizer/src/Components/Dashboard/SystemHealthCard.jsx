import CircularProgress from '../ui/CircularProgress'
import StatusBadge from '../ui/StatusBadge'
import Card from '../ui/Card'

export default function SystemHealthCard({ health }) {
  return (
    <Card className="col-span-12 flex flex-col items-center justify-center p-6 text-center lg:col-span-4">
      <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-on-muted">Saúde geral do sistema</h3>
      <CircularProgress value={health.score} />
      <div className="mt-6">
        <StatusBadge pulse status="info">
          {health.status}
        </StatusBadge>
      </div>
    </Card>
  )
}
