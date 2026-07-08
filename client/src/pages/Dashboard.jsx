import { useEffect, useState } from 'react'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { metrics as mockMetrics, events as mockEvents, sources as mockSources, trendData } from '../data/mockData.js'
import Header from '../components/Header.jsx'
import InfoCard from '../components/InfoCard.jsx'
import Timeline from '../components/Timeline.jsx'
import SourceBadge from '../components/SourceBadge.jsx'

function Dashboard() {
  const [metrics, setMetrics] = useState(mockMetrics)
  const [events, setEvents] = useState(mockEvents)
  const [sources, setSources] = useState(mockSources)

  useEffect(() => {
    async function fetchData() {
      try {
        const [metricsRes, eventsRes, sourcesRes] = await Promise.all([
          fetch('/api/metrics'),
          fetch('/api/events'),
          fetch('/api/sources'),
        ])

        if (metricsRes.ok) {
          setMetrics(await metricsRes.json())
        }
        if (eventsRes.ok) {
          setEvents(await eventsRes.json())
        }
        if (sourcesRes.ok) {
          setSources(await sourcesRes.json())
        }
      } catch (error) {
        console.warn('SignalDesk API unavailable, using mock data.', error)
      }
    }

    fetchData()
  }, [])

  const totalSources = sources.length
  const totalEvents = events.length
  const connectedSources = sources.filter((source) => source.api_status === 'connected').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Header connected />

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 shadow-glow backdrop-blur-xl">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Recent information</p>
                <h1 className="mt-4 text-3xl font-semibold text-slate-100">SignalDesk cockpit</h1>
                <p className="mt-2 max-w-2xl text-slate-400">A calm, data-first dashboard to monitor streams and sources in one view.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                {sources.map((source) => (
                  <SourceBadge key={source.id} source={source} />
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Connected sources</p>
                <p className="mt-4 text-4xl font-semibold text-white">{connectedSources}</p>
                <p className="mt-2 text-sm text-slate-400">Feeds currently reporting live data.</p>
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Total sources</p>
                <p className="mt-4 text-4xl font-semibold text-white">{totalSources}</p>
                <p className="mt-2 text-sm text-slate-400">Integrated APIs and external sensors.</p>
              </div>
              <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Recent events</p>
                <p className="mt-4 text-4xl font-semibold text-white">{totalEvents}</p>
                <p className="mt-2 text-sm text-slate-400">Updates captured in the signal timeline.</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {metrics.map((metric) => (
                <InfoCard key={metric.id} metric={metric} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 shadow-glow backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trend</p>
                <h2 className="text-xl font-semibold text-slate-100">Signal momentum</h2>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300">Live mock data</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', color: '#f8fafc' }} />
                  <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4, fill: '#38bdf8' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 shadow-glow backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live insights</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-100">Recent information</h2>
              </div>
              <span className="text-sm text-slate-400">{events.length} updates</span>
            </div>
            <Timeline events={events} />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Dashboard
