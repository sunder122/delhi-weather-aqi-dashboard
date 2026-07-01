# Delhi Weather & AQI Dashboard

A premium, glassmorphic weather and air quality dashboard built exclusively for Delhi, India — React + Vite + Tailwind CSS + Framer Motion + Recharts.

![Tech](https://img.shields.io/badge/React-18-52b1ff) ![Tech](https://img.shields.io/badge/Vite-6-8c6bff) ![Tech](https://img.shields.io/badge/Tailwind-3-3fd17d)

## Features

- **Current conditions** — temperature, feels like, condition, humidity, wind, visibility, pressure, UV index, dew point, sunrise/sunset, cloud cover
- **Air Quality Index** — Indian National AQI (CPCB methodology) computed from live PM2.5, PM10, NO₂, SO₂, CO and O₃ readings, with status band, color and health advice
- **24-hour forecast** — horizontally scrollable hourly cards
- **7-day forecast** — daily min/max and rain probability
- **Trend charts** — temperature, humidity, wind speed and AQI over the next 24 hours
- **Weather alerts** panel with a friendly empty state
- **Auto-refresh** every 10 minutes, plus a "last updated" timestamp
- **Dark / light mode** with system-preference detection and persistence
- **Skeleton loading state** and a **retry-able error state**
- Fully responsive, keyboard-accessible, motion-reduced-friendly

## Why Open-Meteo

The dashboard calls the free [Open-Meteo](https://open-meteo.com/) forecast and air-quality APIs, which require **no API key**, so the project runs immediately after `npm install`. The Indian AQI shown in the app is not Open-Meteo's own AQI field — it's calculated in `src/utils/helpers.js` from raw pollutant concentrations using CPCB's official sub-index breakpoints, so the Good → Severe scale matches what Indian users expect.

If you'd rather use OpenWeatherMap or WeatherAPI.com, copy `.env.example` to `.env`, add your key as `VITE_WEATHER_API_KEY`, and swap the two calls in `src/services/weatherAPI.js` for that provider's endpoints — every component downstream only depends on the normalized shape returned by `getDelhiWeather()`, so nothing else needs to change.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/
    Header.jsx          Title, live clock, dark mode toggle
    WeatherCard.jsx      Hero: temperature, icon, condition, feels like
    AQICard.jsx          AQI gauge, pollutant breakdown, health advice
    HourlyForecast.jsx   Next 24 hours, horizontal scroll
    ForecastCard.jsx     7-day forecast grid
    Highlights.jsx       Humidity, pressure, visibility, wind, UV, etc.
    Charts.jsx           Recharts trend lines
    Loader.jsx           Skeleton shimmer loading state
    ErrorState.jsx       Retry-able error illustration
    Footer.jsx           Credits + last updated
  hooks/
    useWeather.js         Fetch, loading/error state, 10-minute auto-refresh
  services/
    weatherAPI.js         Open-Meteo calls, normalized response shape
  utils/
    helpers.js             CPCB AQI calc, formatting, WMO code descriptions
    weatherIcons.jsx        WMO code -> icon component mapping
  constants/
    config.js               Delhi coordinates, refresh interval, AQI bands
  App.jsx
  main.jsx
  index.css
```

## Deployment

Works out of the box on **Vercel** or **Netlify**:

- Build command: `npm run build`
- Output directory: `dist`
- No environment variables required unless you've swapped to a keyed provider (see above)

## Notes

- The app intentionally has no search/city input — Delhi is hardcoded by design (`src/constants/config.js`).
- The Indian AQI calculation uses the CPCB breakpoint tables for PM2.5, PM10, NO₂, SO₂, CO and O₃, taking the worst sub-index as the headline number, matching how CPCB itself reports AQI.
- Weather icons are from `react-icons/wi` (Weather Icons), mapped from WMO weather codes.

---

Weather and air-quality data © [Open-Meteo](https://open-meteo.com/), used under their [terms](https://open-meteo.com/en/terms).
