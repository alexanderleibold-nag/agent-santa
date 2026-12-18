# Where's Santa? Tutorial overview

## Slide 1: What we'll build

- **Goal:** a small web app that shows where Santa is on his route.
- **From scratch:** your fork has instructions, roles and one sample card. Your agents build a Node, React and Vite app; your team decides the rest.
- **Real route, not live:** Santa's stops come from Google Santa Tracker's 2019 route file, with an offline fallback. A demo clock keeps results predictable.
- **Ship like a team:** agents commit and may open pull requests; a team member reviews and merges.

> Speaker notes:
>
> For the rest of the workshop, your team builds Where's Santa?, a small map app. There's no starter code: you start with short instructions, the role cards and sample card 000, and I hand out the next cards. The stack is Node, React and Vite; the map library, tests and layout are your team's call. The app loads Santa's real 2019 route from Google's Santa Tracker file. That's a snapshot, not live tracking. If the network or the file fails, the app falls back to a built-in route, so nobody is blocked. A demo clock moves Santa, so we don't need to wait for December 24. Agents may commit and open pull requests, but a person on your team does the final review and merge. You won't write the app by hand. You'll give agents clear requirements, steer them, and decide whether the result is good enough.

---

## Slide 2: The play-agent loop, without the overhead

- **Analyse:** check completeness, testability and conflicts; use Plan mode to split oversized work.
- **Develop and test:** steer the default agent as an experienced engineer; run `npm test`.
- **Senior review and browser check:** use `/review`, then launch and check with `webapp-testing`.
- **Human decision:** accept with evidence in `FEATURES.md` and merge, or redirect and check again.

> Speaker notes:
>
> Start by asking whether the card is complete, testable, and consistent with what we've accepted. A small card needs only a quick read-back. If it's too big, use Plan mode to propose smaller pieces. Then ask the default agent to work like an experienced engineer: stay in scope and test the change. Open Changes, ask for a senior code review with `/review`, and have the webapp-testing skill launch the app and exercise the card. Your team looks at the evidence and either records accepted behavior in FEATURES.md or explains what needs to change.

---

## Slide 3: How the parts build on each other

- **Part 4 (13 min):** one session runs sample card 000 (the app with its title), then card 001 shows the route; split it in Plan mode.
- **Part 5 (2 min):** copy in a designer, test engineer, or gitmoji convention before splitting the work.
- **Part 6 (13 min):** track Santa live on the map: build playback and the moving marker in parallel, then merge, integrate and verify.
- **Later:** optional extensions (live Santa feed, staged ISS alert) after the workshop.
- **Rules:** stay within your agreed area, keep results repeatable, check before accepting. Behind? Ask for the checkpoint.

> Speaker notes:
>
> First, one session runs the sample card: an app that just says Where's Santa?. It's small, so you see the whole loop once, and it's the template for every other card. Then card 001 shows Santa's route from start to finish. It's too big for one go on purpose, so split it in Plan mode. Then pick a role and put it to work before the split. Use a designer to plan the marker, a QA engineer to write a test first, or gitmoji guidance for the branch commits. Next, one worktree builds playback and the other draws the marker. Bring them together and check that advancing the clock moves Santa and updates the label. The live feed and ISS extensions are for after the workshop. Stay within your agreed area, keep results repeatable, and don't accept without evidence. If you're behind, I'll give you the checkpoint.

Sources: [presenter guide](../README.md), [sample card 000](../../requirements/000-where-is-santa.md), [how we work on a card](../../requirements/README.md), [requirement cards](../requirements/), [role cards](../../roles/), [workshop proposal](../workshop-proposal.md).
