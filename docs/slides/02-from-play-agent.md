# From play-agent to standard Copilot customizations

## Slide 1: What play-agent tried (minutes 5–7)

- **Goal:** turn a written requirement into a small React/TypeScript change.
- **Loop:** intake, implementation, checks, code review, browser review, human acceptance.
- **Custom roles:** an orchestrator, an analyst, a developer, and two reviewers.
- **Records:** requirement files, trace journals, and a `FEATURES.md` regression list.
- **Lesson:** keep the loop; drop the bespoke machinery around it.

> Speaker notes:
>
> Our earlier experiment, play-agent, asked: can Copilot follow a disciplined development loop? A requirement went to an analyst, then to a developer agent. Separate steps ran lint, tests, build, and a smoke check. A code reviewer and a browser-based UX reviewer then had to approve the same version before a person accepted it.
>
> It taught useful habits: write observable acceptance criteria, verify before approving, review changes independently, and keep a list of accepted behavior to protect against regressions. It also showed the cost. Most rules lived in a long instruction file and five custom agent profiles. The trace files were records written by agents, not proof that every step ran. A strict attempt budget and identity hashes added complexity. The README says the process wasn't independently enforced. So keep the loop, but use standard pieces wherever they exist.

---

## Slide 2: Replace custom pieces with standard ones (minutes 7–10)

| play-agent piece | Standard replacement |
|---|---|
| `loop-orchestrator` | App sessions or a Project, with a person directing the loop |
| `requirements-analyst` | Built-in **Plan** mode, or the published [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) |
| `frontend-junior-dev` | Default Copilot agent working as an experienced software engineer, plus short repository instructions |
| Test guidance | [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md), scoped to test files |
| `senior-code-reviewer` | Built-in `/review`; `/security-review` for security. Published [gem-reviewer](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/gem-reviewer.agent.md) is review-only but works as a subagent for `gem-orchestrator` |
| `business-ux-reviewer` | [Web app testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) for browser evidence |
| Agents' checklists (analysis, self-check, review, acceptance) | Short repository instructions plus [tutorial loop checklists](../../tutorial/README.md#loop-checklists) |
| Trace journal and attempt budget | Diff, checks, pull request, and human decision |

- Keep the requirement template and `FEATURES.md`.

> Speaker notes:
>
> Here's the replacement map. For coordination, use app sessions or a Project. A person still decides what moves forward. Start intake with a quick check for completeness, testability and conflicts. If the requirement is too large, use built-in Plan mode to split it. The published Plan agent is another option, but test it in the app first: it lists VS Code tools. Ask the default agent to implement as an experienced engineer following concise repository instructions.
>
> For specialized guidance, use published customizations from awesome-copilot. The Playwright instructions apply only to test files. The web app testing skill gathers browser evidence, such as screenshots and console errors. It doesn't write a committed test suite. For code review, use the built-in `/review` command. The published gem-reviewer agent never edits code, but it expects an orchestrator's handoff and returns JSON, so it isn't a direct replacement. The trace journal and attempt budget go away. Use the diff, real checks, the pull request, and a human acceptance decision instead.

---

## Slide 3: Why standard customizations

- **Less to maintain:** use built-in features and focused published files.
- **Easier to explain:** each customization has one clear job.
- **Easier to update:** replace a component without rewriting the whole loop.
- **Still review before adopting:** pin, read, test, and record attribution.

> Speaker notes:
>
> Standard customizations aren't automatically better. They are better here because they make the system smaller and easier to understand. An instruction file applies standing rules, a skill describes a procedure, and a slash command runs a built-in workflow. When one piece changes, you can update that piece instead of a large custom protocol.
>
> Published files still need the same care as any dependency. Pin the revision you tested, read what it tells the agent to do, try it in the app, and record attribution. For the hands-on part, we'll apply the same loop with these smaller building blocks.

Sources: local play-agent `README.md`, `.github/copilot-instructions.md`, `.github/agents/*.agent.md`, and `.github/templates/` (not published), [Awesome Copilot](https://awesome-copilot.github.com/), [github/awesome-copilot revision 66ba5f9](https://github.com/github/awesome-copilot/tree/66ba5f9707b703ba5e699f5361e29ec86040b580), [Copilot app slash commands](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/slash-commands), [agent sessions](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions), [Projects](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/working-with-projects).
