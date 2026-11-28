# PS030 — RoamRoute (Phase 1 runnable starter)

**Real places, honest reservation status.** This repository includes actual named Indian destinations and approximate city-center coordinates, not fictitious cities. It does **not** have live hotel/flight inventory, live prices, verified properties, booking providers or payment processing yet. A saved trip is only a browser-local plan, **never a reservation**.

## Requirements
- Node.js 20.9+ (Node 22 LTS is a good choice)
- npm
- VS Code (recommended)
- Internet connection to load OpenStreetMap map tiles

## Run in VS Code
1. Extract the ZIP.
2. VS Code → File → Open Folder → `PS030-travel-orchestrator`.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open **http://localhost:3000**.

## Verify connections
- Home: http://localhost:3000
- Destination browser: http://localhost:3000/destinations
- Planner: http://localhost:3000/trip-planner
- Status API: http://localhost:3000/api/health
- Destinations API: http://localhost:3000/api/destinations
- Filter API: http://localhost:3000/api/destinations?q=temple
- Automated checks: `npm test`
- Production build: `npm run build`

### Manual user-flow test
1. Open `/destinations`; search `Tamil Nadu`.
2. Click arrow on Chennai card.
3. Add `Mahabalipuram` and `Puducherry`.
4. Move stops up/down; remove one; re-add if needed.
5. Click **Save trip**; refresh the browser. The trip should persist on this browser.
6. Check map links. OpenStreetMap needs internet access.
7. Open `/api/health`, confirm `ok: true` and `bookingProviderConnected: false`.
8. Confirm the UI says **Not booked** — no fake confirmations.

## Project files
- `src/app/page.tsx`: homepage
- `src/app/destinations/page.tsx`: place explorer
- `src/app/trip-planner/page.tsx`: client itinerary manager
- `src/app/api/destinations/route.ts`: API for real curated places
- `src/app/api/health/route.ts`: API connection test
- `src/lib/destinations.json`: real city records and approximate geo coordinates
- `src/lib/destinations.ts`: data helpers and great-circle distance
- `tests/destinations.test.mjs`: data checks

## Planned next steps (not implemented)
1. PostgreSQL and Prisma for persisted users, trips and providers.
2. Authentication, authorization, admin roles.
3. Real provider onboarding and authorized API integrations (supplier access may require approval, contracts and fees).
4. Atomic inventory holds in your DB and Saga-style booking orchestration for external providers.
5. Razorpay **test mode**, server-side webhook verification, cancellation/refund flows.
6. Replace approximate city-center points with real verified hotel/transport/attraction provider details.

Avoid storing gateway secrets in frontend code. Store them only in server environment variables. Never claim a supplier booking is confirmed until the provider confirms it.

## OpenStreetMap
Maps/link-outs point to [OpenStreetMap](https://www.openstreetmap.org/). Map tiles are loaded only when viewing map iframe; provide attribution and comply with the [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/). For production traffic, select a map-tile provider suitable for commercial scale.
