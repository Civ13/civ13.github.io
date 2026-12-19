---
name: architecture-atlas
description: Work on the Civ13 UML architecture atlas - dated snapshots that must never be edited, the checker that pins downloads, re-tracing a new snapshot and matching the existing diagram style. Use for any change under architecture/ or public/architecture/.
---

# Architecture atlas

- Each dated folder in `public/architecture/` (for example `2026-10-20`,
  `2026-12-14`) is a snapshot of Civ13 at one commit. Never edit a published
  snapshot's diagrams, PDF or ZIP; a new trace goes in a new dated folder.
- `tools/check_architecture_atlas.py _site` pins each snapshot's PDF and ZIP
  by SHA-256 and counts its SVGs. When you build a new snapshot, add its
  hashes and count to the checker in the same PR.
- Diagrams are PlantUML. The re-trace scripts ship inside each snapshot's
  evidence ZIP; trace against an exact Civ13 commit and record it.
- New diagrams copy the skinparams of the matching October diagram so every
  snapshot looks the same; restyling beyond that is an art and UI job.
- Reports must not describe hidden game systems (including magic), even where
  the code shows them.
- Run `site-checks`, including the atlas checker, before pushing.
