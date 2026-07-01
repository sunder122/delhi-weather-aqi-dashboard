import { motion } from 'framer-motion'
import { getWeatherIcon } from '../utils/weatherIcons'
import { describeWeatherCode, round } from '../utils/helpers'
import { DELHI_COORDS } from '../constants/config'

export default function WeatherCard({ current }) {
  const Icon = getWeatherIcon(current.weather_code, current.is_day === 1)

  return (
    <section className="glass-card relative overflow-hidden p-8 sm:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl"
      />
      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-white/70 text-sm font-medium tracking-wide uppercase">
            {DELHI_COORDS.name}, {DELHI_COORDS.country}
          </p>
          <div className="flex items-end gap-2 mt-2">
            <motion.span
              key={current.temperature_2m}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl sm:text-7xl font-bold text-white leading-none"
            >
              {round(current.temperature_2m)}&deg;
            </motion.span>
            <span className="text-xl text-white/70 mb-2">C</span>
          </div>
          <p className="text-white text-lg font-medium mt-1">{describeWeatherCode(current.weather_code)}</p>
          <p className="text-white/70 text-sm mt-1">
            Feels like {round(current.apparent_temperature)}&deg;C
          </p>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white self-center sm:self-auto"
        >
          <Icon className="text-[7rem] sm:text-[9rem] drop-shadow-lg" />
        </motion.div>
      </div>
    </section>
  )
}
