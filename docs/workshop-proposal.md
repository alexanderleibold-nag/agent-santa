# Where’s Santa? A 45-minute GitHub Copilot App workshop

**Learning outcome:** Given a short requirement, a team can divide the work between two Copilot sessions, steer the agents, combine their changes, and decide whether the result meets the requirement. A moving Santa marker is the demo; the team's acceptance decision is the lesson.

## What to keep from play-agent

The `play-agent` README describes a loop from requirement to implementation, checks, review, and human acceptance. Keep the numbered Markdown briefs and the list of accepted behaviors (`FEATURES.md`). Leave out the custom loop orchestrator, retry accounting, and trace journals. Instead of asking one agent to run the whole factory, let participants operate one small version of it themselves.

Prepare a **separate Git-backed workshop repository** based on `play-agent`, not a Santa folder that still inherits the original orchestrator instructions. Leave the original example intact. Teams start from docs and repository instructions only; their agents build a Node.js, React and Vite app with a world map, and the team makes the remaining design decisions. Agents may commit and open pull requests; a team member does the final review and merge. Santa's route is loaded from Google Santa Tracker's static 2019 route file through a tested adapter, with a fictional offline fallback. No map keys, backend, or live data are needed for the core exercise.

## Live agenda

| Minutes | Activity | Observable result |
|---|---|---|
| 0–5 | **Part 1: Copilot app introduction** ([slides](slides/01-copilot-app-intro.md)). What the app is for; agents, instructions, skills, tools and MCP; parallel sessions on worktrees; review and verify. | Participants can explain why two agents can safely edit in parallel, but their results do not combine automatically. |
| 5–10 | **Part 2: From play-agent to standard customizations** ([slides](slides/02-from-play-agent.md)). The original requirement-to-acceptance loop, then an old-to-new mapping to built-in and published customizations. Stage the files before the event; don’t spend live time installing them. | Teams see which behavior comes from repository guidance and which requires an explicit request. |
| 10–13 | **Part 3: Tutorial overview** ([slides](slides/03-tutorial-overview.md)). The app goal, the requirement-card loop, how Parts 4–6 build on each other, and the rules. | Teams know what they must demonstrate, not just what to prompt. |
| 13–26 | **Part 4: Build the app and show Santa's route** ([slides](slides/04-build-the-app.md), [001](requirements/001-santa-route.md)). One session runs sample card [000](../requirements/000-where-is-santa.md) to create the app with its title (13–17), then card 001, split in Plan mode into map, route source and route overview (17–26). | The route and its source line match the loaded data, including the offline fallback; the team accepts it with evidence in `FEATURES.md` and a team member merges it. |
| 26–28 | **Part 5: Add a role for tracking** ([slides](slides/05-add-a-role.md), [role cards](../roles/)). Copy in one prepared role: UX/UI designer, gitmoji commit convention, or QA/test engineer. | The chosen role is merged before the sessions split. |
| 28–41 | **Part 6: Track Santa live: route playback and moving marker in parallel** ([slides](slides/06-track-santa-live.md), [002](requirements/002-route-playback.md), [003](requirements/003-santa-marker.md), [integrate](requirements/integrate-002-003.md)). Both sessions work in separate worktrees and commit on their branches (28–35); a team member merges them and the team integrates and verifies in one checkout (35–41). | Advancing the demo clock moves Santa and updates the label. A human accepts with evidence in `FEATURES.md` or redirects. |
| 41–45 | **Demo and debrief.** Show the moving marker, one piece of evidence, and one decision the human made that the agent could not infer. | Each team can repeat the workflow for a different feature. |

Optional extensions after the workshop or in a longer session: the [live Santa feed](requirements/optional-live-feed.md) or the [ISS close pass](requirements/004-iss-close-pass.md).

## Published customization shortlist

| Resource | Job in the workshop |
|---|---|
| [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) | Optional alternative to built-in Plan mode. Its profile lists VS Code tools; confirm it works in the target Copilot App before relying on it. |
| [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md) | Apply standing guidance to the acceptance test, not to the app generally. Demonstrate the file glob with `e2e/santa.spec.ts`. |
| [Web app testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) | Launch the app if needed and check the card in a real browser. This skill gathers evidence; it does not author the committed test suite. |

Pin the chosen upstream revisions and record attribution before distribution. Rehearse profile discovery, scoped instructions, and skill invocation in the actual App. Preinstall Node 22+, dependencies, browser tooling, and a working browser; provide a known-good integration checkpoint if agent latency consumes the lab.

## Tutorial cards

The [presenter guide](README.md) links the cards in workshop order. The presenter hands out the cards in `docs/requirements/`; teams start with sample card 000 in `requirements/`. Each card gives the user need, starting state, owned files, acceptance criteria, checkpoint, and a starter prompt.

| Card | Acceptance example |
|---|---|
| [000: Create the Where's Santa? app (sample and template)](../requirements/000-where-is-santa.md) | The app starts with one command; tab title and heading say **Where's Santa?**; a test checks the heading. |
| [001: Show Santa’s route](requirements/001-santa-route.md) | Show the start, end, and stops in between, both on the map and in an ordered list. The route comes from Google's 2019 route file (12-stop sample) through a tested adapter, with the offline fallback, and the page names its source. |
| [002: Route playback](requirements/002-route-playback.md) | A known demo time returns the expected stop. **Next stop** advances the clock and is disabled at the end. |
| [003: Santa marker](requirements/003-santa-marker.md) | Show Santa and the stop name for a supplied position. A new position updates the existing marker and label. |
| [Integrate and verify 002 + 003](requirements/integrate-002-003.md) | Connect the demo clock to the marker. Verify in the browser that both marker and label update, then record accepted behavior with evidence in `FEATURES.md`. |
| [Optional after the workshop: live Santa feed](requirements/optional-live-feed.md) | Opt-in adapter for the documented n8n `/api/info` feed: live position, current and next stop, and progress. The feed has no full route list, so the 001 route and the ISS demo stay as they are and remain the default; tests never use the network. |
| [Optional after the workshop, 004: ISS close pass](requirements/004-iss-close-pass.md) | Show a fictional ISS track generated around the loaded route. As demo time advances, the alert appears within 1,000 km of Santa and clears beyond that. This is ground distance, not altitude or a physical collision. The close pass is staged: real ISS positions ([wheretheiss.at](https://wheretheiss.at/w/developer)) at the route's arrival times come no closer than 1,101.6 km (Hobart). No live data is required. |

Apply the [play-agent loop](../requirements/README.md#the-loop) to every card: analyse, split if needed, develop as an experienced engineer, test, get senior code review, launch and verify in a browser, then accept or redirect. In Part 5, choose one role to use in Part 6: [UX/UI designer](../roles/ux-ui-designer.md), [gitmoji commits](../roles/gitmoji-commits.md), or [QA/test engineer](../roles/qa-test-engineer.md).

## Authoring order

The slides, presenter guide, cards, repository instructions and worked solution are in the repository. Rehearse the workshop before running it with participants.

1. Keep `main` free of app code: presenter material in `docs/`; the participant start (README, sample card 000, roles, `.github/copilot-instructions.md` with Node, React, Vite, the app's purpose and the loop rules, and an empty `FEATURES.md`); and the separate worked app in [`solution/`](../solution/README.md).
2. Check the published [fallback checkpoint branches](README.md#fallback-checkpoints) with the restore command from a fresh fork, and stage the chosen role files before the event.
3. Rehearse from a fresh fork with a stopwatch, including building the app from scratch in Part 4 and two parallel sessions in Part 6. Part 4 is the biggest timing risk; if it runs over, bring in `checkpoint/after-part-4`.
