import { Sparkles } from 'lucide-react'
import Button from '../ui/Button'

export default function DashboardHeader({ message }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="mb-1 text-2xl font-bold text-white sm:text-3xl">Bem-vindo ao Shiro Optimizer</h2>
        <p className="text-on-muted">{message}</p>
      </div>
      <Button className="px-8 py-3">
        <Sparkles className="h-5 w-5" />
        Corrigir Agora
      </Button>
    </div>
  )
}
