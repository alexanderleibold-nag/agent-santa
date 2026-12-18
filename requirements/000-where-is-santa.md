# 000 — Create the Where's Santa? app

**Sample card and template · Part 4 · minutes 13–17 · one session**

## User need

As a visitor, I want to open a web app called **Where's Santa?**, so I know I'm in the right place before the map and route arrive.

## Starting state

- The repository has instructions, roles and requirement cards only; there is no app yet.
- The stack is Node.js 22.12+, React and Vite (see [`.github/copilot-instructions.md`](../.github/copilot-instructions.md)). Everything else is the team's decision.

**You may change:** everything at the repository root except `docs/`, `requirements/`, `roles/` and `solution/`.

## Acceptance criteria

1. One documented command starts the app locally, and the browser shows it on `localhost`.
2. The browser tab title and the page's main heading are both **Where's Santa?**.
3. At least one automated test checks the heading. The tests and a production build pass without network access.
4. `FEATURES.md` records the commands to start, test and build the app.

## Check

Run the loop: tests and build, `/review`, then `webapp-testing` to open the page and confirm criterion 2. Accept with evidence in `FEATURES.md`, or redirect with the expected and actual result. The agent commits; a team member reviews and merges.

## Starter prompt

> Analyse card `requirements/000-where-is-santa.md` for completeness, testability and conflicts with `FEATURES.md`; a short read-back is enough. Then create the app as an experienced software engineer, run the tests and build, and hand me the diff for senior review (`/review`) and the `webapp-testing` browser check. I'll accept with evidence in `FEATURES.md` or redirect.

## Use this card as a template

Copy this file to `requirements/NNN-short-name.md` and keep the headings:

- **User need:** who wants what, and why, in one sentence.
- **Starting state:** what already exists and what the team has decided.
- **You may change:** the area this session owns, so parallel sessions don't collide.
- **Acceptance criteria:** numbered, each checkable by running the app or a test.
- **Check:** how the team gathers evidence before accepting.
- **Starter prompt:** the first message for the session, following the loop.
