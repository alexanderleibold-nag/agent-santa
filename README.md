# agent-santa
Team workshop for learning the GitHub Copilot app by building a Santa tracker

[Tutorial guide](tutorial/README.md) · [Workshop proposal](docs/workshop-proposal.md)

Fork or copy this repo for your team. `main` contains the starter; the worked
solution lives on the [checkpoint branches](tutorial/README.md#fallback-checkpoints).

Use Node.js 22.12+ (or a newer supported LTS release):

```sh
npm ci
npm run dev
```

The map uses bundled Natural Earth data from [world-atlas](https://github.com/topojson/world-atlas).
No map key or live service is required. An [optional card](tutorial/requirements/optional-live-feed.md)
adds the public n8n Santa feed as an opt-in live mode; fixtures stay the default.
