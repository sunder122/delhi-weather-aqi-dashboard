import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WiCloudDown } from 'react-icons/wi'
import Header from './components/Header'
import WeatherCard from './components/WeatherCard'
import AQICard from './components/AQICard'
import HourlyForecast from './components/HourlyForecast'
import ForecastCard from './components/ForecastCard'
import Highlights from './components/Highlights'
import Charts from './components/Charts'
import Loader from './components/Loader'
import ErrorState from './components/ErrorState'
import Footer from './components/Footer'
import { useWeather } from './hooks/useWeather'
import { formatTime } from './utils/helpers'

function getInitialDarkMode() {
  const stored = localStorage.getItem('delhi-weather-theme')
  if (stored) return stored === 'dark'
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true
}

function WeatherAlerts({ alerts }) {
  return (
    <section className="glass-card p-5 flex items-center gap-3">
      <WiCloudDown className="text-3xl text-white/70 shrink-0" />
      {alerts && alerts.length ? (
        <div>
          <p className="text-white font-medium">{alerts[0].event}</p>
          <p className="text-white/60 text-sm">{alerts[0].description}</p>
        </div>
      ) : (
        <p className="text-white/70 text-sm">No weather alerts for Delhi.</p>
      )}
    </section>
  )
}

export default function App() {
  const [isDark, setIsDark] = useState(getInitialDarkMode)
  const { data, status, error, refresh } = useWeather()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('delhi-weather-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const bgClass = isDark ? 'bg-sky-night' : 'bg-sky-day'

  return (
    <div className={`min-h-screen w-full ${bgClass} transition-colors duration-700`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <Header isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />

        <AnimatePresence mode="wait">
          {status === 'loading' && (
            <motion.div key="loader" exit={{ opacity: 0 }}>
              <Loader />
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ErrorState onRetry={refresh} />
            </motion.div>
          )}

          {data && (status === 'success' || status === 'refreshing') && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <WeatherCard current={data.current} />
              <AQICard airQuality={data.airQualityCurrent} />
              <HourlyForecast hourly={data.hourly} />
              <ForecastCard daily={data.daily} />
              <Highlights current={data.current} daily={data.daily} hourly={data.hourly} />
              <Charts hourly={data.hourly} airQualityHourly={data.airQualityHourly} />
              <WeatherAlerts alerts={data.alerts} />
              <Footer lastUpdated={formatTime(data.fetchedAt)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
