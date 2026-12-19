---
name: site-deepseek-flash
description: Start here when you are DeepSeek V4.1 Flash (for example in Freebuff) working on the Civ13 website - which jobs to take or hand back, a separate worktree, how to load the other skills, the checks and the PR handoff. Use at the start of every website task run on that model.
---

# Working on the website as DeepSeek V4.1 Flash

The maintainer uses DeepSeek V4.1 Flash for small website jobs; Claude
reviews and merges its pull requests. [AGENTS.md](../../../AGENTS.md) still
applies in full.

## Take it or hand it back

Take: adding a merged PR to an existing roadmap goal's evidence or
references, typo and wording fixes, broken links, small text updates.

Hand back, changing nothing, when the job needs: a new roadmap goal or a
completion or availability record, layout or styling changes (an art and UI
job), the architecture atlas, the Worker or its deployment, or dependency
changes. Say in two or three sentences what was asked, what you found and why
you stopped.

## Work in your own worktree

Never edit, switch branches or pull in the maintainer's checkout
(`D:\GitHub\civ13.github.io`). From Git Bash:

```bash
cd /d/GitHub/civ13.github.io
git fetch origin master
git worktree add -b deepseek/<short-topic> ../.worktrees/site-<short-topic> origin/master
```

Open that worktree as the project so `AGENTS.md` and `.agents/skills` load.

## Load the other skills

Your client may run a skill only as `/name`. Open and read in full the skill
the AGENTS.md table names for your job (usually
[roadmap-update](../roadmap-update/SKILL.md)) and always
[site-checks](../site-checks/SKILL.md).

## Rules that are easy to miss

- `_data/roadmap.json` must stay valid JSON; keep its two-space indentation
  and key order.
- Copy PR numbers, titles and merge SHAs from GitHub; never guess them.
- Never claim a check passed that you did not run; paste the last lines of
  its output into the PR. Use `py -3`, never bare `python`, on Windows.

## Hand off

Commit with a plain message ending in `Assisted-by: DeepSeek V4.1 Flash`,
push your `deepseek/<short-topic>` branch and open a PR whose body starts with
`Written with DeepSeek V4.1 Flash; needs review before merge.` Never merge,
approve or close a PR. Remove the worktree when done:
`git -C /d/GitHub/civ13.github.io worktree remove ../.worktrees/site-<short-topic>`.
