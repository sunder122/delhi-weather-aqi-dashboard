import {
  WiDaySunny,
  WiNightClear,
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloud,
  WiCloudy,
  WiFog,
  WiSprinkle,
  WiRain,
  WiRainWind,
  WiSnow,
  WiThunderstorm,
  WiHail,
} from 'react-icons/wi'

// Maps WMO weather codes (used by Open-Meteo) to an icon component, aware of day/night.
export function getWeatherIcon(code, isDay = true) {
  if (code === 0) return isDay ? WiDaySunny : WiNightClear
  if (code === 1 || code === 2) return isDay ? WiDayCloudy : WiNightAltCloudy
  if (code === 3) return WiCloudy
  if (code === 45 || code === 48) return WiFog
  if ([51, 53, 55, 56, 57].includes(code)) return WiSprinkle
  if ([61, 63, 80, 81].includes(code)) return WiRain
  if ([65, 66, 67, 82].includes(code)) return WiRainWind
  if ([71, 73, 75, 77, 85, 86].includes(code)) return WiSnow
  if ([95, 96, 99].includes(code)) return code === 99 ? WiHail : WiThunderstorm
  return WiCloud
}
