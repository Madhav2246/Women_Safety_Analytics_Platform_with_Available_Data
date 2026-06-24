import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { apiUrl } from '../lib/api'

interface PredictionRequest {
  state: string
  district: string
  year: number
  area_type: string
  time_of_day: string
  lighting: string
  crowd_density: string
  past_incident_level: string
}

interface PredictionResponse {
  risk_score: number
  risk_level: string
  explanation: string
  main_factors: string[]
  recommendation: string
}

const RiskPredictor = () => {
  const [states, setStates] = useState<string[]>([])
  const [formData, setFormData] = useState<PredictionRequest>({
    state: '',
    district: '',
    year: 2023,
    area_type: '',
    time_of_day: '',
    lighting: '',
    crowd_density: '',
    past_incident_level: ''
  })
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    fetch(apiUrl('/api/states'))
      .then(res => res.json())
      .then(data => {
        setStates(data)
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, state: data[0] }))
        }
        setInitialLoading(false)
      })
      .catch(err => {
        console.error('Error fetching states:', err)
        setInitialLoading(false)
      })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setPrediction(null)

    fetch(apiUrl('/api/predict-risk'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(data => {
        setPrediction(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error predicting risk:', err)
        setLoading(false)
      })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-500'
      case 'Medium':
        return 'bg-yellow-500'
      case 'High':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'Low':
        return CheckCircle
      case 'Medium':
        return Info
      case 'High':
        return AlertTriangle
      default:
        return Info
    }
  }

  if (initialLoading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Risk Predictor</h1>
        <p className="text-slate-600">Predict safety risk based on location and conditions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Enter Details</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {states.map(state => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">District</label>
              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                placeholder="Enter district"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Area Type</label>
              <select
                name="area_type"
                value={formData.area_type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select area type</option>
                <option value="street">Street</option>
                <option value="bus stop">Bus Stop</option>
                <option value="railway station">Railway Station</option>
                <option value="college route">College Route</option>
                <option value="isolated road">Isolated Road</option>
                <option value="market area">Market Area</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Time of Day</label>
              <select
                name="time_of_day"
                value={formData.time_of_day}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select time</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
                <option value="night">Night</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Lighting</label>
              <select
                name="lighting"
                value={formData.lighting}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select lighting</option>
                <option value="good">Good</option>
                <option value="medium">Medium</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Crowd Density</label>
              <select
                name="crowd_density"
                value={formData.crowd_density}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select crowd density</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Past Incident Level</label>
              <select
                name="past_incident_level"
                value={formData.past_incident_level}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select incident level</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Predicting...' : 'Predict Risk'}
            </button>
          </form>
        </div>

        {prediction && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className={`${getRiskColor(prediction.risk_level)} p-4 rounded-full`}>
                  {(() => {
                    const Icon = getRiskIcon(prediction.risk_level)
                    return <Icon className="text-white" size={32} />
                  })()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Risk Score</h2>
                  <p className="text-4xl font-bold text-slate-800">{prediction.risk_score}/100</p>
                  <p
                    className={`text-lg font-semibold ${
                      prediction.risk_level === 'High'
                        ? 'text-red-600'
                        : prediction.risk_level === 'Medium'
                        ? 'text-yellow-600'
                        : 'text-green-600'
                    }`}
                  >
                    {prediction.risk_level} Risk
                  </p>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
                <div
                  className={`h-4 rounded-full transition-all duration-500 ${getRiskColor(
                    prediction.risk_level
                  )}`}
                  style={{ width: `${prediction.risk_score}%` }}
                />
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Explanation</h3>
                <p className="text-slate-600">{prediction.explanation}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Main Risk Factors</h3>
                <div className="flex flex-wrap gap-2">
                  {prediction.main_factors.map((factor, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm"
                    >
                      {factor}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Recommendation</h3>
                <p className="text-blue-700">{prediction.recommendation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RiskPredictor
