export default function Tooltip({ label, children }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-lg border border-white/10 bg-surface-card/95 px-3 py-2 text-xs font-medium text-on-surface opacity-0 shadow-violet backdrop-blur-xl transition group-hover:opacity-100">
        {label}
      </span>
    </span>
  )
}
