import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { WiMoonAltWaxingCrescent3, WiDaySunny } from 'react-icons/wi'
import { formatClock, formatDate } from '../utils/helpers'

export default function Header({ isDark, onToggleDark }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 30)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="flex items-center justify-between gap-4">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
        >
          Delhi Weather
        </motion.h1>
        <p className="text-sm text-white/70 mt-1">
          {formatDate(now)} &middot; {formatClock(now)}
        </p>
      </div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onToggleDark}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="glass-card p-3 text-white hover:bg-white/20 transition-colors"
      >
        {isDark ? <WiDaySunny className="text-2xl" /> : <WiMoonAltWaxingCrescent3 className="text-2xl" />}
      </motion.button>
    </header>
  )
}
