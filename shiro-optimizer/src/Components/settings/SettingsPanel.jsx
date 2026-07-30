import { ToggleRight } from 'lucide-react'

export default function SettingsPanel() {
  return (
    <div className="space-y-3">
      {['Auto-Shiro em segundo plano', 'Notificações essenciais', 'Coleta local de métricas'].map((label) => (
        <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3" key={label}>
          <span className="text-sm font-semibold text-white">{label}</span>
          <ToggleRight className="h-6 w-6 text-primary" />
        </div>
      ))}
    </div>
  )
}
