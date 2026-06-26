import { X } from 'lucide-react'
import Button from './Button'
import Card from './Card'

export default function Modal({ open, title, children, onClose }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-6 backdrop-blur-xl">
      <Card className="w-full max-w-lg p-6" hover={false}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <Button aria-label="Fechar modal" className="h-9 w-9 rounded-full p-0" onClick={onClose} variant="ghost">
            <X className="h-4 w-4" />
          </Button>
        </div>
        {children}
      </Card>
    </div>
  )
}
