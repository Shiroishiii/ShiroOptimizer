import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import BenchmarkPage from '../pages/Benchmark'
import CleaningPage from '../pages/Cleaning'
import DashboardPage from '../pages/Dashboard'
import DriversPage from '../pages/Drivers'
import GamingPage from '../pages/Gaming'
import HistoryPage from '../pages/History'
import MonitoringPage from '../pages/Monitoring'
import NetworkPage from '../pages/Network'
import OptimizationPage from '../pages/Optimization'
import RepairPage from '../pages/Repair'
import SettingsPage from '../pages/Settings'

const withLayout = (page) => <MainLayout>{page}</MainLayout>

export const router = createBrowserRouter([
  { path: '/', element: withLayout(<DashboardPage />) },
  { path: '/optimization', element: withLayout(<OptimizationPage />) },
  { path: '/cleaning', element: withLayout(<CleaningPage />) },
  { path: '/gaming', element: withLayout(<GamingPage />) },
  { path: '/network', element: withLayout(<NetworkPage />) },
  { path: '/repair', element: withLayout(<RepairPage />) },
  { path: '/drivers', element: withLayout(<DriversPage />) },
  { path: '/benchmark', element: withLayout(<BenchmarkPage />) },
  { path: '/monitoring', element: withLayout(<MonitoringPage />) },
  { path: '/history', element: withLayout(<HistoryPage />) },
  { path: '/settings', element: withLayout(<SettingsPage />) },
])
