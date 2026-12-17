# Role card: gitmoji commits

**Type:** repository instruction, optionally with a skill. **Not an agent:** this is a convention every session should follow, not a specialist who does the work.

## Why add it

play-agent tracked progress in trace journals. Here the history lives in Git. A [gitmoji](https://gitmoji.dev/) prefix shows each commit's intent at a glance, such as a feature, fix or test.

## Start from

**1. Repository instruction (standing rule).** Add this to `.github/copilot-instructions.md`:

```markdown
## Commit messages

- Use gitmoji: start each commit message with one emoji for its intent, then a short imperative summary.
  Examples: `✨ show ISS marker`, `🐛 clear close-pass alert after the pass`, `✅ add close-pass acceptance test`.
- One intent per commit. Suggest a message; only commit when asked.
```

**2. Optional skill (procedure on request).** Copy the published [gitmoji skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/gitmoji/SKILL.md) (awesome-copilot, pinned, MIT licence) and its `references/` folder to `.github/skills/gitmoji/`. It picks an emoji for a diff and writes the message, but never runs `git`. Keep the attribution.

Out of scope: the published [Gitmoji Setup agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/gitmoji-setup.agent.md) installs Git hooks or commit linting. Don't install tooling during the lab.

## Prepare in Part 5, use in Part 6

1. Add the instruction to the shared starting branch so both worktrees pick it up. Commit message example: `🔧 add gitmoji commit convention`.
2. When each tracking branch is ready for integration, ask: "Suggest a commit message for these changes." Use the convention again for the integration commit.
3. Review the proposed message before committing; the convention doesn't change the acceptance criteria.
4. Run `git log --oneline`.

## What to observe

- Did the agent follow the convention without being reminded? Instructions guide; they don't guarantee.
- Does each emoji match the change's intent?
- Did small commits make the work easier to review than one large commit?
