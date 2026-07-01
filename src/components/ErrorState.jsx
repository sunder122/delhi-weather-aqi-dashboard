import { motion } from 'framer-motion'
import { WiStormShowers } from 'react-icons/wi'

export default function ErrorState({ onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card flex flex-col items-center text-center gap-4 p-10 sm:p-14"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-white/90"
      >
        <WiStormShowers className="text-8xl" />
      </motion.div>
      <h2 className="text-xl font-semibold text-white">Couldn't load Delhi's weather</h2>
      <p className="text-white/70 max-w-sm">
        Something went wrong while reaching the weather service. Check your connection and try again.
      </p>
      <button
        onClick={onRetry}
        className="mt-2 px-6 py-2.5 rounded-full bg-white text-navy-900 font-semibold hover:bg-white/90 active:scale-95 transition"
      >
        Retry
      </button>
    </motion.div>
  )
}
