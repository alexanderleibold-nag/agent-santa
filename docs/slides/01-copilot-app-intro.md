# GitHub Copilot app: five-minute introduction

## Slide 1: What the Copilot app is for

- **A desktop app for directing agents:** start, steer, and review agent sessions.
- **One workflow:** issues, sessions, changes, pull requests, and CI checks.
- **Parallel work:** run sessions on this computer or in a GitHub-hosted cloud sandbox.
- **Projects (public preview):** coordinate work toward one goal, across one or more repositories.
- **Choice and repetition:** pick a model per session; save recurring tasks as automations.

> Speaker notes:
>
> In your IDE, Copilot works beside you while you write, run, and debug code. That's still the right place for focused editing. The Copilot app is for when your job shifts from typing every change to directing agents and reviewing their results.
>
> In one window, you can start a session from an issue, follow its progress, inspect the changes, and open a pull request. A session can run on your computer, with your local tools, or in a GitHub-hosted cloud sandbox. For a larger goal, a Project coordinates several sessions, even across repositories. You can choose the model for each task, and save repeated work as an automation that runs on demand or on a schedule. IDEs offer agent features too. The difference here is that agent work and the pull request lifecycle are the main view.

---

## Slide 2: Guide and equip Copilot

- **Custom agent = who:** your team could define an API reviewer to spot breaking changes. Select it with `/agent`.
- **Instructions:** standing guidance. Global: **Settings > Sessions > Instructions > App instructions**.
- **Repository instructions:** **Settings > Repositories >** repository **> Instructions**. Shared file: `.github/copilot-instructions.md`.
- **Skill = how:** your team could define a checklist for drafting release notes. **Tool = one action:** read a file.
- **MCP:** connects an agent to external tools and data. Manage skills and MCP in **Customize**.

> Speaker notes:
>
> Customization works best when each kind of guidance has a clear job. The agent is who does the work; a custom agent gives Copilot a specialist role. Instructions are rules that should apply without repeating them in every prompt. Use global instructions for personal preferences across sessions, and repository instructions for that codebase's conventions. Teams can also version repository guidance in `.github/copilot-instructions.md` for supported Copilot clients.
>
> A skill is a procedure Copilot loads when it is relevant, such as testing a change or drafting release notes. A tool is a concrete action, like reading a file or running a command. An MCP server isn't one action; it's a connection that adds tools and data from another service. Start simple, then add the customization that solves a specific problem.

---

## Slide 3: Parallel sessions in separate worktrees

- Choose **New worktree** when starting a session for a separate working copy.
- Each session works on its own branch, so edits stay isolated.
- Split work only where tasks have clear boundaries and few dependencies.
- Combine results deliberately, then check the combined result.

> Speaker notes:
>
> Parallel agents are useful only when they don't trip over each other. In the app, you can start a session in a new worktree. A Git worktree is a separate working copy of the same repository, and each session uses its own branch.
>
> That means one agent can change an API while another updates documentation, without editing the same files. Isolation isn't integration, though. Two individually correct branches can still conflict or make different assumptions. Agree on the boundary up front: a shared interface, the files each task owns, and the result each session should produce. When the work comes back, combine it deliberately, through a pull request or merge, and test the combined result. The app makes parallel work practical. Your task split determines whether it pays off.

---

## Slide 4: Review, verify, decide

- Open **Changes** and inspect the diff: what changed, and why?
- **`/review` is a built-in app slash command**, not a custom agent or skill. Type it to review the current session's changes.
- Run checks against the requirement, not just the agent's summary.
- Accept with evidence, or give specific feedback and check again.

> Speaker notes:
>
> An agent's summary is a claim, not evidence. When a session finishes, open Changes and read the diff. Look for unexpected edits as well as the ones you asked for.
>
> Type `/review` in the prompt box. That's the shortcut; what Copilot does is review this session's changes. Compare it with `/agent`, which selects a custom agent, or `/create-canvas`, which invokes a skill. The slash tells you how to ask, not what runs. For a security-focused review, use `/security-review`.
>
> Review findings aren't an acceptance decision. Run a test, build, or browser check against the requirement. If something is wrong, explain what you did, what you expected, and what happened. Check again after the fix. Your team decides whether the change is ready.

Sources: [GitHub Copilot documentation](https://docs.github.com/en/enterprise-cloud@latest/copilot), [Copilot app overview](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/copilot-surfaces/github-copilot-app), [app quickstart](https://docs.github.com/en/enterprise-cloud@latest/copilot/get-started/quickstart-copilot-app), [Copilot in IDEs](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/copilot-surfaces/copilot-in-ides), [Projects](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/working-with-projects), [agent sessions](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions), [model selection](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/choose-a-model), [automations](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/using-automations), [app customization](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/customize-github-copilot-app), [customization comparison](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/comparing-customizations), [instruction support](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/custom-instructions-support), [slash commands](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/slash-commands), [GitHub Copilot product page](https://github.com/features/copilot).
