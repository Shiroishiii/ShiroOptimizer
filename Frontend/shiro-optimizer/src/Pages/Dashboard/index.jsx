import DashboardHeader from '../../components/dashboard/DashboardHeader'
import ResourceChart from '../../components/dashboard/ResourceChart'
import ResourceGrid from '../../components/dashboard/ResourceGrid'
import SuggestionsPanel from '../../components/dashboard/SuggestionsPanel'
import SystemHealthCard from '../../components/dashboard/SystemHealthCard'
import { useSystemStore } from '../../store/systemStore'

export default function DashboardPage() {
  const health = useSystemStore((state) => state.health)
  const resources = useSystemStore((state) => state.resources)

  return (
    <>
      <DashboardHeader message={health.message} />
      <section className="grid grid-cols-12 gap-4">
        <SystemHealthCard health={health} />
        <ResourceGrid resources={resources} />
        <ResourceChart />
        <SuggestionsPanel />
      </section>
    </>
  )
}
