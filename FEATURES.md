# Accepted features

No cards accepted yet. Record evidence here after human review.

## Shared decisions

- **Position of Santa = `Stop`** (`src/route/types.ts`): `{ index, name, lat, lng, arrival }`, `arrival` in UTC milliseconds, `index` is the position in the displayed route (0-based).
- **Route source:** Google's 2019 snapshot is fetched at runtime (`src/route/google.ts`, 5 s timeout, 12 sampled stops, return to the start dropped, invalid entries skipped). Fallback: `OFFLINE_ROUTE` in `src/route/offline.ts`. `?route=offline` skips the network. Tests use a synthetic response from `src/route/fixtures.ts`.
- **Map:** self-made SVG world map from the bundled `world-atlas` land data (no tiles, no API key, no extra requests). Equirectangular projection in a 360 x 180 viewBox (`src/geo/geo.ts`).
- **Playback:** `positionAt` / `nextArrival` (`src/playback/playback.ts`) work on the demo time only, never the computer's clock. The page starts at the first arrival.
- **Santa marker:** a single ring with the accessible name `Santa at <stop>`, drawn so the stop marker below stays visible.
- **ISS demo (card 004):** fictional track built from the loaded stops (`src/iss/iss.ts`), close pass within 1,000 km, no network.
- Tests run only over `src/**` (`vite.config.ts`), so `solution/` is never picked up.

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies (once) |
| `npm run dev` | Start the app locally at <http://localhost:5173> |
| `npm test` | Run the tests (Vitest, no network) |
| `npm run build` | Type-check and build for production into `dist/` |
