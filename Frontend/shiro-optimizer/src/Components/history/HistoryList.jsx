import { historyItems } from '../../data/benchmarkData'

export default function HistoryList() {
  return (
    <div className="space-y-3">
      {historyItems.map((item) => (
        <div className="rounded-xl border border-white/5 bg-white/5 p-4" key={`${item.action}-${item.date}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-white">{item.action}</h3>
            <span className="text-xs text-on-muted">{item.date}</span>
          </div>
          <p className="mt-2 text-sm text-primary">{item.result}</p>
        </div>
      ))}
    </div>
  )
}
