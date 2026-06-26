import { CheckCircle2 } from 'lucide-react'

export default function CleanupChecklist({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3" key={item.title}>
          <span className="flex items-center gap-3 text-sm text-on-muted">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            {item.title}
          </span>
          <span className="font-mono text-sm text-white">{item.value}</span>
        </div>
      ))}
    </div>
  )
}
