import { Network, RefreshCw, Wifi } from 'lucide-react'
import { useState } from 'react'
import Card from '../../Components/Ui/Card'
import Button from '../../Components/Ui/Button'
import StatusBadge from '../../Components/Ui/StatusBadge'
import { useSystemStore } from '../../store/systemStore'
import { useNetworkStats } from '../../hooks/useSystemInfo'

const hasShiro = typeof window !== 'undefined' && !!window.shiro

function latencyStatus(ms) {
  if (!ms) return 'info'
  if (ms < 20) return 'success'
  if (ms < 60) return 'info'
  return 'warning'
}

export default function NetworkPage() {
  useNetworkStats()

  const networkStats = useSystemStore((s) => s.networkStats)
  const setNetworkStats = useSystemStore((s) => s.setNetworkStats)

  const [optimizing, setOptimizing] = useState(false)
  const [optResult, setOptResult] = useState(null)
  const [refreshing, setRefreshing] = useState(false)

  const refresh = async () => {
    if (!hasShiro) return
    setRefreshing(true)
    const data = await window.shiro.getNetworkStats()
    setNetworkStats(data)
    setRefreshing(false)
  }

  const runOptimize = async () => {
    if (!hasShiro) return
    setOptimizing(true)
    const result = await window.shiro.runNetworkOptimize()
    setOptResult(result)
    setOptimizing(false)
  }

  const statsCards = networkStats
    ? [
        {
          title: 'Latência Google DNS',
          value: networkStats.latencyGoogle != null ? `${networkStats.latencyGoogle} ms` : 'N/D',
          status: latencyStatus(networkStats.latencyGoogle),
        },
        {
          title: 'Latência Cloudflare',
          value: networkStats.latencyCloudflare != null ? `${networkStats.latencyCloudflare} ms` : 'N/D',
          status: latencyStatus(networkStats.latencyCloudflare),
        },
        {
          title: 'Latência média',
          value: networkStats.avgLatency != null ? `${networkStats.avgLatency} ms` : 'Medindo...',
          status: latencyStatus(networkStats.avgLatency),
        },
      ]
    : [
        { title: 'Latência Google DNS', value: 'Medindo...', status: 'info' },
        { title: 'Latência Cloudflare', value: 'Medindo...', status: 'info' },
        { title: 'Latência média', value: '---', status: 'info' },
      ]

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <Network className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Rede</h1>
          <p className="mt-2 max-w-2xl text-on-muted">Ajustes de latência, DNS e buffers para conexões estáveis.</p>
        </div>
        <div className="flex gap-3">
          <Button disabled={refreshing} variant="secondary" onClick={refresh}>
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Atualizar
          </Button>
          <Button disabled={optimizing} onClick={runOptimize}>
            <Wifi className="h-4 w-4" />
            {optimizing ? 'Otimizando...' : 'Otimizar rede'}
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {statsCards.map((card) => (
          <Card className="p-6" key={card.title}>
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-on-muted">{card.title}</span>
              <StatusBadge status={card.status}>live</StatusBadge>
            </div>
            <p className="font-mono text-2xl font-bold text-white">{card.value}</p>
          </Card>
        ))}
      </section>

      {networkStats?.interfaces && (
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Interfaces de rede</h3>
          <div className="space-y-3">
            {networkStats.interfaces.map((iface) => (
              <div className="flex items-start gap-3 rounded-lg bg-surface-low p-3" key={iface.name}>
                <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-white">{iface.name}</p>
                  {iface.addresses.filter(a => !a.internal).map((a) => (
                    <p className="font-mono text-sm text-on-muted" key={a.address}>
                      {a.address} ({a.family})
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {optResult && (
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Resultado da otimização</h3>
          <div className="space-y-2">
            {optResult.results.map((r) => (
              <div className="flex items-center gap-3 text-sm" key={r.label}>
                <span className={r.success ? 'text-success' : 'text-danger'}>
                  {r.success ? '✓' : '✗'}
                </span>
                <span className="text-on-surface">{r.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-on-muted">
            Reinicie o computador para que as alterações de TCP/IP tenham efeito completo.
          </p>
        </Card>
      )}
    </div>
  )
}
