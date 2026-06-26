import {
  BrushCleaning,
  Cpu,
  Download,
  Gamepad2,
  Gauge,
  HardDriveDownload,
  History,
  Network,
  Settings,
  ShieldCheck,
  Wrench,
} from 'lucide-react'

export const modulePages = {
  cleaning: {
    title: 'Limpeza',
    subtitle: 'Remova resíduos e mantenha o Windows leve.',
    icon: BrushCleaning,
    action: 'Iniciar limpeza',
    cards: [
      { title: 'Arquivos temporários', value: '3.5 GB', status: 'warning' },
      { title: 'Cache de navegadores', value: '820 MB', status: 'info' },
      { title: 'Logs antigos', value: '412 MB', status: 'success' },
    ],
  },
  gaming: {
    title: 'Jogos',
    subtitle: 'Priorize FPS, latência baixa e recursos para o jogo ativo.',
    icon: Gamepad2,
    action: 'Ativar modo jogo',
    cards: [
      { title: 'Modo foco', value: 'Pronto', status: 'success' },
      { title: 'Overlays', value: '2 ativos', status: 'warning' },
      { title: 'Plano de energia', value: 'Alto desempenho', status: 'info' },
    ],
  },
  network: {
    title: 'Rede',
    subtitle: 'Ajustes de latência, DNS e buffers para conexões estáveis.',
    icon: Network,
    action: 'Otimizar rede',
    cards: [
      { title: 'Latência média', value: '9 ms', status: 'success' },
      { title: 'Download', value: '2.4 Gbps', status: 'info' },
      { title: 'Perda de pacotes', value: '0%', status: 'success' },
    ],
  },
  repair: {
    title: 'Reparo',
    subtitle: 'Diagnóstico guiado para integridade de arquivos e serviços.',
    icon: Wrench,
    action: 'Executar reparo',
    cards: [
      { title: 'SFC Scan', value: 'Íntegro', status: 'success' },
      { title: 'Serviços críticos', value: '1 alerta', status: 'warning' },
      { title: 'Registro', value: 'Estável', status: 'success' },
    ],
  },
  drivers: {
    title: 'Drivers',
    subtitle: 'Inventário pronto para integração com provedores de atualização.',
    icon: HardDriveDownload,
    action: 'Verificar drivers',
    cards: [
      { title: 'GPU', value: 'Atualizado', status: 'success' },
      { title: 'Chipset', value: 'Pendente', status: 'warning' },
      { title: 'Rede', value: 'Atualizado', status: 'success' },
    ],
  },
  benchmark: {
    title: 'Benchmark',
    subtitle: 'Mensure CPU, GPU, memória e SSD com histórico comparável.',
    icon: Gauge,
    action: 'Rodar benchmark',
    cards: [
      { title: 'Score geral', value: '12.525', status: 'success' },
      { title: 'Último teste', value: '24/06', status: 'info' },
      { title: 'Ganho recente', value: '+8%', status: 'success' },
    ],
  },
  monitoring: {
    title: 'Monitoramento',
    subtitle: 'Sensores em tempo real preparados para APIs do Windows.',
    icon: Cpu,
    action: 'Atualizar sensores',
    cards: [
      { title: 'CPU Package', value: '48°C', status: 'success' },
      { title: 'GPU Core', value: '52°C', status: 'success' },
      { title: 'Fan Speed', value: '1200 RPM', status: 'info' },
    ],
  },
  history: {
    title: 'Histórico',
    subtitle: 'Auditoria de ações, resultados e otimizações aplicadas.',
    icon: History,
    action: 'Exportar histórico',
    cards: [
      { title: 'Ações no mês', value: '18', status: 'info' },
      { title: 'Espaço liberado', value: '12.4 GB', status: 'success' },
      { title: 'Falhas', value: '0', status: 'success' },
    ],
  },
  settings: {
    title: 'Configurações',
    subtitle: 'Preferências, automações e integrações futuras.',
    icon: Settings,
    action: 'Salvar ajustes',
    cards: [
      { title: 'Tema', value: 'Obsidian Violet', status: 'info' },
      { title: 'Auto-Shiro', value: 'Ativo', status: 'success' },
      { title: 'Notificações', value: 'Essenciais', status: 'info' },
    ],
  },
}

export const readinessItems = [
  { label: 'Electron IPC', status: 'Preparado', icon: Download },
  { label: 'Windows APIs', status: 'Mockado', icon: ShieldCheck },
  { label: 'Telemetry store', status: 'Zustand', icon: Cpu },
]
