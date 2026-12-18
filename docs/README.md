# Where's Santa? Presenter guide

Everything in `docs/` is for the presenter: this guide, the [slides](slides/), the [requirement cards](requirements/) you hand out, the [workshop proposal](workshop-proposal.md) and the [rehearsal log](rehearsal.md). Participants start from the repository root: the [README](../README.md), the [sample card 000](../requirements/000-where-is-santa.md), the [roles](../roles/) and [`.github/copilot-instructions.md`](../.github/copilot-instructions.md). The worked app is in [`solution/`](../solution/README.md).

**Handing out cards:** when a part starts, show the card and have each team copy it into their `requirements/` folder (for example `cp docs/requirements/001-santa-route.md requirements/`), so the agent works from the team's own cards, like play-agent's numbered briefs.

## Timing

| Minutes | Part | What happens | Material |
|---|---|---|---|
| 0–5 | 1 | GitHub Copilot app introduction | [slides](slides/01-copilot-app-intro.md) |
| 5–10 | 2 | From play-agent to standard customizations | [slides](slides/02-from-play-agent.md) |
| 10–13 | 3 | Tutorial overview | [slides](slides/03-tutorial-overview.md) |
| 13–26 | 4 | Build the app: sample card 000 (13–17), then show Santa's route, split in Plan mode (17–26) | [slides](slides/04-build-the-app.md), [000](../requirements/000-where-is-santa.md), [001](requirements/001-santa-route.md) |
| 26–28 | 5 | Add a role for the tracking work | [slides](slides/05-add-a-role.md), [role cards](../roles/) |
| 28–41 | 6 | Track Santa live: route playback and moving marker in parallel (28–35), then integrate and verify (35–41) | [slides](slides/06-track-santa-live.md), [002](requirements/002-route-playback.md), [003](requirements/003-santa-marker.md), [integrate](requirements/integrate-002-003.md) |
| 41–45 | — | Demo and debrief | — |

Optional extensions, after the workshop or in a longer session: the [live Santa feed](requirements/optional-live-feed.md) or the [ISS close pass](requirements/004-iss-close-pass.md).

## Loop and rules

Teams follow the loop, checklists and rules in [requirements/README.md](../requirements/README.md). Show them in Part 3 and point back to them when a team skips evidence.

## Part by part

**Part 4: build the app and show the route.** One session. Start with the sample card [000](../requirements/000-where-is-santa.md): it creates the app with the **Where's Santa?** title, shows the loop end to end on something small, and is the template for the other cards. At minute 17, hand out card 001. It is deliberately too big: use Plan mode to split it into the map, the route source and the route overview, and accept each slice before the next. A team member merges the accepted work into the team's main branch, so the tracking sessions can start from it. Behind at minute 26? Bring in `checkpoint/after-part-4`.

**Part 5: add a role (2 minutes).** Pick one role card and copy its prepared file before starting the tracking sessions. There's no time to write a profile from scratch:

| Role card | Type | Changes when… |
|---|---|---|
| [UX/UI designer](../roles/ux-ui-designer.md) | Custom agent | Before code: the design note guides the look and text. |
| [Gitmoji commits](../roles/gitmoji-commits.md) | Repository instruction (+ optional skill) | At commit time: each commit's intent is visible in history. |
| [QA/test engineer](../roles/qa-test-engineer.md) | Custom agent | Before code: one acceptance test from a tracking card fails for the expected reason. |

Put the selected profile, instructions, or design note on the team's shared starting branch so both worktrees can see them. If QA provides a failing test, keep it with the session that owns that feature rather than breaking both worktrees' starting checks.

**Part 6: track Santa live.** Hand out 002, 003 and the integration card. Start two sessions with **New worktree** from that shared branch. Session A takes 002 (playback); Session B takes 003 (the map marker). Use the chosen role in the relevant session or at the integration handoff. Each agent commits on its own branch. At minute 35, a team member merges both branches into one checkout; then connect the clock to the map and follow the integration check.

**Optional extensions (after the workshop or in a longer session).** Pick one once tracking is accepted:

1. [Live Santa feed](requirements/optional-live-feed.md): an opt-in adapter for the public n8n feed showing Santa's live position and progress. The 001 route stays the default and fallback. The feed has no full route list, so the route stays as it is. It has no checkpoint and depends on the date and the network.
2. [ISS close pass (004)](requirements/004-iss-close-pass.md): fully offline and deterministic, with the `checkpoint/part-6-iss-bonus` solution. The close pass is staged by a **fictional** ISS track. Real ISS data at the 2019 arrival times comes no closer than 1,101.6 km (Hobart), so the card's optional real-data check reports the nearest approach instead of an alert.

