# Workshop instructions

These rules apply to every session. They adapt the play-agent checklists; the [loop checklists](../requirements/README.md#loop-checklists) cover the human side.

## What we build

A small web app that shows where Santa is on his Christmas route, built with Node.js 22.12+, React and Vite. Everything else (architecture, libraries, file layout and tests) is the team's decision; record shared decisions in `FEATURES.md` so parallel sessions can follow them.

## Analyse before editing

- Read the assigned requirement card and `FEATURES.md` first. Stay within the area the card and team assign to this session.
- Before coding, report any gaps: vague wording, criteria you can't check by running the app, missing example data or edge cases (empty, very long, special characters), unstated non-functional needs, and conflicts with accepted features in `FEATURES.md`.
- If the card bundles several outcomes or is too big for the time box, propose a split and wait for the team.

## Develop

- Keep changes small and local. Follow the patterns the team has already chosen; check with the team before adding a dependency.
- Add or update tests for the behavior you changed. Tests never use the network: use local sample data or a recorded response.
- `solution/` is the presenter's worked solution. Don't read, copy or run it unless the team explicitly asks; build the app at the repository root.

## Self-check before handing over

- Run the project's tests and its production build (for example `npm test` and `npm run build`). A run with zero executed tests doesn't count as passing.
- For browser checks, start the dev server and use only `127.0.0.1`/`localhost`. Stop any server you started, also when something fails.
- Report the commands you ran and their actual results. Say "blocked" if a check couldn't run; never assume it passed.

## Review focus

When reviewing a change, check:

- **Correctness:** it meets each acceptance criterion; errors and edge cases are handled.
- **Scope:** only the card's agreed area changed; accepted behavior and shared decisions are preserved.
- **Network and data:** no new calls to external hosts beyond what the card asks for; no secrets or project data sent anywhere.
- **Security:** no unsafe HTML injection or unvalidated input reaching risky code.
- **Tests:** new logic has tests that would fail without the change.
- **Simplicity:** readable code, no dead code or leftover debug output.

Report findings with what you expected and what you found. Reviewers don't fix the code themselves.

## Team decisions

- Only the team accepts or redirects. Don't mark a card accepted or edit `FEATURES.md` without evidence and the team's go-ahead.
- You may commit checked work on the session's branch and open a pull request for it. Describe what changed and the checks you ran.
- Never merge into the team's main branch, approve your own pull request or force-push. A team member does the final review and merge.
