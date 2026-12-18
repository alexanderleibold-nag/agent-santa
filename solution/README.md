# Where's Santa? Worked solution

This folder holds the complete worked solution for cards 001–004: the route overview, playback, the moving Santa marker, integration and the fictional ISS demo. It is a copy of the `checkpoint/part-6-iss-bonus` branch, without the workshop docs.

Participants build their own app at the repository root, which starts with docs and instructions only. Use this folder to compare your result, or as a facilitator demo. It has its own `package.json` and runs independently.

## Run it

Use Node.js 22.12+ (or a newer supported LTS release):

```sh
cd solution
npm ci
npm run dev        # http://127.0.0.1:5173/ (Vite picks the next free port if it's taken)
```

- `npm run dev` loads Santa's route from Google Santa Tracker's 2019 route file. That needs network access. Open `/?route=offline` to use the built-in fictional route instead.
- Click **Next stop** once to see the staged close pass: "Close pass (fictional ISS demo): ISS is 890 km from Santa".

## Check it

```sh
npx playwright install chromium   # once per machine
npm test
npm run build
npm run test:e2e                  # serves on port 4174, so it doesn't clash with a team app on 4173
```

The tests never use the network. Browser tests serve a synthetic Google-shaped response from `e2e/google-route.ts`.

## Notes

- `FEATURES.md` records the accepted features and the rehearsal evidence.
- `.github/` shows the role setup used in the rehearsal: the QA agent and the gitmoji rule. Copilot reads customizations from the repository root, not from this folder, so it has no effect here. Copy it to the root to use it.
- The step-by-step states are on the [checkpoint branches](../tutorial/README.md#fallback-checkpoints).
