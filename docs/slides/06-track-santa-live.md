# Part 6: Track Santa live

**Minutes 28–41 · two worktree sessions, then one checkout · cards [002](../requirements/002-route-playback.md), [003](../requirements/003-santa-marker.md), [integrate](../requirements/integrate-002-003.md)**

## Slide 1: Two sessions in parallel (28–35)

- **Session A, card 002:** a demo clock that steps through the route stops, with a **Next stop** control.
- **Session B, card 003:** one Santa marker and label on the map, drawn so the stop beneath stays visible.
- **Both start from the merged Part 4 state** with **New worktree**, and both use the position representation your team recorded in `FEATURES.md`. Don't change it.
- **Each agent commits on its own branch** and may open a pull request. Nothing combines until a person merges.

> Speaker notes:
>
> Start two sessions with New worktree from your merged main branch. Each one works on its own copy of the files, so they can't trip over each other, but that also means neither sees the other's work. They agree only through the decisions you recorded in card 001, so agree who changes which files before you start. Run the loop in each session, and let each agent commit on its branch.

---

## Slide 2: Merge, integrate and verify (35–41)

- **A team member merges** both branches, or their pull requests, into one checkout.
- **Wire it up:** the clock's position drives the marker; playback starts once the route has loaded.
- **Browser check:** Next stop moves Santa and the label without a reload, every route marker stays visible, and the button is disabled at the end.
- **Accept 002 and 003 together** in `FEATURES.md`. Behind? Use `checkpoint/part-6-tracking`.

> Speaker notes:
>
> At minute 35 one person merges both branches. Expect a small conflict in FEATURES.md, and remember that two green branches don't prove the wiring works. Ask the agent to connect the clock to the marker, run `/review` on the combined change, and do the browser check yourself. Then record both cards with evidence. What's left for the demo is one moving marker and one story about a decision your team made.

Sources: [cards 002, 003 and integrate](../requirements/), [presenter guide](../README.md#part-by-part).
