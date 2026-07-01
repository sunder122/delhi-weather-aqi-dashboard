export default function Loader() {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-label="Loading Delhi weather data">
      <div className="flex justify-between items-center">
        <div className="h-8 w-40 rounded-lg shimmer" />
        <div className="h-11 w-11 rounded-full shimmer" />
      </div>

      <div className="glass-card p-8 h-56 shimmer" />

      <div className="glass-card p-6 h-40 shimmer" />

      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 w-24 shrink-0 rounded-2xl shimmer" />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-32 rounded-2xl shimmer" />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl shimmer" />
        ))}
      </div>

      <span className="sr-only">Loading Delhi weather data&hellip;</span>
    </div>
  )
}
