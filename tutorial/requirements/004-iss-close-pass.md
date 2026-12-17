# 004 — Show the ISS and alert on a close pass

**Part 6 optional extension · minutes 39–43 · only after tracking is accepted · alternative to the [live Santa feed](optional-live-feed.md)**

## User need

As a visitor, I want to see the International Space Station (ISS) on the same map and get an alert when it passes close to Santa.

## Starting state

- `001`–`003` are accepted and integrated. If catching up on tracking at minute 39, skip this card.
- ISS fixture: `src/data/iss.ts` exports `issTrack`, timestamped ISS positions, and `issScenarios` with two demo times: `closePass` and `clear`.
- Distance helper: `src/geo/distance.ts` exports `groundDistanceKm(a, b)`.
- Threshold: a close pass means the ISS and Santa are **within 1,000 km of each other on the map**.

**You may change:** `src/features/iss/**` (new), `src/App.tsx` (to mount the ISS marker and alert), tests, and any files your role card adds.
**Don't change:** `src/data/**`, `src/contracts/**`, `src/map/**`, and accepted behavior.

## Acceptance criteria

1. At the current demo time, the map shows an ISS marker from the most recent `issTrack` entry. It looks different from Santa's marker.
2. At `issScenarios.closePass`, an alert says **Close pass: ISS is N km from Santa** (N rounded to whole kilometres). Screen readers announce it.
3. At `issScenarios.clear`, there is no alert. Moving from a close pass to a clear time removes the alert without a reload.
4. Distance is the ground distance between the two map positions at the same demo time. Altitude is ignored: this is not a collision check.
5. The core feature needs no network. Live ISS data is an optional extension and never required for tests.
6. Everything in `FEATURES.md` still works, and `npm test` passes.

## Check

Run `npm test` and `/review`, then use `webapp-testing` to launch the app. Advance the demo clock from the close-pass time to the clear time and check that the alert appears and clears. Accept with evidence in `FEATURES.md` before committing, or redirect.

**Facilitator demo checkpoint:** `checkpoint/part-6-iss-bonus`

## Starter prompt

> Analyse card `004` for completeness, testability and conflicts with `FEATURES.md`. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files, using the ISS fixture and ground-distance helper, with no network calls. Run `npm test` and hand me the diff for senior review (`/review`) and the `webapp-testing` launch and browser check. I'll accept with evidence in `FEATURES.md` or redirect.