Choose the ISS card if the network is uncertain or the date is before 24 December (the live feed is then static at the North Pole).

**Demo and debrief (41–45).** Show the moving marker. Name one piece of evidence and one decision your team made, including what the chosen role changed.

## Fallback checkpoints

Each team forks or copies the repository; GitHub's fork form copies only the default branch, so checkpoints are fetched from the original repository. A checkpoint brings in **app code only**: the command below keeps the team's `docs/`, `requirements/`, `roles/`, `solution/`, `FEATURES.md`, README and instructions, so nobody loses the current presenter material or their accepted decisions by switching branches. Commit or discard local changes first; the team's own app files are replaced by the checkpoint's.

```sh
git fetch https://github.com/davidpichot-nag/agent-santa.git checkpoint/after-part-4
git restore --source=FETCH_HEAD --staged --worktree -- . ':!docs' ':!requirements' ':!roles' ':!solution' ':!tutorial' ':!README.md' ':!FEATURES.md' ':!.github' ':!.gitignore'
git show FETCH_HEAD:FEATURES.md   # read the checkpoint's accepted entries
npm ci
git commit -m "Use checkpoint after-part-4"
```

Substitute the checkpoint you need. Checkpoints follow the worked solution's design choices (React with TypeScript, `d3-geo` map, Vitest and Playwright); a team that brings one in adopts them. The team's `FEATURES.md` is kept: copy in the checkpoint entries the team now relies on (shared decisions, commands, accepted cards) by hand and keep its own evidence. Checkpoint entries link to older card paths; drop or fix those links when copying.

| Branch | Contains | Use when |
|---|---|---|
| `checkpoint/after-part-4` | App with 001 accepted (includes the 000 title) | Part 4 isn't done by minute 26. |
| `checkpoint/part-6-playback` | + 002 | Session A is stuck at minute 35. |
| `checkpoint/part-6-marker` | + 003 | Session B is stuck at minute 35. |
| `checkpoint/part-6-tracking` | 001–003 integrated | Tracking isn't accepted by minute 41. Demo this instead. |
| `checkpoint/part-6-iss-bonus` | 001–004 | Starting the ISS extension later. The live-feed card has no checkpoint. |

Reapply the team's role setup if it isn't on the checkpoint. The full worked app is also in [`solution/`](../solution/README.md), which runs on its own.

## Before the workshop

The repository has no app code: `main` holds the presenter material in `docs/`, the participant start (README, sample card 000, roles, `.github/copilot-instructions.md` and an empty `FEATURES.md`) and the separate [`solution/`](../solution/README.md). Card 000 creates the app at the repository root.

- Each team forks or copies the repository and opens it in the Copilot App. Node.js 22.12+ and Git are installed.
- The network allows the npm registry (`npm install` in card 000, and in every new worktree) and `firebasestorage.googleapis.com`. Without the Google file, the app uses its offline route.
- If teams are likely to choose Playwright for browser tests, its browsers need a download per machine; check the network allows it. The `webapp-testing` skill also needs a browser.
- Stage the role-card files you plan to offer, and rehearse the `webapp-testing` skill in the Copilot App.
- Check that `solution/` runs (`npm ci && npm run dev` in that folder) and that the checkpoint command above works from a fresh fork.

`solution/` is a separate app. Agents can still read it; the repository instructions ask them not to use it unless the team asks.

## Presenter rehearsal notes

See the [rehearsal log](rehearsal.md) for per-card review and browser results.

- `toBeVisible` doesn't prove a marker isn't covered by another one. Look at the screenshot, or use a trial click as in the marker checkpoint's QA test.
- Install dependencies in each new worktree: its `node_modules` directory is not shared with the main checkout.
- Part 4 builds the app from scratch in 13 minutes (000 in 4, 001 in 9). That hasn't been rehearsed live; expect several teams to need `checkpoint/after-part-4`.
- For 002, keep the position and clock checks in component tests until the control is mounted. Run `npm run build` at handoff as well as `npm test`; the test runner does not type-check the code.
- If trying QA, run the QA browser test in the marker worktree before and after implementation; it should fail first, then pass.
- At integration, compare against the pre-split commit as well as reviewing edits in the current session. Each branch can look correct in isolation while the wiring is still missing.
- Check the venue network reaches `firebasestorage.googleapis.com` before the event. If it doesn't, the app falls back after up to 5 seconds; presenters can share `?route=offline` to skip the wait.
- The ISS demo is reachable with **Next stop**: the alert shows at the first stop after the start (about 890 km) and clears at the next. It is an optional extension outside the 45 minutes.
