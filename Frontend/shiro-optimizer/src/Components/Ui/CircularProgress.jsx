import { motion } from 'framer-motion'

export default function CircularProgress({ value = 0, label = '/ 100' }) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference

  return (
    <div className="relative h-48 w-48">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle className="text-surface-highest" cx="50" cy="50" fill="transparent" r={radius} stroke="currentColor" strokeWidth="8" />
        <motion.circle
          className="text-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.9)]"
          cx="50"
          cy="50"
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeLinecap="round"
          strokeWidth="8"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-extrabold text-white">{value}</span>
        <span className="text-sm font-medium text-on-muted">{label}</span>
      </div>
    </div>
  )
}
