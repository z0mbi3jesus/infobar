function SourceBadge({ source }) {
  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 px-4 py-3 shadow-sm">
      <p className="text-sm font-semibold text-slate-100">{source.name}</p>
      <div className="mt-2 flex items-center justify-between gap-4 text-xs text-slate-400">
        <span>{source.category}</span>
        <span>{source.api_status}</span>
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-slate-500">Last sync: {source.last_sync}</p>
    </div>
  )
}

export default SourceBadge
