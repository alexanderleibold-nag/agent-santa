# 001 — Show Santa's route

**Part 4 · 8 minutes · one session**

## User need

As a visitor, I want to see where Santa starts, where he ends, and every stop in between, so I understand his whole journey before tracking him.

## Starting state

- Starter app runs with `npm run dev` and shows an empty world map.
- Route fixture: `src/data/route.ts` exports `route`, the stops in travel order. The first stop is the start; the last is the end.
- Map component: `src/map/WorldMap.tsx` draws markers from a `markers` list.

**You may change:** `src/features/route-overview/**` (new), `src/App.tsx` (to mount the overview only).
**Don't change:** `src/data/**`, `src/contracts/**`, `src/map/**`.

## Acceptance criteria

1. A list titled **Santa's route** shows every fixture stop in travel order, with its name and arrival time.
2. The first item is labelled **Start** and the last **End**. Stops in between are numbered 1, 2, 3, …
3. The map shows one marker per stop. The start and end markers look different from the stops in between.
4. A test with a different set of stops verifies that the list and markers are driven by their input, without editing the shared fixture.
5. A test covers the list order and the Start and End labels, and `npm test` passes.

## Check

Run `npm test` and `/review`, then use `webapp-testing` to launch the app and compare the list and map with `src/data/route.ts`. Accept with evidence in `FEATURES.md` before committing, or redirect.

**Checkpoint:** `checkpoint/after-part-4`

## Starter prompt

> Analyse card `001` for completeness, testability and conflicts with existing behavior. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files and run `npm test`. Hand me the diff for senior review (`/review`) and the `webapp-testing` launch and browser check. I'll accept with evidence in `FEATURES.md` or redirect.
