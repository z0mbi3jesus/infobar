function InfoCard({ metric }) {
  return (
    <article className="rounded-[28px] border border-slate-800/80 bg-slate-950/95 p-5 shadow-glow transition hover:-translate-y-0.5 hover:border-slate-700/90">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{metric.category}</p>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Live</span>
      </div>
      <div className="mt-6 flex items-end gap-3">
        <p className="text-4xl font-semibold text-white">{metric.value}{metric.unit}</p>
        <p className="text-sm text-slate-400">{metric.name}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{metric.subtitle}</p>
    </article>
  )
}

export default InfoCard
