export default function Footer({ lastUpdated }) {
  return (
    <footer className="text-center text-white/50 text-xs pt-4 pb-8 space-y-1">
      {lastUpdated && (
        <p>
          Last updated: <span className="text-white/70">{lastUpdated}</span>
        </p>
      )}
      <p>Weather data provided by Open-Meteo</p>
      <p>Built with React, Vite &amp; Tailwind CSS</p>
    </footer>
  )
}
