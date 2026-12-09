# Using Baft UI with coding agents

[فارسی](agent-skill.fa.md) · English

**Use a skill, not an MCP server**, to build with Baft UI or migrate an existing interface. The skill shows your agent how to find components, check APIs against your project's pinned Baft source, and make changes without breaking existing behavior. MCP would be useful if agents without source access needed a remote tool to search a shared catalog.

## 1. Install the skill

Use a [Baft UI checkout](https://github.com/Mahdi7ab/baft-ui) that contains both `.agents/skills/baft-ui/` and `scripts/install-agent-skill.mjs`. If the revision is not on the remote, use a local checkout or one provided by your team. The Baft repository itself already has the skill in its project directory; no installation is needed there.

From the root of the Baft checkout, run **one** of these commands with Node 24. Replace the example path with your project's directory. You do not need to run `npm ci` to install the skill.

```sh
# Codex: install for one project; commit the skill directory to share it with your team
node scripts/install-agent-skill.mjs --project "../my-app"

# Codex: install for your user account across projects
node scripts/install-agent-skill.mjs --user

# Another client: install into its skills directory (Claude Code shown here)
node scripts/install-agent-skill.mjs --skills-dir "../my-app/.claude/skills"
```

The Codex commands install to the project's `.agents/skills/baft-ui/` or your home directory's `~/.agents/skills/baft-ui/`, respectively. Pick one scope; you do not need both for the same project. Invoke `$baft-ui` in Codex. If it is not listed, open Codex from the project root or restart it. In Claude Code, invoke `/baft-ui`.

See [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) and [Claude Code skill locations](https://code.claude.com/docs/en/skills#choose-where-skills-load).

Without Node, copy the [entire `baft-ui` skill folder](../.agents/skills/baft-ui/) into your agent's skills directory. Keep `references/` alongside `SKILL.md`. If your agent does not support skills, give it the path to `SKILL.md` and ask it to read the relevant reference. The installer does not overwrite an existing copy. To update, review and back up any local edits, move the old folder aside, then reinstall.

## 2. Make the Baft source available to your app

**Installing the skill does not install Baft UI components or app dependencies.** Baft UI is not published as an npm package. If your project already uses Baft, keep its existing source and revision. Otherwise, pin an approved, compatible revision somewhere your agent and build tools can read it, such as `vendor/baft-ui/`. Preserve the source layout so shared code and font imports still resolve. Check the adapter compatibility notes in the [README](../README.md) at the pinned revision, not the version of the hosted demo.

If your team uses Git submodules, run these commands from the **consumer project** root. Replace `BAFT_COMMIT_OR_TAG` with a commit or tag accessible to your team and CI:

```sh
git submodule add https://github.com/Mahdi7ab/baft-ui.git vendor/baft-ui
git -C vendor/baft-ui checkout --detach BAFT_COMMIT_OR_TAG
git add .gitmodules vendor/baft-ui
```

After cloning, teammates and CI can get the pinned revision with `git submodule update --init --recursive`. If that revision also contains the skill installer, you can install the project-scoped skill with `node vendor/baft-ui/scripts/install-agent-skill.mjs --project .`.

| Framework | Public source entry | Quick-start example |
| --- | --- | --- |
| Angular | `angular/index.ts` | [Standalone order alerts form](../examples/angular-order-alerts.component.ts) |
| React | `react/index.tsx` | [Order form](../examples/first-order-form.tsx) |
| Vue 3 | `vue/index.ts` | [Order search form](../examples/vue-order-search.vue) |

Adapt the imports and CSS paths to your project. The [integration reference](../.agents/skills/baft-ui/references/integration.md) covers stylesheet order, themes, text direction, and finding components and examples. Build with one Baft component in your existing toolchain before migrating a larger surface.

For Angular, start with the [Angular skill reference](../.agents/skills/baft-ui/references/angular.md) for standalone imports, forms, and host verification.

## Example prompts

**Refactor an existing view**

> `$baft-ui` Replace only the orders table with Baft Data Grid. The source is at `vendor/baft-ui`. Preserve server-side filtering and pagination, row selection, and action permissions. Cover the existing behavior with tests before replacing the table.

**Build a new feature**

> `$baft-ui` Build an RTL order-entry page in this project's current framework. Use Baft fields and notifications, connect to the existing order service, and test field validation, submission in progress, and success. Do not upgrade dependencies or change frameworks.

**Extend Baft itself**

> `$baft-ui` In the Baft repository, make the Capacity Meter display missing values consistently. Check the React, Angular, and Vue implementations and examples, and add tests for the new behavior.
