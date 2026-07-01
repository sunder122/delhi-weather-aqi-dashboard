import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { aqiFromParticulates, formatHour } from '../utils/helpers'

const GRID_COLOR = 'rgba(255,255,255,0.08)'
const AXIS_COLOR = 'rgba(255,255,255,0.5)'

function ChartTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl bg-navy-900/95 border border-white/10 px-3 py-2 text-xs text-white shadow-glass">
      <p className="text-white/60 mb-0.5">{formatHour(label)}</p>
      <p className="font-semibold">
        {payload[0].value}
        {unit}
      </p>
    </div>
  )
}

function TrendChart({ title, data, dataKey, color, unit }) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-white/80 text-sm font-medium mb-3">{title}</h3>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid stroke={GRID_COLOR} vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={formatHour}
            stroke={AXIS_COLOR}
            tick={{ fontSize: 11 }}
            interval={3}
            axisLine={false}
            tickLine={false}
          />
          <YAxis stroke={AXIS_COLOR} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
          <Tooltip content={<ChartTooltip unit={unit} />} />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
            isAnimationActive
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function Charts({ hourly, airQualityHourly }) {
  const nowIso = new Date().toISOString().slice(0, 13)
  let startIdx = hourly.time.findIndex((t) => t.slice(0, 13) === nowIso)
  if (startIdx === -1) startIdx = 0
  const span = 24

  const weatherSlice = hourly.time.slice(startIdx, startIdx + span).map((t, i) => ({
    time: t,
    temperature: hourly.temperature_2m[startIdx + i],
    humidity: hourly.relative_humidity_2m[startIdx + i],
    wind: hourly.wind_speed_10m[startIdx + i],
  }))

  let aqStartIdx = airQualityHourly.time.findIndex((t) => t.slice(0, 13) === nowIso)
  if (aqStartIdx === -1) aqStartIdx = 0
  const aqiSlice = airQualityHourly.time.slice(aqStartIdx, aqStartIdx + span).map((t, i) => ({
    time: t,
    aqi: aqiFromParticulates(airQualityHourly.pm2_5[aqStartIdx + i], airQualityHourly.pm10[aqStartIdx + i]),
  }))

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-3">24-Hour Trends</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <TrendChart title="Temperature (°C)" data={weatherSlice} dataKey="temperature" color="#52b1ff" unit="°C" />
        <TrendChart title="Humidity (%)" data={weatherSlice} dataKey="humidity" color="#8c6bff" unit="%" />
        <TrendChart title="Wind Speed (km/h)" data={weatherSlice} dataKey="wind" color="#3fd17d" unit=" km/h" />
        <TrendChart title="AQI Trend" data={aqiSlice} dataKey="aqi" color="#f5883e" unit="" />
      </div>
    </section>
  )
}
