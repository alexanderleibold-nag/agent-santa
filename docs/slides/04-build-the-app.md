# Part 4: Build the app and show Santa's route

**Minutes 13–26 · one session · card [001](../../tutorial/requirements/001-santa-route.md)**

## Slide 1: One requirement, split on purpose

- **Start from docs only:** the instructions name the stack and layout; the agent creates the app.
- **Plan first:** card 001 is too big for one go. Ask Plan mode for slices and approve them.
- **Three slices:** app skeleton with an offline map → route source with offline fallback → route list and markers.
- **Loop per slice:** analyse → develop → `npm test` and `npm run build` → `/review` → browser check → accept.

> Speaker notes:
>
> Your repository has no code yet, only the cards and the instructions. Open one session, paste the starter prompt from card 001, and stay in Plan mode until you've agreed on the slices. Then let the agent build one slice at a time and run the loop on each: tests and build, then `/review`, then a browser check once there's a page. Small accepted slices beat one big diff you can't review in time.

---

## Slide 2: Where the data comes from, and how you finish

- **Google's route file is a 2019 snapshot**, not live. Read only id, city, arrival and coordinates.
- **Never blocked:** any network or data problem falls back to the built-in route; `?route=offline` skips the network.
- **Tests never use the network:** use a synthetic response in Google's shape.
- **Finish:** record evidence in `FEATURES.md`. The agent commits and may open a pull request; a team member merges.
- **Behind?** Minute 20: fetch `checkpoint/starter`. Minute 26: fetch `checkpoint/after-part-4`.

> Speaker notes:
>
> The route comes from a file Google's Santa Tracker uses. It's from 2019 and its terms aren't published, so we fetch it at runtime and never copy it into the repo. If the venue network blocks it, the app shows the offline route; record that, it still counts. At the end, write down what you checked in FEATURES.md. Let the agent commit and open a pull request, then have one person review and merge it. Both parallel sessions in Part 6 start from that merged state.

Sources: [card 001](../../tutorial/requirements/001-santa-route.md), [tutorial guide](../../tutorial/README.md), [repository instructions](../../.github/copilot-instructions.md).
