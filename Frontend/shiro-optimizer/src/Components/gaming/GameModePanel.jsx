import { Gamepad2 } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'

export default function GameModePanel() {
  return (
    <Card className="flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary-strong/10 text-primary shadow-[0_0_45px_rgba(139,92,246,.25)]">
        <Gamepad2 className="h-10 w-10" />
      </div>
      <h3 className="text-xl font-bold text-white">Modo Jogo Inteligente</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-on-muted">Preparado para pausar processos, reduzir overlays e priorizar recursos do jogo ativo.</p>
      <Button className="mt-6">Ativar perfil</Button>
    </Card>
  )
}
