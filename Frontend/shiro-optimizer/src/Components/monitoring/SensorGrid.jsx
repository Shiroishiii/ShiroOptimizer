import { monitoringSensors } from '../../data/systemStats'
import StatusBadge from '../ui/StatusBadge'

export default function SensorGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {monitoringSensors.map((sensor) => {
        const Icon = sensor.icon
        return (
          <div className="rounded-xl border border-white/5 bg-white/5 p-4" key={sensor.label}>
            <div className="mb-4 flex items-center justify-between">
              <Icon className="h-5 w-5 text-primary" />
              <StatusBadge status={sensor.status}>live</StatusBadge>
            </div>
            <p className="text-sm text-on-muted">{sensor.label}</p>
            <strong className="font-mono text-2xl text-white">{sensor.value}</strong>
          </div>
        )
      })}
    </div>
  )
}
