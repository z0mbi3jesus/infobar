import { Signal } from 'lucide-react'

function Header({ connected }) {
  return (
    <header className="rounded-3xl border border-slate-800/80 bg-slate-900/90 px-6 py-5 shadow-glow backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-slate-400">SignalDesk</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">Information cockpit</h1>
          <p className="mt-1 text-sm text-slate-400">A calm, intelligence-ready dashboard shell.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/80 px-4 py-2 text-sm text-slate-200">
          <span className={connected ? 'text-emerald-400' : 'text-rose-400'}>
            <Signal size={16} />
          </span>
          {connected ? 'Connected' : 'Offline'}
        </div>
      </div>
    </header>
  )
}

export default Header
