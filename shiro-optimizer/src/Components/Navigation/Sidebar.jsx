import { Info } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigationItems } from '../../constants/navigation'
import { cn } from '../../utils/cn'

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-full w-[280px] flex-col border-r border-white/10 bg-surface/90 px-4 py-6 backdrop-blur-2xl lg:flex">
      <div className="mb-10 px-4">
        <h1 className="text-2xl font-extrabold tracking-tight text-primary">Shiro Optimizer</h1>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-on-muted/70">Controle e manutenção do Windows</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navigationItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-lg py-3 pl-4 text-sm font-semibold transition-all active:scale-[0.98]',
                isActive ? 'border-l-2 border-primary bg-white/5 text-primary' : 'text-on-muted hover:bg-white/5 hover:text-primary',
              )
            }
            end={path === '/'}
            key={name}
            to={path}
          >
            <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-white/5 pt-4">
        <div className="flex items-center gap-3 px-4 py-2 text-sm text-on-muted">
          <Info className="h-4 w-4" />
          <span>Ações seguras e reversíveis</span>
        </div>
      </div>
    </aside>
  )
}
