# Workshop instructions

These rules apply to every session. They adapt the play-agent checklists; the [tutorial loop checklists](../tutorial/README.md#loop-checklists) cover the human side.

## Target app

The repository starts with docs only. Card 001 creates the app; later cards extend it. Keep this shape so parallel worktrees and the checkpoint branches line up:

- Node.js 22.12+, React, TypeScript and Vite at the repository root. Scripts: `dev` (`vite --host 127.0.0.1`), `test` (`vitest run`, jsdom and Testing Library), `build` (`tsc --noEmit && vite build`), `test:e2e` (Playwright, specs in `e2e/`).
- Offline world map: bundled `world-atlas` land data drawn with `d3-geo` and `topojson-client` in `src/map/WorldMap.tsx`, from a list of markers. No map keys, tiles or map services.
- Shared position contract in `src/contracts/position.ts`: `SantaPosition` with `stopId`, `name`, `lat`, `lon` and `at` (UTC milliseconds).
- Route data in `src/data/`: a small fictional offline route (`route.ts`, the fallback and test fixture), the Google route adapter and a `useRoute()` hook. Browser tests serve or block the Google file with a helper in `e2e/google-route.ts`.
- Features live in `src/features/<feature>/`, each with its tests.

## Analyse before editing

- Read the assigned requirement card and `FEATURES.md` first. Stay within the card's owned files.
- Before coding, report any gaps: vague wording, criteria you can't check by running the app, missing example data or edge cases (empty, very long, special characters), unstated non-functional needs, and conflicts with accepted features in `FEATURES.md`.
- If the card bundles several outcomes or is too big for the time box, propose a split and wait for the team.

## Develop

- Keep changes small, typed and local. Follow existing patterns; no new dependencies unless the card asks for them.
- Use the demo clock, never the system clock. Once card 001 exists, get route data only via `useRoute()`.
- Add or update tests for the behavior you changed. Tests never use the network: use the offline route in unit tests and serve or block the Google file in browser tests.
- `solution/` is the facilitator's worked solution. Don't read, copy or run it unless the team explicitly asks; build the app at the repository root.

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
- You may commit checked work on the session's branch and open a pull request for it. Describe what changed and the checks you ran.
- Never merge into the team's main branch, approve your own pull request or force-push. A team member does the final review and merge.
