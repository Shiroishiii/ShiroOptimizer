import { motion } from 'framer-motion'

export default function ProgressBar({ value = 0, className = '' }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-surface-highest ${className}`}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary-strong to-primary"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      />
    </div>
  )
}
