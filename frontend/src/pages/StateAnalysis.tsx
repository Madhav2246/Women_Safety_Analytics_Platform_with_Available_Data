import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { apiUrl } from '../lib/api'

interface StateData {
    state: string
    latest_year: number
    total_crimes_women: number
    rape_cases: number
    rape_cases_2023?: number
    rape_cases_historical?: number
    kidnapping_cases: number
    dowry_deaths: number
    assault_modesty: number
    cruelty_by_husband: number
    insult_modesty: number
    harassment_cases: number
    cyber_crimes: number
    conviction_rate: number | null
    conviction_rate_note?: string
    chargesheeting_rate?: number
    investigation_pendency_rate?: number
    pendency_rate: number
    crime_rate_per_lakh: number
    risk_label: string
    pocso_courts?: number
    pocso_disposal_rate?: number | null
    yearly_data?: Array<{ year: number, total_crimes: number }>
    notes?: string[]
}

const StateAnalysis = () => {
  const [states, setStates] = useState<string[]>([])
  const [selectedState, setSelectedState] = useState<string>('')
  const [stateData, setStateData] = useState<StateData | null>(null)
  const [allStatesData, setAllStatesData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-100 text-green-800'
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'High':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  useEffect(() => {
    Promise.all([
      fetch(apiUrl('/api/states')),
      fetch(apiUrl('/api/states-comparison'))
    ])
      .then(([statesRes, comparisonRes]) =>
        Promise.all([statesRes.json(), comparisonRes.json()])
      )
      .then(([statesList, comparisonList]) => {
        setStates(statesList)
        setAllStatesData(comparisonList)
        if (statesList.length > 0) {
          setSelectedState(statesList[0])
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching data:', err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    if (selectedState) {
      fetch(apiUrl(`/api/state/${selectedState}`))
        .then(res => res.json())
        .then(data => setStateData(data))
        .catch(err => console.error('Error fetching state data:', err))
    }
  }, [selectedState])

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
        <h1 className="text-3xl font-bold text-slate-800 mb-2">State-wise Analysis</h1>
        <p className="text-slate-600">Compare crime statistics across different states</p>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-slate-700 mb-2">Select State</label>
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full md:w-96 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      {stateData && (
        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">{stateData.state}</h2>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-600">Risk Level:</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(
                    stateData.risk_label
                  )}`}
                >
                  {stateData.risk_label}
                </span>
              </div>
            </div>

            {/* Notes section */}
            {stateData.notes && stateData.notes.length > 0 && (
              <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg">
                {stateData.notes.map((note, idx) => (
                  <p key={idx} className="text-yellow-800 text-sm">{note}</p>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm text-slate-500">Total Crimes (Latest)</p>
                <p className="text-2xl font-bold text-slate-800">
                  {stateData.total_crimes_women.toLocaleString()}
                </p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm text-red-600">Rape Cases (2023)</p>
                <p className="text-2xl font-bold text-red-800">
                  {stateData.rape_cases_2023 !== undefined ? stateData.rape_cases_2023.toLocaleString() : 'N/A'}
                </p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-orange-600">Kidnapping Cases</p>
                <p className="text-2xl font-bold text-orange-800">
                  {stateData.kidnapping_cases.toLocaleString()}
                </p>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <p className="text-sm text-pink-600">Dowry Deaths</p>
                <p className="text-2xl font-bold text-pink-800">
                  {stateData.dowry_deaths.toLocaleString()}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-purple-600">Assault on Modesty</p>
                <p className="text-2xl font-bold text-purple-800">
                  {stateData.assault_modesty.toLocaleString()}
                </p>
              </div>
              <div className="bg-teal-50 rounded-lg p-4">
                <p className="text-sm text-teal-600">Cruelty by Husband</p>
                <p className="text-2xl font-bold text-teal-800">
                  {stateData.cruelty_by_husband.toLocaleString()}
                </p>
              </div>
              <div className="bg-cyan-50 rounded-lg p-4">
                <p className="text-sm text-cyan-600">Insult to Modesty</p>
                <p className="text-2xl font-bold text-cyan-800">
                  {stateData.insult_modesty.toLocaleString()}
                </p>
              </div>
              {stateData.pocso_courts !== undefined && (
                <div className="bg-indigo-50 rounded-lg p-4">
                  <p className="text-sm text-indigo-600">POCSO Courts</p>
                  <p className="text-2xl font-bold text-indigo-800">
                    {stateData.pocso_courts}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-600">Chargesheeting Rate</p>
                <p className="text-2xl font-bold text-green-800">
                  {stateData.chargesheeting_rate !== undefined ? `${stateData.chargesheeting_rate.toFixed(1)}%` : 'N/A'}
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-600">Investigation Pendency</p>
                <p className="text-2xl font-bold text-blue-800">
                  {stateData.investigation_pendency_rate !== undefined ? `${stateData.investigation_pendency_rate.toFixed(1)}%` : 'N/A'}
                </p>
              </div>
              {stateData.pocso_disposal_rate !== undefined && (
                <div className="bg-violet-50 rounded-lg p-4">
                  <p className="text-sm text-violet-600">POCSO Disposal Rate</p>
                  <p className="text-2xl font-bold text-violet-800">
                    {stateData.pocso_disposal_rate !== null ? `${stateData.pocso_disposal_rate.toFixed(1)}%` : 'N/A'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-6">State Comparison - Rape Cases (2023)</h2>
        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={allStatesData.filter(s => s.rape_cases > 0)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="state" stroke="#64748b" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={100} />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value: number) => [value.toLocaleString(), '']}
            />
            <Legend />
            <Bar dataKey="rape_cases" fill="#ea580c" name="Rape Cases (2023)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default StateAnalysis
