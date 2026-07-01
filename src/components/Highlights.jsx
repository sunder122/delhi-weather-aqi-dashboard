import {
  WiHumidity,
  WiBarometer,
  WiSmoke,
  WiStrongWind,
  WiDaySunny,
  WiThermometer,
  WiSunrise,
  WiSunset,
  WiRaindrop,
} from 'react-icons/wi'
import { formatTime, round } from '../utils/helpers'

function uvLabel(uv) {
  if (uv == null) return '--'
  if (uv < 3) return 'Low'
  if (uv < 6) return 'Moderate'
  if (uv < 8) return 'High'
  if (uv < 11) return 'Very High'
  return 'Extreme'
}

export default function Highlights({ current, daily, hourly }) {
  // Visibility is hourly-only in Open-Meteo; use the reading closest to now.
  const nowIso = new Date().toISOString().slice(0, 13)
  let idx = hourly.time.findIndex((t) => t.slice(0, 13) === nowIso)
  if (idx === -1) idx = 0
  const visibilityKm = hourly.visibility?.[idx] != null ? hourly.visibility[idx] / 1000 : null

  const items = [
    {
      icon: WiHumidity,
      label: 'Humidity',
      value: `${round(current.relative_humidity_2m)}%`,
    },
    {
      icon: WiBarometer,
      label: 'Pressure',
      value: `${round(current.pressure_msl)} hPa`,
    },
    {
      icon: WiSmoke,
      label: 'Visibility',
      value: visibilityKm != null ? `${round(visibilityKm, 1)} km` : '--',
    },
    {
      icon: WiStrongWind,
      label: 'Wind',
      value: `${round(current.wind_speed_10m)} km/h`,
    },
    {
      icon: WiDaySunny,
      label: 'UV Index',
      value: `${round(current.uv_index, 1)} · ${uvLabel(current.uv_index)}`,
    },
    {
      icon: WiThermometer,
      label: 'Feels Like',
      value: `${round(current.apparent_temperature)}°C`,
    },
    {
      icon: WiSunrise,
      label: 'Sunrise',
      value: formatTime(daily.sunrise?.[0]),
    },
    {
      icon: WiSunset,
      label: 'Sunset',
      value: formatTime(daily.sunset?.[0]),
    },
    {
      icon: WiRaindrop,
      label: 'Dew Point',
      value: `${round(current.dew_point_2m)}°C`,
    },
  ]

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-3">Weather Highlights</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="glass-card p-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-white/60 text-xs uppercase tracking-wide">
              <Icon className="text-lg" />
              {label}
            </div>
            <span className="text-white font-semibold text-lg">{value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
