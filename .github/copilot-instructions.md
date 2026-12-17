# Workshop instructions

These rules apply to every session. They adapt the play-agent checklists; the [tutorial loop checklists](../tutorial/README.md#loop-checklists) cover the human side.

## Analyse before editing

- Read the assigned requirement card and `FEATURES.md` first. Stay within the card's owned files.
- Before coding, report any gaps: vague wording, criteria you can't check by running the app, missing example data or edge cases (empty, very long, special characters), unstated non-functional needs, and conflicts with accepted features in `FEATURES.md`.
- If the card bundles several outcomes or is too big for the time box, propose a split and wait for the team.

## Develop

- Keep changes small, typed and local. Follow existing patterns; no new dependencies unless the card asks for them.
- Use the demo clock, never the system clock. Get route data only via `useRoute()`.
- Add or update tests for the behavior you changed. Tests never use the network: use `src/data/route.ts` in unit tests and `e2e/google-route.ts` in browser tests.
- `solution/` is the facilitator's worked solution. Don't read or copy from it unless the team explicitly asks.

## Self-check before handing over

- Run `npm test` and `npm run build`. `npm test` doesn't type-check, so the build must pass too. A run with zero executed tests doesn't count as passing.
- For browser checks, run `npm run test:e2e` or start `npm run dev` and use only `127.0.0.1`/`localhost`. Stop any server you started, also when something fails.
- Report the commands you ran and their actual results. Say "blocked" if a check couldn't run; never assume it passed.

## Review focus

When reviewing a change, check:

- **Correctness:** it meets each acceptance criterion; errors and edge cases are handled.
- **Scope:** only the card's owned files changed; accepted behavior is preserved.
- **Network and data:** no new calls to external hosts beyond what the card asks for; no secrets or project data sent anywhere.
- **Security:** no unsafe HTML injection or unvalidated input reaching risky code.
- **Tests:** new logic has tests that would fail without the change.
- **Simplicity:** readable code, no dead code or leftover debug output.

Report findings with what you expected and what you found. Reviewers don't fix the code themselves.

## Team decisions

- Only the team accepts or redirects. Don't mark a card accepted or edit `FEATURES.md` without evidence and the team's go-ahead.
- Don't commit, push or open a pull request unless the team asks.
