import 'dotenv/config'
import express from 'express'
import { Pool } from 'pg'

const app = express()
const port = Number(process.env.PORT ?? 3002)
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ??
    'postgresql://app3:change-me@localhost:5432/app3',
})

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error.', error)
})

app.get('/api/health', async (_request, response) => {
  try {
    await pool.query('SELECT 1')
    response.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    console.error('PostgreSQL health check failed.', error)
    response.status(503).json({ status: 'error', database: 'disconnected' })
  }
})

const server = app.listen(port, () => {
  console.log(`App3 API listening on http://localhost:${port}`)
})

function shutdown() {
  server.close(() => {
    void pool.end()
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
