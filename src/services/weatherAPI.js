import axios from 'axios'
import { DELHI_COORDS } from '../constants/config'

// Open-Meteo requires no API key, which keeps this project runnable out of the box.
// To swap in OpenWeatherMap or WeatherAPI.com instead, read a key from
// import.meta.env.VITE_WEATHER_API_KEY (see .env.example) and replace the two
// calls below with that provider's endpoints — the rest of the app only depends
// on the normalized shape returned by getDelhiWeather().
const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast'
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality'

const weatherClient = axios.create({ timeout: 15000 })

async function fetchForecast() {
  const { data } = await weatherClient.get(FORECAST_BASE, {
    params: {
      latitude: DELHI_COORDS.latitude,
      longitude: DELHI_COORDS.longitude,
      timezone: DELHI_COORDS.timezone,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'dew_point_2m',
        'is_day',
        'precipitation',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
        'uv_index',
      ].join(','),
      hourly: [
        'temperature_2m',
        'precipitation_probability',
        'weather_code',
        'wind_speed_10m',
        'relative_humidity_2m',
        'uv_index',
        'visibility',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'sunrise',
        'sunset',
        'precipitation_probability_max',
        'uv_index_max',
      ].join(','),
      forecast_days: 8,
    },
  })
  return data
}

async function fetchAirQuality() {
  const { data } = await weatherClient.get(AIR_QUALITY_BASE, {
    params: {
      latitude: DELHI_COORDS.latitude,
      longitude: DELHI_COORDS.longitude,
      timezone: DELHI_COORDS.timezone,
      current: [
        'pm10',
        'pm2_5',
        'carbon_monoxide',
        'nitrogen_dioxide',
        'sulphur_dioxide',
        'ozone',
      ].join(','),
      hourly: ['pm10', 'pm2_5'].join(','),
      forecast_days: 2,
    },
  })
  return data
}

// Fetches, normalizes and returns Delhi weather + air quality together.
// Throws on network/API failure so callers can drive their error state.
export async function getDelhiWeather() {
  const [forecast, airQuality] = await Promise.all([fetchForecast(), fetchAirQuality()])

  return {
    fetchedAt: new Date().toISOString(),
    current: forecast.current,
    hourly: forecast.hourly,
    daily: forecast.daily,
    airQualityCurrent: airQuality.current,
    airQualityHourly: airQuality.hourly,
    // Open-Meteo's free tier does not include severe weather alerts for India;
    // this stays null so the UI can render the "no alerts" friendly state.
    alerts: null,
  }
}
