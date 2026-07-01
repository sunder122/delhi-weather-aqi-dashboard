// Delhi is the only supported location for this dashboard by design.
export const DELHI_COORDS = {
  name: 'Delhi',
  country: 'India',
  latitude: 28.6139,
  longitude: 77.209,
  timezone: 'Asia/Kolkata',
}

export const REFRESH_INTERVAL_MS = 10 * 60 * 1000 // 10 minutes

// Indian National AQI (CPCB) category bands used for status, color and advice.
export const AQI_CATEGORIES = [
  {
    key: 'good',
    label: 'Good',
    range: [0, 50],
    color: '#3fd17d',
    advice: 'Air quality is safe. Enjoy outdoor activities as usual.',
  },
  {
    key: 'satisfactory',
    label: 'Satisfactory',
    range: [51, 100],
    color: '#a8d13f',
    advice: 'Minor breathing discomfort possible for sensitive people.',
  },
  {
    key: 'moderate',
    label: 'Moderate',
    range: [101, 200],
    color: '#f4c430',
    advice: 'Sensitive groups should limit prolonged outdoor exertion.',
  },
  {
    key: 'poor',
    label: 'Poor',
    range: [201, 300],
    color: '#f5883e',
    advice: 'Avoid prolonged outdoor activities. Wear an N95 mask if sensitive.',
  },
  {
    key: 'verypoor',
    label: 'Very Poor',
    range: [301, 400],
    color: '#ef4444',
    advice: 'Avoid outdoor exertion. Keep windows closed and use an air purifier indoors.',
  },
  {
    key: 'severe',
    label: 'Severe',
    range: [401, 500],
    color: '#7f1d3f',
    advice: 'Stay indoors. Everyone may experience serious health effects.',
  },
]
