import { Shield, Zap, MapPin, AlertCircle } from 'lucide-react'

const About = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">About CausalGuard</h1>
        <p className="text-slate-600">Smart AI Safety Companion for Women</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          CausalGuard is an AI-powered safety companion designed to empower women with
          proactive safety measures. Our system leverages real-time data analysis, machine
          learning, and intelligent recommendations to help prevent incidents before they occur.
        </p>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
          <p className="text-slate-700 leading-relaxed">
            <strong>This dashboard provides statistical evidence and justice gap analysis</strong> to
            support the need for CausalGuard. It helps convert public crime and justice data into
            explainable risk intelligence. The main CausalGuard system then uses this intelligence
            for proactive safety prediction, safe route recommendation, and emergency assistance.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Shield className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-1">Risk Prediction</h3>
              <p className="text-slate-600">
                AI-powered risk assessment based on location, time, and environmental factors.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <MapPin className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-1">Safe Route Planning</h3>
              <p className="text-slate-600">
                Intelligent route recommendations that prioritize safety over shortest path.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Zap className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-1">Real-time Alerts</h3>
              <p className="text-slate-600">
                Instant notifications about potential risks and emergency situations.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-1">Emergency Assistance</h3>
              <p className="text-slate-600">
                Quick access to emergency contacts and authorities with one-tap SOS.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Responsible AI Statement</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          CausalGuard is designed as a <strong>decision support tool</strong> and safety companion,
          not as a replacement for law enforcement or legal systems. Our risk predictions are
          estimates based on available data and should be used as one of many factors in personal
          safety decisions.
        </p>
        <p className="text-slate-600 leading-relaxed">
          We are committed to ethical AI practices, data privacy, and transparency in all our
          systems.
        </p>
      </div>
    </div>
  )
}

export default About
