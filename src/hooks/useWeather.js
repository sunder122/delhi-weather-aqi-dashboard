import { useCallback, useEffect, useRef, useState } from 'react'
import { getDelhiWeather } from '../services/weatherAPI'
import { REFRESH_INTERVAL_MS } from '../constants/config'

export function useWeather() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'success' | 'error'
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const load = useCallback(async () => {
    try {
      setStatus((prev) => (prev === 'success' ? 'refreshing' : 'loading'))
      const result = await getDelhiWeather()
      setData(result)
      setStatus('success')
      setError(null)
    } catch (err) {
      setError(err)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    load()
    intervalRef.current = setInterval(load, REFRESH_INTERVAL_MS)
    return () => clearInterval(intervalRef.current)
  }, [load])

  return { data, status, error, refresh: load }
}
