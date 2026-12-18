# Part 4: Build the app and show Santa's route

**Minutes 13–26 · one session · cards [000](../../requirements/000-where-is-santa.md) (13–17) and [001](../requirements/001-santa-route.md) (17–26)**

## Slide 1: A sample card, then one split on purpose

- **Sample card 000 (4 min):** create the app with the **Where's Santa?** title and run the whole loop once. It's also the template for your own cards.
- **Then card 001:** copy it into `requirements/`. It's too big for one go: ask Plan mode for slices and approve them.
- **Three slices:** world map → route source with offline fallback → route list and markers.
- **Your design:** Node, React and Vite are given; your team decides the map library, tests and layout.
- **Loop per slice:** analyse → develop → `npm test` and `npm run build` → `/review` → browser check → accept.

> Speaker notes:
>
> Your repository has no code yet. Open one session and paste the starter prompt from sample card 000. It only creates the app with its title, so you see analyse, develop, test, review, browser check and accept once, quickly. At minute 17, copy card 001 into your requirements folder, paste its prompt, and stay in Plan mode until you've agreed on the slices. Then let the agent build one slice at a time and run the loop on each: tests and build, then `/review`, then a browser check once there's a page. Small accepted slices beat one big diff you can't review in time.

---

## Slide 2: Where the data comes from, and how you finish

- **Google's route file is a 2019 snapshot**, not live. Read only id, city, arrival and coordinates.
- **Never blocked:** any network or data problem falls back to the built-in route; `?route=offline` skips the network.
- **Tests never use the network:** use a synthetic response in Google's shape.
- **Finish:** record evidence and the shared decisions Part 6 needs in `FEATURES.md`. The agent commits and may open a pull request; a team member merges.
- **Behind at minute 26?** Bring in `checkpoint/after-part-4`; the presenter guide has the command.

> Speaker notes:
>
> The route comes from a file Google's Santa Tracker uses. It's from 2019 and its terms aren't published, so we fetch it at runtime and never copy it into the repo. If the venue network blocks it, the app shows the offline route; record that, it still counts. At the end, write down what you checked in FEATURES.md. Let the agent commit and open a pull request, then have one person review and merge it. Both parallel sessions in Part 6 start from that merged state.

Sources: [sample card 000](../../requirements/000-where-is-santa.md), [card 001](../requirements/001-santa-route.md), [presenter guide](../README.md#fallback-checkpoints), [repository instructions](../../.github/copilot-instructions.md).
