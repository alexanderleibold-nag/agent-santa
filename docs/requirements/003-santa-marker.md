# 003 — Show Santa on the map

**Part 6 · Session B · separate worktree · minutes 28–35**

## User need

As a visitor, I want to see Santa on the map with the name of his current stop, so I know where he is at a glance.

## Starting state

- `001` is accepted and committed (or start from `checkpoint/after-part-4`).
- Shared decisions: `FEATURES.md` records how the team represents Santa's position. Session A produces it; you consume it. **Don't change it.**
- Sample input: until integration, place Santa at one stop of the offline route.

**You may change:** new files for the marker, the map (to add a Santa marker style), the page (to show the marker at the sample position), and the QA role's browser test if you use it.
**Don't change:** playback, the route loading or the shared position representation. Agree the split with Session A before you start.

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
