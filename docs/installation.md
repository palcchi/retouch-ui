# Install Retouch UI

Retouch UI includes a portable AI skill and separate implementation projects. Installing the skill gives an agent the design workflow; downloading a starter gives your application actual framework source. Choose the part you need.

## One command for your AI agent

Use Node.js 22.20 or later. Run this from your project:

```bash
npx skills add palcchi/retouch-ui --skill retouch-ui
```

The [Vercel Labs Skills CLI](https://github.com/vercel-labs/skills) asks which supported coding agents to install for. It installs the complete `skills/retouch-ui` directory, including relative references, assets, the optional source-audit helper, and notices. The skill does not require a particular model or paid AI service.

For a specific agent:

| Agent | Command |
|---|---|
| Codex | `npx skills add palcchi/retouch-ui --skill retouch-ui -a codex` |
| Claude Code | `npx skills add palcchi/retouch-ui --skill retouch-ui -a claude-code` |
| Cursor | `npx skills add palcchi/retouch-ui --skill retouch-ui -a cursor` |
| OpenCode | `npx skills add palcchi/retouch-ui --skill retouch-ui -a opencode` |
| Another supported agent | Use the interactive command and select the agent. |

Project scope is the default. Add `-g` if you want to install for all your projects. Add `-y` only when you intentionally want to accept the CLI’s selected options without prompts. Agent names and paths follow the [CLI’s compatibility reference](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

This is an installation through the public `skills` package. There is no claim that a separate `retouch-ui` npm package has been published.

## Use the installed skill

In an agent with skill invocation, ask for `retouch-ui` using that agent’s supported syntax. A portable prompt is:

> Read the installed Retouch UI SKILL.md and apply the relevant references to this interface. Keep our existing stack and product identity. Implement the requested behavior, complete its states, and verify mobile, keyboard, focus, and reduced motion. Report what you actually tested.

Include the audience, task, framework, existing design, and constraints. The skill adapts to your project. It does not force a bento board, mascot, glass effect, or the gallery’s monochrome style onto every product.

## Update or restore

```bash
npx skills list
npx skills check
npx skills update retouch-ui
```

The CLI records project installations in `skills-lock.json`. Keep it with the host project when you want a reproducible team setup, then restore it with:

```bash
npx skills install
```

See the [official command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for current options and scope handling.

## Manual installation

Download the [complete skill ZIP](https://palcchi.github.io/retouch-ui/downloads/retouch-ui-skill.zip) or copy [skills/retouch-ui](https://github.com/palcchi/retouch-ui/tree/main/skills/retouch-ui). Keep the complete folder together. Place it in your agent’s documented skill directory, preserving existing instructions.

For an agent without automatic discovery, store the folder in your project and explicitly ask the agent to read its `SKILL.md`. All references are relative to that file. Python is optional and used only by the narrow web source-audit helper; the main workflow does not depend on Python.

## Run a framework starter

Open the [framework collection](https://palcchi.github.io/retouch-ui/#/implementations), choose your target, and select **Inspect → Code → Project ZIP**. The archive contains the implementation, setup instructions, dependency declarations, and notices. Read that project’s README before running commands.

| Target | What you receive |
|---|---|
| React | A Vite + TypeScript project with actual React components. |
| Vue | A Vite + TypeScript project with Vue single-file components. |
| Svelte | A Vite + TypeScript project with Svelte components. |
| Next.js | An App Router project with explicit static-export routes. |
| Tailwind | A React + TypeScript + Tailwind CSS project; Tailwind supplies styling. |
| SwiftUI | Native Swift views, a Swift package showcase, tests, and Apple-tool setup. |
| React Native | An Expo project with native controls and its matching dependency family. |
| Flutter | Dart widgets, tests, and instructions for generating platform runners. |
| Jetpack Compose | An Android Gradle project with native composables and tests. |

Each target contains four patterns: theme system, adaptive collection, rich selection, and morphing composer. Native source must run in its platform tools. The website does not substitute a browser mock for native output. Check each project’s `VALIDATION.md` or manifest for the exact verification boundary.

## Credit and licensing

The skill and original source use the [Retouch UI Attribution License 1.0](../LICENSE). Keep copyright, license, and notice files with copied material. A public product using copied or adapted original Retouch UI material includes one readable linked **Built with Retouch UI** credit in a reachable footer, About, or Credits location. Packages and redistributed skills carry a documentation credit. Third-party dependency and asset terms remain separate.

When the skill materially contributes without copying original source, retain its single project acknowledgement in README or Credits documentation. This is a workflow convention; generic design techniques and independently authored output are not automatically relicensed.
