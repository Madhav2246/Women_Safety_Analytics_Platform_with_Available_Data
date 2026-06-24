import { Link, useLocation } from 'react-router-dom'
import { Home, TrendingUp, MapPin, Scale, AlertTriangle, Info } from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', name: 'Dashboard', icon: Home },
    { path: '/trends', name: 'Crime Trends', icon: TrendingUp },
    { path: '/states', name: 'State Analysis', icon: MapPin },
    { path: '/justice-gap', name: 'Justice Gap', icon: Scale },
    { path: '/risk-predictor', name: 'Risk Predictor', icon: AlertTriangle },
    { path: '/about', name: 'About CausalGuard', icon: Info }
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-white shadow-xl">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-blue-400">Women Safety</h1>
        <p className="text-xs text-slate-400 mt-1">Intelligence Dashboard</p>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar
