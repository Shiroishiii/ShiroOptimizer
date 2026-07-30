import StatusBadge from '../ui/StatusBadge'

export default function DriverList() {
  const drivers = [
    ['NVIDIA Graphics', '551.23', 'success'],
    ['AMD Chipset', 'Pendente', 'warning'],
    ['Intel Network', 'Atualizado', 'success'],
  ]

  return (
    <div className="overflow-hidden rounded-xl border border-white/5">
      {drivers.map(([name, version, status]) => (
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-b-0" key={name}>
          <span className="text-sm font-semibold text-white">{name}</span>
          <StatusBadge status={status}>{version}</StatusBadge>
        </div>
      ))}
    </div>
  )
}
