import { Search } from 'lucide-react'

export default function SearchInput({ placeholder = 'Pesquisar ferramentas...' }) {
  return (
    <label className="relative hidden sm:block">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-muted" />
      <input
        className="h-10 w-64 rounded-full border border-white/5 bg-surface-high pl-10 pr-4 text-sm text-on-surface outline-none transition focus:border-primary-strong focus:ring-1 focus:ring-primary-strong"
        placeholder={placeholder}
        type="search"
      />
    </label>
  )
}
