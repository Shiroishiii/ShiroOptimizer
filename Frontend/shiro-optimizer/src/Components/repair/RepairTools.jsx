import { ShieldCheck } from 'lucide-react'

export default function RepairTools() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {['SFC /scannow', 'DISM RestoreHealth', 'Windows Update', 'Serviços críticos'].map((tool) => (
        <div className="rounded-xl border border-white/5 bg-white/5 p-4" key={tool}>
          <ShieldCheck className="mb-3 h-5 w-5 text-primary" />
          <p className="font-semibold text-white">{tool}</p>
          <span className="text-xs text-on-muted">Pronto para integração</span>
        </div>
      ))}
    </div>
  )
}
