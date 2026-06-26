import { cn } from '../../utils/cn'

const statusStyles = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/20 bg-warning/10 text-warning',
  error: 'border-danger/20 bg-danger/10 text-danger',
  danger: 'border-danger/20 bg-danger/10 text-danger',
  info: 'border-primary-strong/25 bg-primary-strong/10 text-primary',
}

export default function StatusBadge({ children, status = 'info', pulse = false }) {
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider', statusStyles[status])}>
      {pulse && <span className="h-2 w-2 animate-pulse rounded-full bg-current" />}
      {children}
    </span>
  )
}
