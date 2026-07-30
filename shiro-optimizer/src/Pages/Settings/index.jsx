import { RotateCcw, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { useEffect, useState } from 'react'
import Button from '../../Components/Ui/Button'
import Card from '../../Components/Ui/Card'
import StatusBadge from '../../Components/Ui/StatusBadge'
import { actionCategories, actionStatus, profiles } from '../../data/actionCatalog'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

export default function SettingsPage() {
  const [profile, setProfile] = useState(() => localStorage.getItem('shiro-profile') ?? 'competitive')
  const [selected, setSelected] = useState({})
  const [backups, setBackups] = useState([])
  const [restoreStatus, setRestoreStatus] = useState('')

  const toggle = (key) => setSelected((current) => ({ ...current, [key]: !current[key] }))
  const selectProfile = (id) => { setProfile(id); localStorage.setItem('shiro-profile', id) }

  useEffect(() => {
    if (!hasShiro) return
    window.shiro.getBackups().then(setBackups).catch(() => setBackups([]))
  }, [])

  const restoreLatest = async () => {
    if (!backups[0]) return
    const result = await window.shiro.restoreBackup(backups[0].id)
    setRestoreStatus(result.success ? result.results.join(' · ') : result.error)
  }

  return (
    <div className="space-y-6">
      <section>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary"><SlidersHorizontal className="h-7 w-7" /></div>
        <h1 className="text-3xl font-extrabold text-white">Central de ações</h1>
        <p className="mt-2 max-w-3xl text-on-muted">Monte um perfil antes de executar mudanças. Ações avançadas só serão liberadas com backup e restauração próprios.</p>
      </section>

      <Card className="p-6" hover={false}>
        <div className="mb-4 flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-success" /><div><h2 className="font-bold text-white">Proteção antes da alteração</h2><p className="text-sm text-on-muted">O histórico registra execuções. Itens reversíveis terão ponto de restauração ou backup antes de aplicar.</p></div></div>
        <Button disabled={!backups[0]} onClick={restoreLatest} title={backups[0] ? backups[0].label : 'Disponível após uma alteração reversível registrada'} variant="secondary"><RotateCcw className="h-4 w-4" /> Restaurar última alteração</Button>
        {backups[0] && <p className="mt-3 text-xs text-primary">Backup disponível: {backups[0].label} · {new Date(backups[0].createdAt).toLocaleString('pt-BR')}</p>}
        {restoreStatus && <p className="mt-3 text-xs text-success">{restoreStatus}</p>}
        <p className="mt-3 text-xs text-on-muted">A limpeza de arquivos é irreversível. Configurações do Windows só serão executadas quando houver captura e restauração verificadas.</p>
      </Card>

      <section>
        <h2 className="mb-3 text-xl font-bold text-white">Perfis</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {profiles.map((item) => <button className={`rounded-xl border p-4 text-left transition ${profile === item.id ? 'border-primary bg-primary-strong/10' : 'border-white/10 bg-white/[.03] hover:border-white/20'}`} key={item.id} onClick={() => selectProfile(item.id)}><strong className="block text-white">{item.name}</strong><span className="mt-1 block text-xs leading-5 text-on-muted">{item.description}</span></button>)}
        </div>
      </section>

      {actionCategories.map((category) => (
        <Card className="p-6" hover={false} key={category.name}>
          <h2 className="mb-4 text-xl font-bold text-white">{category.name}</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {category.actions.map(([name, status]) => {
              const key = `${category.name}:${name}`
              const meta = actionStatus[status]
              return <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-white/[.03] p-3" key={key}><input checked={Boolean(selected[key])} className="h-4 w-4 accent-violet-500" disabled={status === 'planned'} onChange={() => toggle(key)} type="checkbox" /><span className="min-w-0 flex-1 text-sm text-on-surface">{name}</span><StatusBadge status={meta.tone}>{meta.label}</StatusBadge></label>
            })}
          </div>
        </Card>
      ))}
    </div>
  )
}
