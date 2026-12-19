# Civ13 website - Agent guide

This repository is the public civ13.github.io site: a Jekyll site with the
player roadmap (`_data/roadmap.json`, `/roadmap.html`), the architecture
atlas (`public/architecture/`), the community calendar, Player Help pages,
the map explorer and the separate public-services Worker (`workers/`). Read
[README.md](README.md) for each part before changing it.

## Every task

- Start with one sentence naming the task's scope, deliverable and stopping
  point.
- Everything here is public. Never add credentials, private server details,
  hostnames, player data or private conversations, and never mention hidden
  game systems such as magic.
- Merges into `master` use a merge commit, never squash; the roadmap refresh
  workflow and history depend on it. Merging needs the maintainer's OK.
- Run the checks in `site-checks` that cover what you touched, and list the
  exact commands and results in the PR.
- The Worker deploys separately with Wrangler; a merge here does not deploy
  it. Do not deploy anything without the maintainer's go-ahead.
- Keep existing formatting, use "-" instead of em dashes, and preserve
  unrelated work.

## Skills

Procedures live in `.agents/skills/<name>/SKILL.md`. Open the file by its
link when its trigger matches; some clients only run a skill as `/name`.

| Skill | Use when |
| --- | --- |
| [`site-deepseek-flash`](.agents/skills/site-deepseek-flash/SKILL.md) | You are DeepSeek V4.1 Flash (for example in Freebuff): read it at the start of every task |
| [`roadmap-update`](.agents/skills/roadmap-update/SKILL.md) | Adding or changing a roadmap goal, its evidence or references, after a Civ13 merge |
| [`architecture-atlas`](.agents/skills/architecture-atlas/SKILL.md) | Anything under `architecture/` or `public/architecture/` |
| [`site-checks`](.agents/skills/site-checks/SKILL.md) | Before pushing any change: the local build and which checks to run |
