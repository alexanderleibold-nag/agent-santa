# Where's Santa? Tutorial guide

A guide for facilitators and participants for Parts 3–6 of the 45-minute workshop. Every part has a short slide deck in [docs/slides](../docs/slides/). Teams start from a repository with docs and instructions only and build the app themselves; the finished app is in [`solution/`](../solution/README.md).

## Timing

| Minutes | Part | What happens | Material |
|---|---|---|---|
| 0–5 | 1 | GitHub Copilot app introduction | [slides](../docs/slides/01-copilot-app-intro.md) |
| 5–10 | 2 | From play-agent to standard customizations | [slides](../docs/slides/02-from-play-agent.md) |
| 10–13 | 3 | Tutorial overview | [slides](../docs/slides/03-tutorial-overview.md) |
| 13–26 | 4 | Build the app and show Santa's route: one session, split in Plan mode | [slides](../docs/slides/04-build-the-app.md), [001](requirements/001-santa-route.md) |
| 26–28 | 5 | Add a role for the tracking work | [slides](../docs/slides/05-add-a-role.md), [role cards](roles/) |
| 28–41 | 6 | Track Santa live: route playback and moving marker in parallel (28–35), then integrate and verify (35–41) | [slides](../docs/slides/06-track-santa-live.md), [002](requirements/002-route-playback.md), [003](requirements/003-santa-marker.md), [integrate](requirements/integrate-002-003.md) |
| 41–45 | — | Demo and debrief | — |

Optional extensions, after the workshop or in a longer session: the [live Santa feed](requirements/optional-live-feed.md) or the [ISS close pass](requirements/004-iss-close-pass.md).

## The loop

Use the play-agent loop on every card, without retry counters or trace journals:

