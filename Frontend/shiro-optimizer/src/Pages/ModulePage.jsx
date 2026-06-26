import BenchmarkScores from '../components/benchmark/BenchmarkScores'
import CleanupChecklist from '../components/cleaning/CleanupChecklist'
import DriverList from '../components/drivers/DriverList'
import GameModePanel from '../components/gaming/GameModePanel'
import HistoryList from '../components/history/HistoryList'
import SensorGrid from '../components/monitoring/SensorGrid'
import NetworkDiagnostics from '../components/network/NetworkDiagnostics'
import RepairTools from '../components/repair/RepairTools'
import SettingsPanel from '../components/settings/SettingsPanel'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import StatusBadge from '../components/ui/StatusBadge'
import { modulePages, readinessItems } from '../data/pageData'

const detailComponents = {
  benchmark: BenchmarkScores,
  cleaning: CleanupChecklist,
  drivers: DriverList,
  gaming: GameModePanel,
  history: HistoryList,
  monitoring: SensorGrid,
  network: NetworkDiagnostics,
  repair: RepairTools,
  settings: SettingsPanel,
}

export default function ModulePage({ type }) {
  const page = modulePages[type]
  const Icon = page.icon
  const Detail = detailComponents[type]

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-strong/10 text-primary">
            <Icon className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">{page.title}</h1>
          <p className="mt-2 max-w-2xl text-on-muted">{page.subtitle}</p>
        </div>
        <Button>{page.action}</Button>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {page.cards.map((card) => (
          <Card className="p-6" key={card.title}>
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-on-muted">{card.title}</span>
              <StatusBadge status={card.status}>live</StatusBadge>
            </div>
            <strong className="font-mono text-3xl text-white">{card.value}</strong>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <Card className="p-6" hover={false}>
          <h2 className="mb-5 text-xl font-bold text-white">Painel principal</h2>
          {Detail ? <Detail items={page.cards} /> : null}
        </Card>
        <Card className="p-6" hover={false}>
          <h2 className="mb-5 text-xl font-bold text-white">Pronto para integração</h2>
          <div className="space-y-3">
            {readinessItems.map((item) => {
              const ReadyIcon = item.icon
              return (
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3" key={item.label}>
                  <span className="flex items-center gap-3 text-sm text-on-muted">
                    <ReadyIcon className="h-4 w-4 text-primary" />
                    {item.label}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">{item.status}</span>
                </div>
              )
            })}
          </div>
        </Card>
      </section>
    </div>
  )
}
