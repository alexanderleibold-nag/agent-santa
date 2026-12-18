# Role card: UX/UI designer

**Type:** custom agent (a specialist role you select for a session).

## Why add it

play-agent's `business-ux-reviewer` judged the product **after** implementation. This designer works **before** implementation: it proposes how the Santa marker and label should look and read alongside the route and playback control.

## Start from

Add this draft as `.github/agents/ux-ui-designer.agent.md`:

```markdown
---
name: ux-ui-designer
description: Designs the look, states and wording of a feature before implementation. Writes a short design note; does not change application code.
tools: ["read", "search", "edit"]
---

You are a UX/UI designer working before implementation.

1. Read the requirement card, `FEATURES.md` and the current UI code.
2. Write `docs/design/<requirement-file-name>.md`, one screen long, with:
   - the user's goal in one sentence;
   - layout: where new elements appear and what they must not cover;
   - visual states, such as default, alert shown and alert cleared;
   - exact text for labels and alerts;
   - accessibility: contrast, never colour alone, screen-reader text;
   - open questions for the team.
3. Only create or edit files under `docs/design/`. Don't write application code.
4. If the requirement is unclear, ask instead of guessing.
```

The "only edit `docs/design/`" rule is an instruction, not an enforced restriction, because the agent has the `edit` tool. Check its diff.

**Published alternative:** [SE: UX Designer](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/se-ux-ui-designer.agent.md) (awesome-copilot, pinned). It produces user research, such as jobs-to-be-done and journey maps for design tools like Figma, and starts by asking about users. That's useful for discovery but too slow for a short lab, and its tool names come from VS Code. Use it for comparison, not for the lab.

## Prepare in Part 5, use in Part 6

1. In Part 5, copy the profile above to `.github/agents/ux-ui-designer.agent.md`, let the agent commit it, and have a team member merge it into the shared starting branch.
2. At the start of Session B, select **ux-ui-designer** in the agent picker (or `/agent`). Ask for a short design note for [003](../docs/requirements/003-santa-marker.md): marker, label, how to distinguish Santa from the route stops, and how Santa avoids covering the stop he's at. Approve it in a minute or two.
3. Switch to the default agent and implement `003` from the note. Check the design again after integration.

## What to observe

- Did the implementation follow the design note, or drift from it?
- Did the designer surface a question you would otherwise have missed, such as how to tell Santa from route stops without colour?
- Did it stay out of application code?
