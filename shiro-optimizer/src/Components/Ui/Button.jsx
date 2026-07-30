import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-gradient-to-br from-primary-strong to-primary-deep text-white shadow-[0_0_20px_rgba(139,92,246,0.22)] hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(139,92,246,0.42)]',
  secondary: 'border border-primary-strong/40 bg-primary-strong/10 text-primary hover:bg-primary-strong/20',
  danger: 'border border-danger/30 bg-danger/10 text-danger hover:bg-danger/15',
  ghost: 'text-on-muted hover:bg-white/5 hover:text-primary',
}

export default function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  return (
    <button
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}
