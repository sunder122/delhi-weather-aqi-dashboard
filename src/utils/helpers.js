import { AQI_CATEGORIES } from '../constants/config'

/* ---------------------------------------------------------------------- */
/* Indian National AQI (CPCB) calculation from pollutant concentrations   */
/* Breakpoints follow CPCB's official sub-index tables.                   */
/* ---------------------------------------------------------------------- */

// [concLow, concHigh, aqiLow, aqiHigh]
const BREAKPOINTS = {
  pm25: [
    [0, 30, 0, 50],
    [31, 60, 51, 100],
    [61, 90, 101, 200],
    [91, 120, 201, 300],
    [121, 250, 301, 400],
    [251, 500, 401, 500],
  ],
  pm10: [
    [0, 50, 0, 50],
    [51, 100, 51, 100],
    [101, 250, 101, 200],
    [251, 350, 201, 300],
    [351, 430, 301, 400],
    [431, 600, 401, 500],
  ],
  no2: [
    [0, 40, 0, 50],
    [41, 80, 51, 100],
    [81, 180, 101, 200],
    [181, 280, 201, 300],
    [281, 400, 301, 400],
    [401, 600, 401, 500],
  ],
  so2: [
    [0, 40, 0, 50],
    [41, 80, 51, 100],
    [81, 380, 101, 200],
    [381, 800, 201, 300],
    [801, 1600, 301, 400],
    [1601, 2400, 401, 500],
  ],
  // CO breakpoints are defined in mg/m3 by CPCB; Open-Meteo returns µg/m3, so convert before lookup.
  co: [
    [0, 1, 0, 50],
    [1.1, 2, 51, 100],
    [2.1, 10, 101, 200],
    [10.1, 17, 201, 300],
    [17.1, 34, 301, 400],
    [34.1, 50, 401, 500],
  ],
  o3: [
    [0, 50, 0, 50],
    [51, 100, 51, 100],
    [101, 168, 101, 200],
    [169, 208, 201, 300],
    [209, 748, 301, 400],
    [749, 1000, 401, 500],
  ],
}

function subIndex(pollutant, concentration) {
  if (concentration == null || Number.isNaN(concentration)) return null
  const table = BREAKPOINTS[pollutant]
  const clamped = Math.max(0, concentration)
  const band =
    table.find(([lo, hi]) => clamped >= lo && clamped <= hi) || table[table.length - 1]
  const [cLo, cHi, iLo, iHi] = band
  const index = ((iHi - iLo) / (cHi - cLo)) * (clamped - cLo) + iLo
  return Math.round(index)
}

// Computes the overall Indian AQI as the max of available pollutant sub-indices,
// which is the CPCB methodology (worst pollutant determines the headline number).
export function calculateIndianAQI({ pm2_5, pm10, nitrogen_dioxide, sulphur_dioxide, carbon_monoxide, ozone }) {
  const subIndices = {
    pm25: subIndex('pm25', pm2_5),
    pm10: subIndex('pm10', pm10),
    no2: subIndex('no2', nitrogen_dioxide),
    so2: subIndex('so2', sulphur_dioxide),
    co: subIndex('co', carbon_monoxide != null ? carbon_monoxide / 1000 : null), // µg/m3 -> mg/m3
    o3: subIndex('o3', ozone),
  }
  const values = Object.values(subIndices).filter((v) => v != null)
  const aqi = values.length ? Math.max(...values) : null
  return { aqi, subIndices }
}

// Lightweight AQI estimate from PM2.5/PM10 alone, used for hourly trend charts
// where the API only provides particulate data (not the full pollutant set).
export function aqiFromParticulates(pm2_5, pm10) {
  const values = [subIndex('pm25', pm2_5), subIndex('pm10', pm10)].filter((v) => v != null)
  return values.length ? Math.max(...values) : null
}

export function getAqiCategory(aqi) {
  if (aqi == null) return AQI_CATEGORIES[0]
  return (
    AQI_CATEGORIES.find((c) => aqi >= c.range[0] && aqi <= c.range[1]) ||
    AQI_CATEGORIES[AQI_CATEGORIES.length - 1]
  )
}

/* ---------------------------------------------------------------------- */
/* WMO weather code -> human readable description                        */
/* ---------------------------------------------------------------------- */

export const WMO_DESCRIPTIONS = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
}

export function describeWeatherCode(code) {
  return WMO_DESCRIPTIONS[code] || 'Unknown'
}

/* ---------------------------------------------------------------------- */
/* Formatting helpers                                                     */
/* ---------------------------------------------------------------------- */

export function formatTime(isoString, opts = {}) {
  if (!isoString) return '--'
  const date = new Date(isoString)
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    ...opts,
  })
}

export function formatHour(isoString) {
  if (!isoString) return '--'
  const date = new Date(isoString)
  return date.toLocaleTimeString('en-IN', { hour: 'numeric', hour12: true })
}

export function formatDayName(isoString, index) {
  if (index === 0) return 'Today'
  const date = new Date(isoString)
  return date.toLocaleDateString('en-IN', { weekday: 'short' })
}

export function formatDate(date = new Date()) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function formatClock(date = new Date()) {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export function round(value, decimals = 0) {
  if (value == null || Number.isNaN(value)) return '--'
  return Number(value).toFixed(decimals)
}
