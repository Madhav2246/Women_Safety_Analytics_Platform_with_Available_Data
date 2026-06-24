import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { apiUrl } from '../lib/api'

interface TrendData {
  year: number
  total_crimes_women: number
  source?: string
}

const CrimeTrends = () => {
  const [trends, setTrends] = useState<TrendData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(apiUrl('/api/trends'))
      .then(res => res.json())
      .then(data => {
        setTrends(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching trends:', err)
        setLoading(false)
      })
  }, [])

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
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Crime Trend Analysis</h1>
        <p className="text-slate-600">Year-wise trends in crimes against women (2001-2014, 2022-2023)</p>
        <p className="text-sm text-slate-500 mt-2">Note: 2001-2014 data is from historical Crime Against Women (CAW) records; 2022-2023 data includes latest NCRB statistics.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Total Crimes Against Women Trend</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
                formatter={(value: number, name: string) => [value.toLocaleString(), name === 'total_crimes_women' ? 'Total Crimes' : name]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="total_crimes_women"
                stroke="#dc2626"
                strokeWidth={3}
                name="Total Crimes Against Women"
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default CrimeTrends
