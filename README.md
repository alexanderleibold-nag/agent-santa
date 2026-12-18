# agent-santa
Team workshop for learning the GitHub Copilot app by building a Santa tracker

[Tutorial guide](tutorial/README.md) · [Workshop proposal](docs/workshop-proposal.md) · [Slides](docs/slides/)

Fork or copy this repo for your team. It contains docs and instructions only: your agents build
the app at the repository root, starting with [card 001](tutorial/requirements/001-santa-route.md),
following [`.github/copilot-instructions.md`](.github/copilot-instructions.md). Agents may commit and
open pull requests; a team member does the final review and merge.

- The complete worked app is in [`solution/`](solution/README.md) and runs on its own (`cd solution && npm ci && npm run dev`).
- Step-by-step states are on the [checkpoint branches](tutorial/README.md#fallback-checkpoints), for teams that fall behind.

The app draws an offline world map from bundled [world-atlas](https://github.com/topojson/world-atlas) data; no map key is
required. Santa's route is loaded at runtime from
[Google Santa Tracker's 2019 route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b)
(a static snapshot, not live; usage terms unpublished, so it isn't stored here), with a built-in offline route as fallback.
Optional extensions for after the workshop: a [live Santa feed](tutorial/requirements/optional-live-feed.md) and a staged [ISS close pass](tutorial/requirements/004-iss-close-pass.md).
