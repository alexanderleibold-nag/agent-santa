# Where's Santa?

A team workshop for learning the GitHub Copilot app. Your team builds a small web app that shows where Santa is on his Christmas route, with Node.js, React and Vite. Agents write the code; your team steers them and decides what is accepted.

## Start here

1. Fork or copy this repository for your team and open it in the Copilot App. You need Node.js 22.12+ and Git.
2. Read [`.github/copilot-instructions.md`](.github/copilot-instructions.md): the purpose and the rules every agent session follows.
3. Read [how we work on a card](requirements/README.md): the loop, checklists and rules.
4. Start with the sample card [000](requirements/000-where-is-santa.md). It creates the app with the **Where's Santa?** title and is the template for every other card. The presenter hands out the next cards.
5. Record accepted features and shared decisions in [`FEATURES.md`](FEATURES.md).

Agents may commit and open pull requests; a team member does the final review and merge.

## What's here

| Folder | For | Contents |
|---|---|---|
| [`requirements/`](requirements/README.md) | Teams | The loop, sample card 000 and the cards you are given |
| [`roles/`](roles/) | Teams | Prepared roles to add in Part 5: [UX/UI designer](roles/ux-ui-designer.md), [gitmoji commits](roles/gitmoji-commits.md), [QA/test engineer](roles/qa-test-engineer.md) |
| [`docs/`](docs/README.md) | Presenter | Guide, slides, requirement cards and workshop proposal |
| [`solution/`](solution/README.md) | Presenter | The worked app; it runs on its own. Don't use it during the workshop. |

Santa's route comes from [Google Santa Tracker's 2019 route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b), a static snapshot rather than live data, with an offline fallback. Its usage terms aren't published, so it is never stored here.
