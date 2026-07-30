import { Bell, UserCircle } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { navigationItems } from '../../constants/navigation'
import Button from '../ui/Button'
import SearchInput from '../ui/SearchInput'
import Tooltip from '../ui/Tooltip'

export default function Header() {
  const { pathname } = useLocation()
  const current = navigationItems.find((item) => item.path === pathname) ?? navigationItems[0]

  return (
    <header className="fixed top-0 z-40 flex h-20 w-full items-center justify-between bg-background/60 px-5 backdrop-blur-md lg:left-[280px] lg:w-[calc(100%-280px)] lg:px-8">
      <div>
        <h2 className="text-2xl font-extrabold text-primary sm:text-3xl">{current.name}</h2>
        <p className="hidden text-sm text-on-muted md:block">Monitoramento, limpeza segura e ajustes guiados para Windows.</p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <SearchInput />
        <Tooltip label="Notificações">
          <Button className="h-10 w-10 rounded-full p-0" variant="ghost">
            <Bell className="h-5 w-5" />
          </Button>
        </Tooltip>
        <Tooltip label="Perfil">
          <Button className="h-10 w-10 rounded-full p-0" variant="ghost">
            <UserCircle className="h-5 w-5" />
          </Button>
        </Tooltip>
      </div>
    </header>
  )
}
