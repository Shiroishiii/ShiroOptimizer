import { BrushCleaning, Rocket, ShieldCheck } from 'lucide-react'

export const suggestions = [
  {
    title: 'Liberação de espaço',
    description: 'Você pode liberar 3.5 GB em arquivos temporários.',
    icon: BrushCleaning,
    tone: 'info',
  },
  {
    title: 'Otimização de inicialização',
    description: '5 programas impactam sua inicialização.',
    icon: Rocket,
    tone: 'warning',
  },
  {
    title: 'Segurança do sistema',
    description: 'Nenhuma ameaça detectada nos últimos 7 dias.',
    icon: ShieldCheck,
    tone: 'success',
  },
]

export const optimizationActions = [
  {
    title: 'Limpeza de temporários',
    description: 'Remove caches do sistema, logs de erro obsoletos e arquivos de instalação temporários.',
    impact: 'Médio',
    status: 'Segurança: Total',
    tone: 'success',
    icon: BrushCleaning,
  },
  {
    title: 'Otimização de processos',
    description: 'Encerra processos em segundo plano desnecessários e prioriza recursos para aplicações ativas.',
    impact: 'Alto',
    status: 'Risco: Baixo',
    tone: 'warning',
    icon: Rocket,
  },
  {
    title: 'Inteligência preditiva',
    description: 'Analisa seu padrão de uso para antecipar alocação de memória e prevenir gargalos.',
    impact: 'Auto-Shiro',
    status: '75% treinado',
    tone: 'info',
    icon: ShieldCheck,
  },
]
