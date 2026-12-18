# 003 — Show Santa on the map

**Part 6 · Session B · separate worktree · minutes 28–35**

## User need

As a visitor, I want to see Santa on the map with the name of his current stop, so I know where he is at a glance.

## Starting state

- `001` is accepted and committed (or start from `checkpoint/after-part-4`).
- Shared contract: `src/contracts/position.ts` defines `SantaPosition`. Session A produces it; you consume it. **Don't change it.**
- Sample input: until integration, use Oslo, `route[1]` from the offline route in `src/data/route.ts`, as Santa's position.

**You may change:** `src/features/santa-marker/**` (new), `src/map/**` (to add a Santa marker style), `src/App.tsx` (to mount the marker with the sample position), and `e2e/santa-marker.spec.ts` if using the QA role.
**Don't change:** `src/features/playback/**`, `src/data/**`, `src/contracts/**`.

## Acceptance criteria

1. With the sample position, the map shows one Santa marker at that position and a label with the stop name.
2. When the component gets a different position, the same marker moves and the label changes. There is never more than one Santa marker.
3. The marker has an accessible name: **Santa at <stop name>**.
4. The route list and markers from `001` still work as described in `FEATURES.md`. If Santa is on a route stop, that stop's marker stays visible: draw Santa so he doesn't cover it, for example as a ring. Visibility alone doesn't prove this; check that the stop isn't covered (look at a screenshot, or use a trial click in a browser test).
5. A component test covers criteria 1–3, and `npm test` passes.

## Check

Run `npm test` and `/review`, then use `webapp-testing` to launch the app. Check the sample marker, its label and the existing route. If the checks pass, let the agent commit on the session branch (it may open a pull request); record acceptance only after the [integrated check](integrate-002-003.md).

**Checkpoint:** `checkpoint/part-6-marker`

## Starter prompt

> Analyse card `003` for completeness, testability and conflicts with `FEATURES.md`. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files, using the sample position and our chosen role guidance. Run `npm test` and hand me the diff for senior review (`/review`) and the `webapp-testing` launch and browser check. I'll accept with evidence in `FEATURES.md` after integration or redirect.
