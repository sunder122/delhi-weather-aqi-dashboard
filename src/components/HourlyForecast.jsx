import { motion } from 'framer-motion'
import { WiRaindrop, WiStrongWind } from 'react-icons/wi'
import { getWeatherIcon } from '../utils/weatherIcons'
import { formatHour, round } from '../utils/helpers'

export default function HourlyForecast({ hourly }) {
  const nowIso = new Date().toISOString().slice(0, 13)
  let startIdx = hourly.time.findIndex((t) => t.slice(0, 13) === nowIso)
  if (startIdx === -1) startIdx = 0

  const slice = {
    time: hourly.time.slice(startIdx, startIdx + 24),
    temperature_2m: hourly.temperature_2m.slice(startIdx, startIdx + 24),
    weather_code: hourly.weather_code.slice(startIdx, startIdx + 24),
    precipitation_probability: hourly.precipitation_probability.slice(startIdx, startIdx + 24),
    wind_speed_10m: hourly.wind_speed_10m.slice(startIdx, startIdx + 24),
  }

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-3">Next 24 Hours</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
        {slice.time.map((t, i) => {
          const Icon = getWeatherIcon(slice.weather_code[i], true)
          return (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.4) }}
              className="glass-card shrink-0 w-24 flex flex-col items-center gap-1.5 p-3 hover:-translate-y-1"
            >
              <span className="text-white/70 text-xs font-medium">{i === 0 ? 'Now' : formatHour(t)}</span>
              <Icon className="text-3xl text-white" />
              <span className="text-white font-semibold text-sm">{round(slice.temperature_2m[i])}&deg;</span>
              <div className="flex items-center gap-0.5 text-sky-300 text-[11px]">
                <WiRaindrop className="text-sm" />
                {round(slice.precipitation_probability[i])}%
              </div>
              <div className="flex items-center gap-0.5 text-white/50 text-[11px]">
                <WiStrongWind className="text-sm" />
                {round(slice.wind_speed_10m[i])} km/h
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
