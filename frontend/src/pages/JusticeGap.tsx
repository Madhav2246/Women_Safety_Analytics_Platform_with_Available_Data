import { useEffect, useState } from 'react'
import { apiUrl } from '../lib/api'

interface JusticeGapData {
  latest_year: number
  registered_cases: number
  chargesheeted_cases: number
  trial_completed: number
  convicted: number
  acquitted: number
  pending_trial: number
  conviction_rate: number | null
  conviction_rate_note?: string
  chargesheeting_rate: number
  investigation_pendency_rate: number
  state_wise: any[]
}

const JusticeGap = () => {
  const [data, setData] = useState<JusticeGapData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(apiUrl('/api/justice-gap'))
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching justice gap data:', err)
        setLoading(false)
      })
  }, [])

  if (loading || !data) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Justice Gap Analysis</h1>
        <p className="text-slate-600">Analysis of case disposal and conviction rates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-slate-500">Registered Cases</p>
          <p className="text-3xl font-bold text-slate-800">
            {data.registered_cases.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-slate-500">Chargesheeted</p>
          <p className="text-3xl font-bold text-blue-600">
            {data.chargesheeted_cases.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-slate-500">Chargesheeting Rate</p>
          <p className="text-3xl font-bold text-green-600">
            {data.chargesheeting_rate.toFixed(1)}%
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-slate-500">Investigation Pendency</p>
          <p className="text-3xl font-bold text-orange-600">
            {data.investigation_pendency_rate.toFixed(1)}%
          </p>
        </div>
      </div>

      {data.conviction_rate_note && (
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 font-medium">Note:</p>
          <p className="text-yellow-700 text-sm mt-1">{data.conviction_rate_note}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Case Disposal</h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
              <p className="text-blue-800 font-medium">Chargesheeting Rate</p>
              <p className="text-blue-700 text-sm mt-1">
                {data.chargesheeting_rate.toFixed(1)}% of registered cases result in chargesheets,
                indicating police investigation efficiency.
              </p>
            </div>
            <div className="p-4 bg-orange-50 border-l-4 border-orange-400 rounded">
              <p className="text-orange-800 font-medium">Investigation Pendency</p>
              <p className="text-orange-700 text-sm mt-1">
                {data.investigation_pendency_rate.toFixed(1)}% of cases are pending investigation,
                highlighting delays in the justice system.
              </p>
            </div>
            <div className="p-4 bg-purple-50 border-l-4 border-purple-400 rounded">
              <p className="text-purple-800 font-medium">Need for Proactive Safety</p>
              <p className="text-purple-700 text-sm mt-1">
                These statistics highlight why preventive measures like CausalGuard are crucial
                for women's safety.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Case Flow</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[150px] text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-2xl font-bold text-slate-800">
                {data.registered_cases.toLocaleString()}
              </p>
              <p className="text-sm text-slate-600">Registered</p>
            </div>
            <div className="text-slate-400 text-2xl">-&gt;</div>
            <div className="flex-1 min-w-[150px] text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-800">
                {data.chargesheeted_cases.toLocaleString()}
              </p>
              <p className="text-sm text-blue-600">Chargesheeted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JusticeGap
