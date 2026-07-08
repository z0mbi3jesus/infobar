import Database from 'better-sqlite3'
import mysql from 'mysql2/promise'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dbType = process.env.DB_TYPE?.toLowerCase() || 'sqlite'
const dbPath = join(__dirname, '..', '..', 'signaldesk.db')
let sqliteDb = null
let mysqlPool = null

function parseDatabaseUrl(urlString) {
  try {
    const url = new URL(urlString)
    return {
      host: url.hostname,
      port: url.port ? Number(url.port) : undefined,
      user: url.username,
      password: url.password,
      database: url.pathname?.slice(1),
    }
  } catch {
    return null
  }
}

function mysqlConfig() {
  const parsed = process.env.DATABASE_URL ? parseDatabaseUrl(process.env.DATABASE_URL) : null
  return {
    host: parsed?.host || process.env.DB_HOST || 'localhost',
    port: parsed?.port || Number(process.env.DB_PORT || 3306),
    user: parsed?.user || process.env.DB_USER || 'root',
    password: parsed?.password || process.env.DB_PASSWORD || '',
    database: parsed?.database || process.env.DB_NAME || 'signaldesk',
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  }
}

async function createMySqlTables() {
  const createEvents = `
    CREATE TABLE IF NOT EXISTS events (
      id INT PRIMARY KEY AUTO_INCREMENT,
      source VARCHAR(255) NOT NULL,
      category VARCHAR(255) NOT NULL,
      title TEXT NOT NULL,
      summary TEXT,
      url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `

  const createSources = `
    CREATE TABLE IF NOT EXISTS sources (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255),
      category VARCHAR(255),
      api_status VARCHAR(255),
      last_sync DATETIME
    )
  `

  const createMetrics = `
    CREATE TABLE IF NOT EXISTS metrics (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255),
      value VARCHAR(255),
      unit VARCHAR(64),
      timestamp DATETIME
    )
  `

  await mysqlPool.execute(createEvents)
  await mysqlPool.execute(createSources)
  await mysqlPool.execute(createMetrics)
}

function createSqliteTables() {
  sqliteDb.prepare(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY,
      source TEXT NOT NULL,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT,
      url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run()

  sqliteDb.prepare(`
    CREATE TABLE IF NOT EXISTS sources (
      id INTEGER PRIMARY KEY,
      name TEXT,
      category TEXT,
      api_status TEXT,
      last_sync DATETIME
    )
  `).run()

  sqliteDb.prepare(`
    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY,
      name TEXT,
      value TEXT,
      unit TEXT,
      timestamp DATETIME
    )
  `).run()
}

export async function initializeDatabase() {
  if (dbType === 'mysql') {
    mysqlPool = mysql.createPool(mysqlConfig())
    await createMySqlTables()
    return
  }

  sqliteDb = new Database(dbPath)
  createSqliteTables()
}

export async function getEvents() {
  if (dbType === 'mysql') {
    const [rows] = await mysqlPool.execute(
      'SELECT id, source, category, title, summary, url, created_at FROM events ORDER BY created_at DESC LIMIT 20',
    )
    return rows
  }

  return sqliteDb.prepare('SELECT id, source, category, title, summary, url, created_at FROM events ORDER BY created_at DESC LIMIT 20').all()
}

export async function getMetrics() {
  if (dbType === 'mysql') {
    const [rows] = await mysqlPool.execute(
      'SELECT id, name, value, unit, timestamp FROM metrics ORDER BY timestamp DESC LIMIT 20',
    )
    return rows
  }

  return sqliteDb.prepare('SELECT id, name, value, unit, timestamp FROM metrics ORDER BY timestamp DESC LIMIT 20').all()
}

export async function getSources() {
  if (dbType === 'mysql') {
    const [rows] = await mysqlPool.execute(
      'SELECT id, name, category, api_status, last_sync FROM sources ORDER BY last_sync DESC LIMIT 20',
    )
    return rows
  }

  return sqliteDb.prepare('SELECT id, name, category, api_status, last_sync FROM sources ORDER BY last_sync DESC LIMIT 20').all()
}
