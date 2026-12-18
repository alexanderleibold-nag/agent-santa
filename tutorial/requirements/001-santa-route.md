# 001 — Build the app and show Santa's route

**Part 4 · minutes 13–26 · one session · split in Plan mode**

## User need

As a visitor, I want to open a small web app that shows where Santa starts, where he ends and the stops in between, on a map and as a list. I also want to know where the route data comes from.

## Starting state

- The repository has docs and instructions only. `.github/copilot-instructions.md` describes the target stack and layout; follow it.
- Behind at minute 20? Fetch `checkpoint/starter` (app, map and route source, without the overview). Behind at minute 26? Fetch `checkpoint/after-part-4`. See [fallback checkpoints](../README.md#fallback-checkpoints).

**You may change:** everything at the repository root except `docs/`, `tutorial/` and `solution/`. Record acceptance in `FEATURES.md`.

## This card is too big on purpose

Use **Plan** mode first. Expect a split like this, and accept each slice before the next:

1. **App skeleton and map:** Vite, React and TypeScript; scripts; one passing test; the heading **Where's Santa?** above an offline world map.
2. **Route source:** the position contract, the fictional offline route, the Google adapter with fallback, and `useRoute()`.
3. **Route overview:** source line, list and markers.

## About the data

- [Google's route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b) is a static **2019 snapshot**, not live. It's referenced by Google's [Santa Tracker fallback code](https://github.com/google/santa-tracker-web/blob/main/static/scenes/routedev/README.md). Response shape: `{ destinations: [...] }`, 420 items.
- Read only `id`, `city`, `arrival` (UTC milliseconds, so dates are 24–25 December **2019**) and `location.lat`/`lng`. Ignore everything else.
- The first and last destinations are both Santa's Village. Drop the return so the end marker doesn't sit on the start.
- The file is undocumented and its usage terms aren't published. Fetch it at runtime; never copy it into the repository. Tests use a synthetic response in the same shape, built from the offline route.
- Google's tracker finds this file through an `info` endpoint whose `location` is the caller's network location, not Santa's. Don't use it.

## Acceptance criteria

1. `npm run dev`, `npm test`, `npm run build` and `npm run test:e2e` work. The map is drawn from bundled data; the only remote request is the Google route file.
2. `src/contracts/position.ts` exports `SantaPosition` (`stopId`, `name`, `lat`, `lon`, `at`). `src/data/route.ts` exports a fictional four-stop `route`: Rovaniemi, Oslo, Cairo and Cape Town, arriving at 18:00, 19:00, 20:00 and 21:00 UTC on 24 December 2026. Later cards rely on both.
3. `useRoute()` returns nothing while loading, then either a 12-stop sample of the Google route (first, last and evenly spaced stops, plus the total count), or the offline route with the reason. It falls back on network errors, HTTP errors, invalid data or after 5 seconds. Invalid destinations are skipped. `?route=offline` skips the network.
4. While loading, the page says **Loading Santa's route…**. Then a source line says either **Route: Google Santa Tracker, 2019 snapshot (12 of N stops). Not live.** with a link to the source, or **Route: offline demo fixture (Google route unavailable).**
5. A list titled **Santa's route** shows the stops in travel order, with name and arrival as day, month and time in UTC (for example **24 Dec 10:00 UTC**). The first stop is **Start**, the last **End**, and stops in between are numbered 1, 2, 3, …
6. The map shows one marker per stop. Start and end markers look different from the stops in between.
7. Tests cover the adapter (mapping, skipped entries, sampling, fallback) and the list with a different set of stops. Browser tests cover the served sample, a simulated outage and `?route=offline`. No test uses the network.

## Check

Run the loop per slice: `npm test`, `npm run build`, `/review`, then `webapp-testing` once normally and once with `?route=offline`. If the venue network blocks Google, record that the fallback was shown. Accept with evidence in `FEATURES.md`, or redirect. The agent commits each accepted slice and may open a pull request; a team member reviews and merges into the team's main branch.

**Checkpoints:** `checkpoint/starter` (slices 1–2), `checkpoint/after-part-4` (whole card)

## Starter prompt

> In Plan mode, analyse card `001` and `.github/copilot-instructions.md` for completeness, testability and conflicts, and propose a split into small slices with their checks. Wait for my approval. Then develop one slice at a time as an experienced software engineer, following the target app layout. After each slice, run `npm test` and `npm run build` and hand me the diff for senior review (`/review`) and, once there is a page, the `webapp-testing` launch and browser check. I'll accept with evidence in `FEATURES.md` or redirect.
