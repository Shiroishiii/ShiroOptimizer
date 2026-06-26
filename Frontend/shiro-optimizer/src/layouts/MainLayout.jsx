import Header from '../components/navigation/Header'
import Sidebar from '../components/navigation/Sidebar'

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-40">
        <div className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-primary-strong/20 blur-[120px]" />
        <div className="absolute -left-24 top-1/2 h-[380px] w-[380px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-primary/10 blur-[150px]" />
      </div>
      <Sidebar />
      <Header />
      <main className="min-h-screen px-5 pb-10 pt-28 lg:ml-[280px] lg:px-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  )
}
