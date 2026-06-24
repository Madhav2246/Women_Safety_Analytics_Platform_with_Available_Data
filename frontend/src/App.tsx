import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'

const Home = lazy(() => import('./pages/Home'))
const CrimeTrends = lazy(() => import('./pages/CrimeTrends'))
const StateAnalysis = lazy(() => import('./pages/StateAnalysis'))
const JusticeGap = lazy(() => import('./pages/JusticeGap'))
const RiskPredictor = lazy(() => import('./pages/RiskPredictor'))
const About = lazy(() => import('./pages/About'))

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center text-lg text-gray-600">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trends" element={<CrimeTrends />} />
              <Route path="/states" element={<StateAnalysis />} />
              <Route path="/justice-gap" element={<JusticeGap />} />
              <Route path="/risk-predictor" element={<RiskPredictor />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </Suspense>
        </div>
      </div>
    </Router>
  )
}

export default App
