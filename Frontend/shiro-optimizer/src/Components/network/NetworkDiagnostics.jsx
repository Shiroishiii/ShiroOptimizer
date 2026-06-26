import { Wifi } from 'lucide-react'
import ProgressBar from '../ui/ProgressBar'

export default function NetworkDiagnostics() {
  return (
    <div className="space-y-5">
      {[
        ['Estabilidade', 96],
        ['Throughput', 85],
        ['DNS Response', 78],
      ].map(([label, value]) => (
        <div key={label}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-on-muted">
              <Wifi className="h-4 w-4 text-primary" />
              {label}
            </span>
            <span className="font-mono text-white">{value}%</span>
          </div>
          <ProgressBar value={value} />
        </div>
      ))}
    </div>
  )
}
