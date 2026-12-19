---
name: roadmap-update
description: Update the public Civ13 roadmap (_data/roadmap.json) after Civ13, wiki or launcher merges - picking the goal, evidence versus references, status, completion and availability fields, wording, and the roadmap tests. Use when a merged PR touches a roadmap topic or a goal needs adding or changing.
---

# Updating the roadmap

`_data/roadmap.json` holds `schema_version` and a list of `milestones`.
`/roadmap.html` renders it; README "Player roadmap" is the full contract.

## Fields of a milestone

- `id` (kebab-case, never changed once published), `title`, `summary`.
- `status`: `planned`, `in_progress` or `completed`.
- `evidence`: PRs the refresh workflow tracks. Each entry has `repository`
  (`Civ13/Civ13`, `Civ13/civ13-wiki`, ...), `number`, `role`
  (`implementation`, or `prerequisite`, which never advances a goal) and
  `label`. The refresh workflow fills `state` and `merge_sha`; copy them from
  the merged PR when you add one by hand.
- `references`: historical and wiki PR links with `repository`, `number` and
  `label`. They are shown but never queried and never change completion.
- `completion` (optional): `acceptance_verified`, `basis` and
  `required_prs` (`"Civ13/Civ13#123"`). Each required PR must also be an
  `implementation` evidence entry and cover the whole goal. Only the
  maintainer decides a goal's acceptance; do not set this on your own.
- `availability`, `availability_note`, `availability_evidence`: a record of
  checked availability on the live server. Never write one from a merge alone.

## Steps

1. Find the goal the merged PR belongs to (search titles and summaries). If
   none fits, add a goal only when the maintainer asked for it.
2. Add the PR to `evidence` (it delivers part of the goal) or `references`
   (wiki pages, follow-ups, history). There are no caps on goals, evidence or
   references; never merge or drop entries to save space.
3. Update `summary` only when the player-visible scope changed. Write for
   players: what they can do, in plain words, with no PR numbers, version
   banners or hidden systems.
4. Run `node --test tools/test_roadmap.cjs`, then build and run
   `node tools/check_roadmap.cjs _site` (see `site-checks`).
5. PR title `Roadmap: <topic> (#<PR numbers>)`. Merge with a merge commit.
