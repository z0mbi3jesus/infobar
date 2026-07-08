function Timeline({ events }) {
  return (
    <div className="space-y-4">
      {events.map((event) => (
        <div key={event.id} className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-100">{event.title}</p>
            <span className="text-xs uppercase tracking-[0.24em] text-slate-500">{event.time}</span>
          </div>
          <p className="mt-2 text-sm text-slate-400">{event.summary}</p>
          <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
            <span>{event.category}</span>
            <span>•</span>
            <span>{event.source}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Timeline
