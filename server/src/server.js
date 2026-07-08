import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import routes from './api/routes.js'
import { initializeDatabase } from './db.js'

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())
app.use('/api', routes)

await initializeDatabase()

app.listen(port, () => {
  console.log(`SignalDesk API server running at http://localhost:${port}`)
})
