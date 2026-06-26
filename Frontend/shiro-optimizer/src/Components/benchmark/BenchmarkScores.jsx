import { benchmarkData } from '../../data/benchmarkData'
import ProgressBar from '../ui/ProgressBar'

export default function BenchmarkScores() {
  const max = Math.max(...benchmarkData.map((item) => item.score))

  return (
    <div className="space-y-5">
      {benchmarkData.map((item) => (
        <div key={item.name}>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">{item.name}</span>
            <span className="font-mono text-sm text-primary">{item.score} {item.change}</span>
          </div>
          <ProgressBar value={(item.score / max) * 100} />
        </div>
      ))}
    </div>
  )
}
