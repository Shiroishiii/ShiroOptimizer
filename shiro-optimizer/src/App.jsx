import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { useSystemInfo } from './Hooks/useSystemInfo'

export default function App() {
  useSystemInfo()
  return <RouterProvider router={router} />
}
