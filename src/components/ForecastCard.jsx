import { motion } from 'framer-motion'
import { WiRaindrop } from 'react-icons/wi'
import { getWeatherIcon } from '../utils/weatherIcons'
import { formatDayName, round } from '../utils/helpers'

export default function ForecastCard({ daily }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-3">7-Day Forecast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.time.slice(0, 7).map((t, i) => {
          const Icon = getWeatherIcon(daily.weather_code[i], true)
          return (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="glass-card flex flex-col items-center gap-1.5 p-4 hover:-translate-y-1"
            >
              <span className="text-white font-medium text-sm">{formatDayName(t, i)}</span>
              <Icon className="text-4xl text-white my-1" />
              <div className="flex items-center gap-0.5 text-sky-300 text-[11px]">
                <WiRaindrop className="text-sm" />
                {round(daily.precipitation_probability_max[i])}%
              </div>
              <div className="flex items-center gap-2 text-sm mt-1">
                <span className="text-white font-semibold">{round(daily.temperature_2m_max[i])}&deg;</span>
                <span className="text-white/50">{round(daily.temperature_2m_min[i])}&deg;</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
