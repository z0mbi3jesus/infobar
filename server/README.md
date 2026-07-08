# SignalDesk Server

This is the Express backend for SignalDesk.

## Run locally

1. `npm install`
2. `npm run dev`

The server exposes:
- `GET /api/events`
- `GET /api/metrics`
- `GET /api/sources`

Database configuration is driven by environment variables.
By default the backend uses SQLite with `signaldesk.db` at the repository root.

To use MySQL instead, set `DB_TYPE=mysql` and either `DATABASE_URL` or the MySQL connection vars below:

- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
