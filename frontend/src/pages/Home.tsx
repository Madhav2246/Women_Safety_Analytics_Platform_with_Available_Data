import { useEffect, useState } from 'react'
import { ShieldAlert, Users, AlertTriangle, CheckCircle, Clock, HandCoins, Gavel } from 'lucide-react'
import { apiUrl } from '../lib/api'

interface SummaryData {
  total_crimes_women: number
  rape_cases: number
  kidnapping_cases: number
  dowry_deaths: number
  total_pocso_courts: number
  harassment_cases: number
  cyber_crimes: number
  conviction_rate: number | null
  conviction_rate_note: string
  chargesheeting_rate: number
  investigation_pendency_rate: number
  latest_year: number
  telangana_note?: string
}

const Home = () => {
  const [summary, setSummary] = useState<SummaryData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(apiUrl('/api/summary'))
      .then(res => res.json())
      .then(data => {
        setSummary(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching summary:', err)
        setLoading(false)
      })
  }, [])

  const statsCards = summary
    ? [
        {
          title: 'Total Crimes Against Women',
          value: summary.total_crimes_women.toLocaleString(),
          icon: ShieldAlert,
          color: 'bg-red-500',
          description: `Year ${summary.latest_year}`
        },
        {
          title: 'Rape Cases',
          value: summary.rape_cases.toLocaleString(),
          icon: AlertTriangle,
          color: 'bg-orange-500',
          description: `Year ${summary.latest_year}`
        },
        {
          title: 'Kidnapping Cases',
          value: summary.kidnapping_cases.toLocaleString(),
          icon: Users,
          color: 'bg-amber-500',
          description: 'Latest Historical'
        },
        {
          title: 'Dowry Deaths',
          value: summary.dowry_deaths.toLocaleString(),
          icon: HandCoins,
          color: 'bg-pink-500',
          description: 'Latest Historical'
        },
        {
          title: 'Chargesheeting Rate',
          value: `${summary.chargesheeting_rate.toFixed(1)}%`,
          icon: CheckCircle,
          color: 'bg-green-500',
          description: 'CAW 2023'
        },
        {
          title: 'Investigation Pendency',
          value: `${summary.investigation_pendency_rate.toFixed(1)}%`,
          icon: Clock,
          color: 'bg-blue-500',
          description: 'CAW 2023'
        },
        {
          title: 'POCSO Courts',
          value: summary.total_pocso_courts.toLocaleString(),
          icon: Gavel,
          color: 'bg-indigo-500',
          description: '2024'
        }
      ]
    : []

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Women Safety Intelligence Dashboard
        </h1>
        <p className="text-slate-600">
          Statistical Evidence & Justice Gap Analysis for CausalGuard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`${stat.color} p-3 rounded-lg`}
                >
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <p className="text-yellow-800 text-sm">
          <strong>Note:</strong> {summary?.conviction_rate_note}
        </p>
      </div>
      
      <div className="mt-12 bg-gradient-to-r from-blue-900 to-slate-800 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Why CausalGuard?</h2>
        <p className="text-blue-100 leading-relaxed">
          The statistics above demonstrate the urgent need for proactive safety solutions.
          CausalGuard leverages AI to provide real-time risk assessment, safe route
          recommendations, and emergency assistance to help prevent incidents before they occur.
        </p>
      </div>
    </div>
  )
}

export default Home
