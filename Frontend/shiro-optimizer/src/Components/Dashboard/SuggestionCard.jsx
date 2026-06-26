import StatusBadge from '../ui/StatusBadge'

export default function SuggestionCard({ suggestion }) {
  const Icon = suggestion.icon

  return (
    <div className="flex items-start gap-4 rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:border-primary-strong/30">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-strong/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h4 className="text-sm font-bold text-white">{suggestion.title}</h4>
          <StatusBadge status={suggestion.tone}>{suggestion.tone}</StatusBadge>
        </div>
        <p className="text-xs leading-5 text-on-muted">{suggestion.description}</p>
      </div>
    </div>
  )
}
