export const metrics = [
  { id: 1, name: 'CPI', value: '3.1', unit: '%', subtitle: 'Inflation pace', category: 'economy' },
  { id: 2, name: 'Temp', value: '82', unit: '°', subtitle: 'Heat advisory', category: 'weather' },
  { id: 3, name: 'S&P', value: '+0.4', unit: '%', subtitle: 'Market sentiment', category: 'markets' },
]

export const events = [
  {
    id: 1,
    category: 'weather',
    title: 'NOAA released storm update',
    source: 'NOAA',
    time: '10:42',
    summary: 'Tropical storm formation probability updated for the Gulf region.',
  },
  {
    id: 2,
    category: 'economy',
    title: 'Federal Reserve statement published',
    source: 'Federal Reserve',
    time: '10:35',
    summary: 'Chair comments on inflation path and expected rate decisions.',
  },
  {
    id: 3,
    category: 'markets',
    title: 'Inflation data released',
    source: 'BLS',
    time: '10:12',
    summary: 'Consumer price index showing moderate year-over-year gains.',
  },
]

export const sources = [
  { id: 1, name: 'NOAA', category: 'weather', api_status: 'connected', last_sync: 'just now' },
  { id: 2, name: 'Federal Reserve', category: 'economy', api_status: 'connected', last_sync: '2m ago' },
  { id: 3, name: 'MarketWatch', category: 'markets', api_status: 'connected', last_sync: '5m ago' },
]

export const trendData = [
  { time: '08:00', value: 30 },
  { time: '09:00', value: 42 },
  { time: '10:00', value: 48 },
  { time: '11:00', value: 56 },
  { time: '12:00', value: 52 },
  { time: '13:00', value: 60 },
]
