import express from 'express'
import { getEvents, getMetrics, getSources } from '../db.js'

const router = express.Router()

router.get('/events', async (req, res) => {
  const events = await getEvents()

  if (events.length === 0) {
    return res.json([
      {
        category: 'weather',
        title: 'Storm probability updated',
        source: 'NOAA',
        time: '10 minutes ago',
      },
      {
        category: 'economy',
        title: 'Fed meeting summary published',
        source: 'Federal Reserve',
        time: '15 minutes ago',
      },
      {
        category: 'markets',
        title: 'S&P 500 momentum turned positive',
        source: 'MarketWatch',
        time: '22 minutes ago',
      },
    ])
  }

  res.json(events.map((event) => ({
    category: event.category,
    title: event.title,
    source: event.source,
    summary: event.summary,
    url: event.url,
    time: event.created_at,
  })))
})

router.get('/metrics', async (req, res) => {
  const metrics = await getMetrics()

  if (metrics.length === 0) {
    return res.json([
      { name: 'CPI', value: '3.1', unit: '%', category: 'economy' },
      { name: 'Temp', value: '82', unit: '°', category: 'weather' },
      { name: 'S&P', value: '+0.4', unit: '%', category: 'markets' },
    ])
  }

  res.json(metrics)
})

router.get('/sources', async (req, res) => {
  const sources = await getSources()

  if (sources.length === 0) {
    return res.json([
      { name: 'NOAA', category: 'weather', api_status: 'connected', last_sync: 'just now' },
      { name: 'Federal Reserve', category: 'economy', api_status: 'connected', last_sync: '2m ago' },
      { name: 'MarketWatch', category: 'markets', api_status: 'connected', last_sync: '5m ago' },
    ])
  }

  res.json(sources)
})

export default router