| Stage | What to use |
|---|---|
| Analyse | In [Interactive mode](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions#choosing-a-session-mode), check completeness, testability and conflicts with `FEATURES.md`. For a small card, a short read-back is enough. |
| Break down or split | If the card is too big, use built-in **Plan** mode to propose smaller acceptance slices; the team approves before coding. The published [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) is optional; rehearse it first because it lists VS Code tools. |
| Develop | Use the default agent in **Interactive** with short repository instructions. Ask it to work as an experienced software engineer: follow existing patterns, keep the diff focused, and preserve accepted behavior. |
| Test | Run `npm test` in the session terminal. For Playwright specs, use the pinned [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md). |
| Senior code review | Inspect **Changes**, then invoke built-in [`/review`](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/slash-commands) in the session. Focus on correctness, regressions, and missing tests. Review the final diff before committing it. |
| Launch and check | Ask the pinned [webapp-testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) to start the app if needed and run the card's browser steps. Capture what happened; it doesn't replace the automated tests. Card 002's unmounted control gets its browser check after integration. |
| Human accept, merge or redirect | Compare **Changes**, test output and browser evidence against the card. Only then record accepted behavior in `FEATURES.md`; otherwise give the expected and actual result and check again after a fix. The agent commits and may open a pull request; a team member does the final review and merge. |

Use the starter prompt for the first stages, then invoke `/review` and request the browser check yourself. If a check is blocked, don't mark it as passed. For the parallel cards, branch commits make changes available for integration; acceptance and `FEATURES.md` updates wait for the integrated check.

### Loop checklists

These adapt play-agent's analyst, reviewer and UX-reviewer checklists. The agent-side rules are in [`.github/copilot-instructions.md`](../.github/copilot-instructions.md). For a small card, a quick pass is enough.

**Analyse** (before coding):

- [ ] Each acceptance criterion is something you can check by running the app or a test.
- [ ] No vague wording such as "works well" or "handles errors": ask what exactly happens.
- [ ] Example data covers the cases that matter (empty, long names, the offline route).
- [ ] Non-functional needs are clear: speed, accessibility, no network in tests.
- [ ] Nothing conflicts with `FEATURES.md`, or the card says what changes.
- [ ] It is one outcome that fits the time box; otherwise split it in Plan mode.

**Review** (on the diff, with `/review`):

- [ ] It meets every acceptance criterion, including error and edge cases.
- [ ] Only owned files changed, and accepted behavior is preserved.
- [ ] No new external network calls or data sent anywhere beyond what the card asks for.
- [ ] New logic has tests that would fail without the change; `npm test` and `npm run build` pass.
- [ ] The code is simple to read, with no leftover debug code.

**Accept** (in the browser, after `webapp-testing`):

- [ ] Walk through each acceptance criterion and note PASS, FAIL or BLOCKED, with what you expected and saw.
- [ ] Re-check every feature already in `FEATURES.md` still works. A broken accepted feature blocks acceptance.
- [ ] Use only the local app (`127.0.0.1`), and stop servers you started.
- [ ] Record the evidence in `FEATURES.md`, or redirect the agent with the expected and actual result.

`FEATURES.md` entry format:

```markdown
## 001 — Show Santa's route
- Card: tutorial/requirements/001-santa-route.md
- Check: <steps you ran, e.g. npm test; compared list and map with the source line; tried ?route=offline>
- Evidence: <test result, screenshot or notes>
- Accepted by: <names>, <date>
```

## Rules of the game

- Change only the files the card lists. After 001, the shared contract and offline route stay unchanged.
- Use the demo clock, never the computer's clock. Route data comes only through `useRoute()` from card 001: Google's 2019 snapshot, or the offline fallback. Live data is only for the opt-in mode of the optional live-feed card.
- Tests never use the network: use the offline route in unit tests and `e2e/google-route.ts` in browser tests.
- Accept only with evidence. The agent's summary is not evidence.
- Agents commit and may open pull requests. Only a team member merges.
- Behind schedule? Start the next part from its checkpoint branch. Finishing the loop matters more than finishing every feature.

## Part by part

**Part 4: build the app and show the route.** Start one session with card 001. The card is deliberately too big: use Plan mode to split it into an app skeleton with the map, the route source, and the route overview, and accept each slice before the next. A team member merges the accepted work into the team's main branch, so the tracking sessions can start from it. Behind at minute 20? Fetch `checkpoint/starter`. Behind at minute 26? Fetch `checkpoint/after-part-4`.

**Part 5: add a role (2 minutes).** Pick one role card and copy its prepared file before starting the tracking sessions. There's no time to write a profile from scratch:

| Role card | Type | Changes when… |
|---|---|---|
| [UX/UI designer](roles/ux-ui-designer.md) | Custom agent | Before code: the design note guides the look and text. |
| [Gitmoji commits](roles/gitmoji-commits.md) | Repository instruction (+ optional skill) | At commit time: each commit's intent is visible in history. |
| [QA/test engineer](roles/qa-test-engineer.md) | Custom agent | Before code: one acceptance test from a tracking card fails for the expected reason. |

Put the selected profile, instructions, or design note on the team's shared starting branch so both worktrees can see them. If QA provides a failing test, keep it with the session that owns that feature rather than breaking both worktrees' starting checks.

**Part 6: track Santa live.** Start two sessions with **New worktree** from that shared branch. Session A takes 002 (playback); Session B takes 003 (the map marker). Use the chosen role in the relevant session or at the integration handoff. Each agent commits on its own branch. At minute 35, a team member merges both branches into one checkout; then connect the clock to the map and follow the integration check.

**Optional extensions (after the workshop or in a longer session).** Pick one once tracking is accepted:

1. [Live Santa feed](requirements/optional-live-feed.md): an opt-in adapter for the public n8n feed showing Santa's live position and progress. The 001 route stays the default and fallback. The feed has no full route list, so the route stays as it is. It has no checkpoint and depends on the date and the network.
2. [ISS close pass (004)](requirements/004-iss-close-pass.md): fully offline and deterministic, with the `checkpoint/part-6-iss-bonus` solution. The close pass is staged by a **fictional** ISS track. Real ISS data at the 2019 arrival times comes no closer than 1,101.6 km (Hobart), so the card's optional real-data check reports the nearest approach instead of an alert.

Choose the ISS card if the network is uncertain or the date is before 24 December (the live feed is then static at the North Pole).

**Demo and debrief (41–45).** Show the moving marker. Name one piece of evidence and one decision your team made, including what the chosen role changed.

## Fallback checkpoints

Each team should fork or copy the repository and clone their own copy. GitHub's fork form defaults to copying only the default branch. Checkpoints are code only; keep using the docs on `main`. To fetch one into a new branch, run this in your clone:

```sh
git fetch https://github.com/davidpichot-nag/agent-santa.git checkpoint/part-6-tracking
git switch -c recovered-tracking FETCH_HEAD
```

Substitute the checkpoint you need. Use a separate checkout if you have unfinished local changes. `checkpoint/part-6-iss-bonus` is the full worked solution. The same app is also in the [`solution/`](../solution/README.md) folder, which teams get with their fork and can run on its own.

Teams can switch to these branches when they fall behind:

| Branch | Contains | Use when |
|---|---|---|
| `checkpoint/starter` | 001 slices 1–2: app, map and route source, no overview | The app doesn't run by minute 20. |
| `checkpoint/after-part-4` | 001 accepted | Part 4 isn't done by minute 26. |
| `checkpoint/part-6-playback` | 001 + 002 | Session A is stuck at minute 35. |
| `checkpoint/part-6-marker` | 001 + 003 | Session B is stuck at minute 35. |
| `checkpoint/part-6-tracking` | 001–003 integrated | Tracking isn't accepted by minute 41. Demo this checkpoint instead. |
| `checkpoint/part-6-iss-bonus` | 001–004 | Starting the ISS extension later, or a facilitator demo. The live-feed card has no checkpoint. |

Use a checkpoint in a separate checkout if needed to preserve unfinished edits. Reapply the team's role setup if it isn't on the checkpoint.

## Before the workshop

The repository has no app code: `main` holds the docs, `.github/copilot-instructions.md` (target stack, layout and loop rules), an empty `FEATURES.md` and the separate [`solution/`](../solution/README.md). Card 001 creates the app at the repository root.

- Each team forks or copies the repository and opens it in the Copilot App. Node.js 22.12+ and Git are installed.
- The network allows the npm registry (`npm install` in slice 1, and in every new worktree) and `firebasestorage.googleapis.com`. Without the Google file, the app uses its offline route.
- Playwright's Chromium is installed once per machine. It must match the Playwright version the app installs: have the agent run `npx playwright install chromium` after slice 1, or install it beforehand from the `solution/` folder.
- Stage the role-card files you plan to offer, and rehearse the `webapp-testing` skill in the Copilot App.
- The facilitator checks that `solution/` runs (`npm ci && npm run dev` in that folder) and can fetch the checkpoints.

`solution/` is a separate app. Agents can still read it; the repository instructions ask them not to use it unless the team asks.

## Facilitator rehearsal notes

See the [rehearsal log](rehearsal.md) for per-card review and browser results.

- `toBeVisible` doesn't prove a marker isn't covered by another one. Look at the screenshot, or use a trial click as in the marker checkpoint's QA test.
- Install dependencies in each new worktree: its `node_modules` directory is not shared with the main checkout.
- Part 4 builds the app from scratch in 13 minutes. That hasn't been rehearsed live; expect several teams to need `checkpoint/starter` or `checkpoint/after-part-4`.
- For 002, keep the position and clock checks in component tests until the control is mounted. Run `npm run build` at handoff as well as `npm test`; the test runner does not type-check the code.
- If trying QA, run `npm run test:e2e -- e2e/santa-marker.spec.ts` in the marker worktree before and after implementation. `npm test` doesn't run Playwright.
- At integration, compare against the pre-split commit as well as reviewing edits in the current session. Each branch can look correct in isolation while the wiring is still missing.
- Check the venue network reaches `firebasestorage.googleapis.com` before the event. If it doesn't, the app falls back after up to 5 seconds; facilitators can share `?route=offline` to skip the wait.
- The ISS demo is reachable with **Next stop**: the alert shows at the first stop after the start (about 890 km) and clears at the next. It is an optional extension outside the 45 minutes.
