# Agent portability

Retouch UI is a portable Agent Skill: `SKILL.md` plus relative references, assets, and an optional source-audit script. It has no runtime dependency on an AI provider, ChatGPT, MCP service, or a particular model. Host-specific metadata in `agents/` is optional and does not replace the main instructions.

## Install with the Skills CLI

From a project directory, with Node.js 22.20 or later:

```bash
npx skills add palcchi/retouch-ui --skill retouch-ui
```

Choose the supported coding agent when prompted. The CLI installs for the current project by default; `-g` selects global scope. Verified CLI names include `codex`, `claude-code`, `cursor`, and `opencode`:

```bash
npx skills add palcchi/retouch-ui --skill retouch-ui -a codex
npx skills add palcchi/retouch-ui --skill retouch-ui -a claude-code
npx skills add palcchi/retouch-ui --skill retouch-ui -a cursor
npx skills add palcchi/retouch-ui --skill retouch-ui -a opencode
npx skills list
npx skills update retouch-ui
```

These commands use the independently maintained [Vercel Labs Skills CLI](https://github.com/vercel-labs/skills), not a `retouch-ui` npm package. See its [commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) and [agent compatibility](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Agent support and installer prerequisites can change; check those sources before adding new agent names or paths.

The CLI records project installs in `skills-lock.json`. Commit that lock when appropriate for the host project; `npx skills install` restores it. Do not run a global install or replace existing agent configuration without the user’s intended scope.

## Manual installation

Download the [complete skill ZIP](https://palcchi.github.io/retouch-ui/downloads/retouch-ui-skill.zip), or copy the complete [skills/retouch-ui](https://github.com/palcchi/retouch-ui/tree/main/skills/retouch-ui) directory. Keep its structure intact:

- `SKILL.md`: entry point and reference routing.
- `references/`: targeted guidance, examples, platform and attribution contracts.
- `assets/`: adaptable tokens and motion helpers.
- `scripts/`: optional source-audit helper.
- `LICENSE` and `NOTICE`: terms for copied original material.
- `agents/`: optional host metadata.

Place the folder in the chosen agent’s documented skill location. For an agent without skill discovery, keep it in a project directory and explicitly ask that agent to read `retouch-ui/SKILL.md`. Link that instruction from the host’s supported instruction file if appropriate; do not overwrite existing instructions.

## Invocation

Use the host’s skill invocation mechanism where it exists. A tool-neutral prompt works anywhere that can read files:

> Read the installed Retouch UI SKILL.md and apply its relevant references to this task. Keep our existing stack and product identity. Implement the requested UI, complete its states, and verify the actual result. Report what you tested and any remaining limitation.

Give the actual audience, task, framework, repository, existing visual direction, constraints, and intended output. Resolve every bundled path relative to the installed skill, never a hardcoded author-machine path.

## Adapt tools without changing the goal

Use the host’s available file editor, terminal, browser, simulator, and test runner. Use the appropriate browser, simulator, or physical device for rendered verification. With no suitable renderer, visual QA remains unverified; with no native SDK, native compilation remains unverified. Provide the implemented source and exact next verification command without fabricating a successful run.

Use the optional Python web-source audit helper only when Python and supported web source are available. It skips Dart, Swift, Kotlin, and other unsupported formats; a zero-file result is not native validation. Its findings are review candidates, not rendered accessibility or performance results. The instructions remain usable without that helper.

Respect repository instructions, user scope, and host tool/permission rules. Do not invent credentials, force-install a new framework, create external accounts, send messages, or publish a product merely because the skill exists. Carry out actions already authorized by the user and keep changes reviewable.

## Portability check

A useful check installs the complete skill in an isolated project, confirms relative references resolve, invokes it on an ordinary task, and checks the resulting implementation and honest report. Confirm the installer does not drop required assets/scripts/notices. Test the current supported agent rather than claiming all models will behave identically.

When this skill materially contributes, retain its single project acknowledgement. When redistributing copied skill files or examples, preserve their license, notice, and required linked credit. These requirements are distinct from ownership of generic design ideas.
