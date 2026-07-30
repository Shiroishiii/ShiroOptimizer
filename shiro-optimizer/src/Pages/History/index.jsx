import { History, Trash2, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import Card from '../../Components/Ui/Card'
import Button from '../../Components/Ui/Button'
import StatusBadge from '../../Components/Ui/StatusBadge'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

const TYPE_LABELS = {
  optimizer: 'Otimização',
  cleaning: 'Limpeza',
  network: 'Rede',
  gaming: 'Gaming',
}

export default function HistoryPage() {
  const [history, setHistory] = useState(() => hasShiro ? [] : [
    { id: 1, type: 'optimizer', detail: 'Otimização completa executada', success: true, ts: new Date().toISOString() },
    { id: 2, type: 'cleaning', detail: 'Limpeza: 1.2 GB liberados', success: true, ts: new Date(Date.now() - 86400000).toISOString() },
  ])
  const [loading, setLoading] = useState(hasShiro)

  useEffect(() => {
    if (!hasShiro) return
    window.shiro.getHistory().then((h) => { setHistory(h); setLoading(false) })
  }, [])

  const handleClear = async () => {
    if (!hasShiro) { setHistory([]); return }
    await window.shiro.clearHistory()
    setHistory([])
  }

  const handleExport = async () => {
    if (!hasShiro) return
    const result = await window.shiro.exportHistory()
    if (result.success) alert(`Histórico salvo em:\n${result.path}`)
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <History className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Histórico</h1>
          <p className="mt-2 max-w-2xl text-on-muted">Auditoria de ações, resultados e otimizações aplicadas.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleExport}>
            <Download className="h-4 w-4" /> Exportar
          </Button>
          <Button variant="secondary" onClick={handleClear}>
            <Trash2 className="h-4 w-4" /> Limpar
          </Button>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <p className="text-sm text-on-muted">Total de ações</p>
          <p className="font-mono text-3xl font-bold text-white">{history.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-on-muted">Sucesso</p>
          <p className="font-mono text-3xl font-bold text-success">
            {history.filter(h => h.success).length}
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-on-muted">Falhas</p>
          <p className="font-mono text-3xl font-bold text-danger">
            {history.filter(h => !h.success).length}
          </p>
        </Card>
      </div>

      {loading && <p className="text-center text-on-muted">Carregando histórico...</p>}

      {!loading && history.length === 0 && (
        <Card className="flex flex-col items-center gap-4 p-12 text-center">
          <History className="h-12 w-12 text-on-muted/30" />
          <p className="text-on-muted">Nenhuma ação registrada ainda.</p>
        </Card>
      )}

      <div className="space-y-2">
        {history.map((entry) => (
          <Card className="flex items-center gap-4 p-4" key={entry.id}>
            <span className={`text-lg ${entry.success ? 'text-success' : 'text-danger'}`}>
              {entry.success ? '✓' : '✗'}
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{entry.detail}</p>
              <p className="text-xs text-on-muted">
                {new Date(entry.ts).toLocaleString('pt-BR')}
              </p>
            </div>
            <StatusBadge status="info">
              {TYPE_LABELS[entry.type] ?? entry.type}
            </StatusBadge>
          </Card>
        ))}
      </div>
    </div>
  )
}
