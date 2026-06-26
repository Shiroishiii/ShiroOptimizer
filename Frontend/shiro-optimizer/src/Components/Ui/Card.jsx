import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Card({ children, className = '', hover = true }) {
  return (
    <motion.div
      className={cn(
        'rounded-2xl border border-white/10 bg-surface-card/80 shadow-black/20 backdrop-blur-xl transition-colors',
        hover && 'hover:border-primary-strong hover:shadow-violet',
        className,
      )}
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
    >
      {children}
    </motion.div>
  )
}
