# Phase 2 — PostgreSQL connection (Windows)

This phase **adds a real relational database**, seeds 12 real-city coordinates, and adds a database-health API. The booking form still uses localStorage; there is **no authentication or live reservation provider connection yet**.

## Prerequisites
- Node.js LTS
- PostgreSQL installed, running, and a password for the `postgres` user
- The `travel_orchestrator` database created using pgAdmin 4 or `CREATE DATABASE travel_orchestrator;`

## Setup commands, from inside PS030-travel-orchestrator
1. `npm install`
2. Copy `.env.example` as `.env` and change `YOUR_PASSWORD` to your actual PostgreSQL password. Keep this file private.
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run db:seed`
6. `npm run dev`
7. Open `http://localhost:3000/api/health/database` — expected JSON `{ "status": "ok", "database": "connected", "destinations": 12 }`
8. `npx prisma studio` (optional database viewer)
9. `npm test` and `npm run build`

## Troubleshooting
- P1001: PostgreSQL service is not running, or the host/port is wrong.
- P1000: Username/password incorrect.
- P1003: Database does not exist. Create `travel_orchestrator` in pgAdmin.
- P1012: Missing DATABASE_URL in `.env`.
- 503 from database health: run migration + seed, check credentials.

## Integrity note
These are true geographic destinations but are **not live inventories or real reservations**. Those require authorized travel-supplier APIs and transaction workflows in later phases.
