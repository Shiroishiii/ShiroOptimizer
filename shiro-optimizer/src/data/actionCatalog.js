export const profiles = [
  { id: 'competitive', name: 'Competitivo', description: 'Prioriza latência e desempenho durante jogos.' },
  { id: 'streaming', name: 'Streaming', description: 'Equilibra GPU, rede e aplicações em segundo plano.' },
  { id: 'notebook', name: 'Notebook', description: 'Equilibra autonomia, temperatura e responsividade.' },
  { id: 'economy', name: 'Economia', description: 'Reduz consumo para uso diário.' },
  { id: 'high-fps', name: 'Alto FPS', description: 'Recomendações focadas em jogos e taxa de quadros.' },
]

export const actionCategories = [
  { name: 'Sistema e limpeza', actions: [
    ['Arquivos temporários', 'ready'], ['Cache do Windows', 'ready'], ['Cache DirectX', 'ready'], ['Cache de miniaturas', 'planned'], ['Logs do Windows', 'planned'], ['Arquivos de atualização', 'advanced'], ['Lixeira', 'planned'], ['SoftwareDistribution', 'advanced'], ['DNS Cache', 'ready'], ['ARP e NetBIOS Cache', 'advanced'],
  ] },
  { name: 'Desempenho e memória', actions: [
    ['Ultimate Performance', 'ready'], ['Plano de energia', 'ready'], ['Economia PCI-E e USB', 'advanced'], ['Core Parking', 'advanced'], ['Timer Resolution', 'advanced'], ['Prioridade e afinidade de processos', 'advanced'], ['CPU Idle States', 'advanced'], ['Pagefile e memória virtual', 'advanced'], ['Standby List / Working Set', 'advanced'],
  ] },
  { name: 'Gaming e GPU', actions: [
    ['Game Mode', 'ready'], ['Hardware Accelerated GPU Scheduling', 'advanced'], ['Variable Refresh Rate', 'advanced'], ['Xbox DVR, Game Bar e captura', 'advanced'], ['Fullscreen Optimizations', 'advanced'], ['NVIDIA Reflex', 'guide'], ['Shader Cache e Vulkan Cache', 'ready'], ['Painel NVIDIA / AMD Software', 'guide'], ['Perfis NVIDIA / AMD', 'guide'],
  ] },
  { name: 'Interface e periféricos', actions: [
    ['Transparência, animações e efeitos', 'advanced'], ['Tema e escalonamento', 'guide'], ['Mouse: Raw Input e aceleração', 'guide'], ['Teclado: repeat e acessibilidade', 'guide'], ['Monitor: Hz, HDR, VRR, G-Sync e FreeSync', 'guide'],
  ] },
  { name: 'Rede, disco e reparo', actions: [
    ['TCP, UDP, MTU, AutoTuning, RSS e ECN', 'advanced'], ['DNS, adaptador, Winsock e TCP/IP', 'ready'], ['Liberar e renovar IP', 'ready'], ['TRIM SSD e desfragmentar HDD', 'advanced'], ['SMART e saúde do disco', 'planned'], ['CHKDSK, SFC e DISM', 'planned'],
  ] },
  { name: 'Serviços, privacidade e bloatware', actions: [
    ['Xbox, Fax, Spooler, DiagTrack, SysMain e Search', 'advanced'], ['Telemetria, Advertising ID e sugestões', 'advanced'], ['Localização e histórico de atividades', 'advanced'], ['Apps Xbox, Cortana, OneDrive, Teams e Widgets', 'advanced'], ['Apps pré-instalados e jogos promocionais', 'advanced'],
  ] },
  { name: 'Inicialização, segurança e drivers', actions: [
    ['Gerenciar Startup e tarefas agendadas', 'planned'], ['Secure Boot, TPM e Virtualization', 'planned'], ['Memory Integrity, Firewall, Defender e Updates', 'planned'], ['Detectar drivers antigos', 'planned'], ['Backup, restauração e exportação de drivers', 'advanced'],
  ] },
  { name: 'Monitoramento e automação', actions: [
    ['CPU, GPU, RAM, disco, rede e temperaturas', 'ready'], ['Clock, uso por núcleo e FPS overlay', 'planned'], ['Benchmark CPU, RAM, disco, rede e FPS', 'planned'], ['Comparar antes/depois', 'planned'], ['Agendamento e otimização na inicialização', 'advanced'],
  ] },
]

export const actionStatus = {
  ready: { label: 'Disponível', tone: 'success' },
  guide: { label: 'Orientação', tone: 'info' },
  planned: { label: 'Em desenvolvimento', tone: 'warning' },
  advanced: { label: 'Avançado', tone: 'warning' },
}
