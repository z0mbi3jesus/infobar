# SignalDesk

SignalDesk is a lightweight information cockpit MVP built with React, Vite, Tailwind CSS, Recharts, and an Express + SQLite backend. The first milestone is a polished dashboard shell with mocked data, then gradually connect real sources.

## Getting started

### Client

1. Open a terminal in `client`
2. Run `npm install`
3. Run `npm run dev`

### Server

1. Open a terminal in `server`
2. Run `npm install`
3. Run `npm run dev`

The frontend is configured to proxy `/api` calls to the backend when running locally.

## Project structure

- `client/` — React UI and dashboard shell
- `server/` — Express API, SQLite database, collector stubs

## First milestone

- Beautiful dashboard layout
- Mocked data in the UI
- Single API endpoint for events
- SQLite schema foundation for `events`, `sources`, and `metrics`
