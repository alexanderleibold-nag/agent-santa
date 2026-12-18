# How we work on a card

Each requirement is a card in this folder. Start with the sample [000](000-where-is-santa.md), which is also the template; the presenter hands out the next cards during the workshop. Copy each one here (for example `requirements/001-santa-route.md`) and paste its starter prompt into a session.

## The loop

Use the play-agent loop on every card, without retry counters or trace journals:

| Stage | What to use |
|---|---|
| Analyse | In [Interactive mode](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions#choosing-a-session-mode), check completeness, testability and conflicts with `FEATURES.md`. For a small card, a short read-back is enough. |
| Break down or split | If the card is too big, use built-in **Plan** mode to propose smaller acceptance slices; the team approves before coding. The published [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) is optional; rehearse it first because it lists VS Code tools. |
| Develop | Use the default agent in **Interactive** with short repository instructions. Ask it to work as an experienced software engineer: follow existing patterns, keep the diff focused, and preserve accepted behavior. |
| Test | Run the project's tests and build in the session terminal (for example `npm test` and `npm run build`). If the team writes Playwright tests, use the pinned [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md). |
| Senior code review | Inspect **Changes**, then invoke built-in [`/review`](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/slash-commands) in the session. Focus on correctness, regressions, and missing tests. Review the final diff before committing it. |
| Launch and check | Ask the pinned [webapp-testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) to start the app if needed and run the card's browser steps. Capture what happened; it doesn't replace the automated tests. Card 002's unmounted control gets its browser check after integration. |
| Human accept, merge or redirect | Compare **Changes**, test output and browser evidence against the card. Only then record accepted behavior in `FEATURES.md`; otherwise give the expected and actual result and check again after a fix. The agent commits and may open a pull request; a team member does the final review and merge. |

Paste the card's starter prompt for the first stages, then invoke `/review` and request the browser check yourself. If a check is blocked, don't mark it as passed. For the parallel cards, branch commits make changes available for integration; acceptance and `FEATURES.md` updates wait for the integrated check.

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
- [ ] New logic has tests that would fail without the change; the tests and build pass.
- [ ] The code is simple to read, with no leftover debug code.

**Accept** (in the browser, after `webapp-testing`):

- [ ] Walk through each acceptance criterion and note PASS, FAIL or BLOCKED, with what you expected and saw.
- [ ] Re-check every feature already in `FEATURES.md` still works. A broken accepted feature blocks acceptance.
- [ ] Use only the local app (`127.0.0.1`), and stop servers you started.
- [ ] Record the evidence in `FEATURES.md`, or redirect the agent with the expected and actual result.

`FEATURES.md` entry format:

```markdown
## 001 — Show Santa's route
- Card: requirements/001-santa-route.md
- Check: <steps you ran, e.g. npm test; compared list and map with the source line; tried ?route=offline>
- Evidence: <test result, screenshot or notes>
- Accepted by: <names>, <date>
```

## Rules of the game

- Change only the area the card and your team assign. After 001, the shared position representation and offline route stay unchanged.
- Results must be repeatable: time comes from the demo times the cards define, not today's date. Route data is Google's 2019 snapshot or the offline fallback, as card 001 asks.
- Tests never use the network: use the offline route or a recorded response.
- The team makes its own design choices (map library, tests, layout) and records the ones others depend on in `FEATURES.md`.
- Accept only with evidence. The agent's summary is not evidence.
- Agents commit and may open pull requests. Only a team member merges.
- Behind schedule? Ask the presenter for the next part's checkpoint. Finishing the loop matters more than finishing every feature.

