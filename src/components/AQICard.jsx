import { motion } from 'framer-motion'
import { calculateIndianAQI, getAqiCategory, round } from '../utils/helpers'

const POLLUTANTS = [
  { key: 'pm2_5', label: 'PM2.5', unit: 'µg/m³' },
  { key: 'pm10', label: 'PM10', unit: 'µg/m³' },
  { key: 'nitrogen_dioxide', label: 'NO₂', unit: 'µg/m³' },
  { key: 'sulphur_dioxide', label: 'SO₂', unit: 'µg/m³' },
  { key: 'carbon_monoxide', label: 'CO', unit: 'µg/m³' },
  { key: 'ozone', label: 'O₃', unit: 'µg/m³' },
]

// Semi-circular gauge: 0-500 AQI mapped across a 180° arc.
function AqiGauge({ aqi, color }) {
  const clamped = Math.min(Math.max(aqi ?? 0, 0), 500)
  const pct = clamped / 500
  const radius = 80
  const circumference = Math.PI * radius
  const dash = pct * circumference

  return (
    <div className="relative w-52 h-28 mx-auto">
      <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <motion.path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - dash }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
        <span className="text-4xl font-bold text-white">{aqi ?? '--'}</span>
        <span className="text-xs text-white/60 uppercase tracking-wide">AQI</span>
      </div>
    </div>
  )
}

export default function AQICard({ airQuality }) {
  const { aqi } = calculateIndianAQI(airQuality)
  const category = getAqiCategory(aqi)

  return (
    <section className="glass-card p-6 sm:p-8">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-white">Air Quality Index</h2>
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: `${category.color}CC` }}
        >
          {category.label}
        </span>
      </div>

      <AqiGauge aqi={aqi} color={category.color} />

      <p className="text-center text-white/75 text-sm max-w-md mx-auto mt-2">{category.advice}</p>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-6">
        {POLLUTANTS.map((p) => (
          <div key={p.key} className="rounded-2xl bg-white/5 border border-white/10 p-3 text-center">
            <p className="text-white/60 text-[11px] uppercase tracking-wide">{p.label}</p>
            <p className="text-white font-semibold mt-1">
              {round(airQuality?.[p.key], p.key === 'carbon_monoxide' ? 0 : 1)}
            </p>
            <p className="text-white/40 text-[10px]">{p.unit}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
