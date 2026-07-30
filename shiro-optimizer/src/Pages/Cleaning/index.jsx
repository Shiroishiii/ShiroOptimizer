import { BrushCleaning, Scan, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import Card from '../../Components/Ui/Card'
import Button from '../../Components/Ui/Button'
import StatusBadge from '../../Components/Ui/StatusBadge'
import ProgressBar from '../../Components/Ui/ProgressBar'
import Modal from '../../Components/Ui/Modal'
import { useSystemStore } from '../../store/systemStore'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

export default function CleaningPage() {
  const cleanScan = useSystemStore((s) => s.cleanScan)
  const cleanProgress = useSystemStore((s) => s.cleanProgress)
  const setCleanScan = useSystemStore((s) => s.setCleanScan)
  const setCleanProgress = useSystemStore((s) => s.setCleanProgress)

  const [scanning, setScanning] = useState(false)
  const [cleaning, setCleaning] = useState(false)
  const [cleanResult, setCleanResult] = useState(null)
  const [selected, setSelected] = useState([])
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!hasShiro) return
    // Listener de progresso da limpeza
    const unsub = window.shiro.onCleanProgress((data) => setCleanProgress(data.label))
    return unsub
  }, [])

  const runScan = async () => {
    if (!hasShiro) {
      // Demo mock
      setCleanScan({
        targets: [
          { id: 'temp_user', label: 'Temporários do usuário', size: '1.2 GB', status: 'warning', bytes: 1.2e9 },
          { id: 'temp_win',  label: 'Temporários do Windows', size: '340 MB', status: 'info',    bytes: 340e6 },
          { id: 'directx_shader_cache', label: 'Cache de shaders DirectX', size: '80 MB', status: 'success', bytes: 80e6 },
        ],
        totalSize: '1.6 GB',
      })
      setSelected(['temp_user', 'temp_win', 'directx_shader_cache'])
      return
    }
    setScanning(true)
    const result = await window.shiro.scanJunk()
    setCleanScan(result)
    setSelected(result.targets.map((t) => t.id))
    setScanning(false)
  }

  const runClean = async () => {
    if (!hasShiro) return
    setCleaning(true)
    setCleanProgress('Iniciando limpeza...')
    const result = await window.shiro.runCleanup(selected)
    setCleanResult(result)
    setCleanScan(null)
    setCleaning(false)
    setCleanProgress('')
  }

  const selectedBytes = cleanScan?.targets
    .filter((target) => selected.includes(target.id))
    .reduce((total, target) => total + target.bytes, 0) ?? 0

  const selectedSize = selectedBytes >= 1e9
    ? `${(selectedBytes / 1e9).toFixed(1)} GB`
    : `${Math.round(selectedBytes / 1e6)} MB`

  const toggleTarget = (id) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <BrushCleaning className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Limpeza</h1>
          <p className="mt-2 max-w-2xl text-on-muted">Remova resíduos e mantenha o Windows leve.</p>
        </div>
        <div className="flex gap-3">
          <Button disabled={scanning} variant="secondary" onClick={runScan}>
            <Scan className="h-4 w-4" />
            {scanning ? 'Escaneando...' : 'Escanear'}
          </Button>
          {cleanScan && (
            <Button disabled={cleaning || selected.length === 0} onClick={() => setConfirming(true)}>
              <Trash2 className="h-4 w-4" />
              {cleaning ? 'Limpando...' : `Limpar seleção (${selectedSize})`}
            </Button>
          )}
        </div>
      </section>

      {cleaning && (
        <Card className="p-6">
          <p className="mb-3 text-sm text-on-muted">{cleanProgress}</p>
          <ProgressBar className="h-2" value={50} />
        </Card>
      )}

      {cleanResult && !cleaning && (
        <Card className="p-6">
          <h3 className="mb-3 text-lg font-bold text-success">
            ✓ Limpeza concluída — {cleanResult.totalFreed} liberados
          </h3>
          <div className="space-y-2">
            {cleanResult.results.map((r) => (
              <div className="flex items-center gap-3 text-sm" key={r.id}>
                <span className={r.success ? 'text-success' : 'text-danger'}>{r.success ? '✓' : '✗'}</span>
                <span className="text-on-surface">{r.label}</span>
                <span className="ml-auto font-mono text-on-muted">{r.freed}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {!cleanScan && !cleanResult && !scanning && (
        <Card className="flex flex-col items-center gap-4 p-12 text-center">
          <BrushCleaning className="h-12 w-12 text-on-muted/30" />
          <p className="text-on-muted">Clique em Escanear para detectar arquivos desnecessários.</p>
        </Card>
      )}

      {cleanScan && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-on-muted">Selecione o que deseja limpar:</p>
            <div className="flex gap-2 text-xs">
              <button className="text-primary hover:underline" onClick={() => setSelected(cleanScan.targets.map((target) => target.id))}>Selecionar tudo</button>
              <button className="text-on-muted hover:text-white hover:underline" onClick={() => setSelected([])}>Limpar seleção</button>
            </div>
          </div>
          {cleanScan.targets.map((target) => (
            <Card
              className={`cursor-pointer p-5 transition ${selected.includes(target.id) ? 'border-primary/40' : 'border-white/5'}`}
              key={target.id}
              onClick={() => toggleTarget(target.id)}
            >
              <div className="flex items-center gap-4">
                <div className={`h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 ${
                  selected.includes(target.id) ? 'border-primary bg-primary' : 'border-white/20'
                }`}>
                  {selected.includes(target.id) && <span className="text-xs text-black font-bold">✓</span>}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{target.label}</p>
                  <p className="text-xs text-on-muted">{target.path}</p>
                </div>
                <StatusBadge status={target.status}>{target.size}</StatusBadge>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={confirming} title="Confirmar limpeza" onClose={() => setConfirming(false)}>
        <p className="text-sm leading-6 text-on-muted">
          Serão removidos arquivos temporários selecionados, estimados em <strong className="text-white">{selectedSize}</strong>.
          Arquivos em uso podem ser ignorados e a limpeza não remove documentos pessoais.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setConfirming(false)}>Cancelar</Button>
          <Button onClick={() => { setConfirming(false); runClean() }}>Limpar agora</Button>
        </div>
      </Modal>
    </div>
  )
}
