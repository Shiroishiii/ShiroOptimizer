import {
  Activity,
  Bolt,
  BrushCleaning,
  ChartNoAxesCombined,
  Gamepad2,
  Gauge,
  HardDrive,
  History,
  LayoutDashboard,
  MonitorCog,
  Network,
  Settings,
  Wrench,
} from 'lucide-react'

export const navigationItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Otimização', path: '/optimization', icon: Bolt },
  { name: 'Limpeza', path: '/cleaning', icon: BrushCleaning },
  { name: 'Jogos', path: '/gaming', icon: Gamepad2 },
  { name: 'Rede', path: '/network', icon: Network },
  { name: 'Reparo', path: '/repair', icon: Wrench },
  { name: 'Drivers', path: '/drivers', icon: HardDrive },
  { name: 'Benchmark', path: '/benchmark', icon: Gauge },
  { name: 'Monitoramento', path: '/monitoring', icon: Activity },
  { name: 'Histórico', path: '/history', icon: History },
  { name: 'Central de ações', path: '/settings', icon: Settings },
]

export const quickActions = [
  { label: 'Modo performance', icon: MonitorCog },
  { label: 'Teste rápido', icon: ChartNoAxesCombined },
]
