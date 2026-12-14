---
layout: page
title: "UML Atlas"
page_class: page-narrow
lead: Source-linked UML views, reports and downloadable evidence for the Civ13 codebase.
permalink: /architecture/
description: "Explore Civ13 architecture with 18 UML diagrams, source-linked reports and downloadable evidence."
image:
  path: /public/img/architecture-overview.png
  width: 1922
  height: 573
  alt: Civ13 architecture component overview
---

<p><strong>Re-traced · 14 December 2026</strong></p>

Explore the game's architecture through readable UML views, source-linked reports and a reproducible inventory. Everything on these pages describes [Civ13/Civ13 at c03394dcc22a](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135): the inventory and counts, the 18 UML diagrams and the audit, runtime and persistence reports, which were re-traced against that commit. The first trace, of [5bf351248de6](https://github.com/Civ13/Civ13/tree/5bf351248de6050876fe5b53f91209a970cc5668) from 20 October, is kept unchanged in the archive below. Neither describes the state of a deployed server or unmerged changes.

<div class="architecture-notice" role="note">
<strong>Coverage boundary:</strong> these are selected static architecture paths, not an exhaustive enumeration of all possible runtime paths. Dynamic dispatch, callbacks, external input and unbounded loops remain explicit limitations. No gameplay runtime or live server was tested for this audit.
</div>

[Read the audit]({{ '/architecture/audit/' | relative_url }}) · [Browse the diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Validation and limits]({{ '/architecture/validation/' | relative_url }})

<a href="{{ '/public/architecture/2026-12-14/diagrams/01-system-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/01-system-components.png' | relative_url }}" alt="Component overview: BYOND client, runtime scheduler, gameplay, lighting, persistence, region groups and external services" width="2382" height="660"></a>

Open the overview image for a full-size, zoomable SVG.

## Downloads

- [UML atlas PDF · 19 pages · 1.8 MB]({{ '/public/architecture/2026-12-14/Civ13-architecture-UML-atlas.pdf' | relative_url }})
- [Complete evidence bundle, 14 December · ZIP · 29.9 MB]({{ '/public/architecture/2026-12-14/Civ13-architecture-audit-evidence.zip' | relative_url }})
- [Declared research prerequisite graph, 183 nodes · SVG]({{ '/public/architecture/2026-12-14/runtime/08_research_prerequisites.svg' | relative_url }})
- Archive, 20 October: [UML atlas PDF]({{ '/public/architecture/2026-10-20/Civ13-architecture-UML-atlas.pdf' | relative_url }}) · [evidence bundle ZIP]({{ '/public/architecture/2026-10-20/Civ13-architecture-audit-evidence.zip' | relative_url }})

The 14 December bundle holds the regenerated inventory, scripts, the re-traced diagrams and reports; it contains editable PlantUML sources, rendered diagrams, reports, machine-readable inventories and reproduction tools. Large call-site tables are downloadable rather than rendered into this page.

## Explore by subject

- [Runtime and gameplay]({{ '/architecture/runtime/' | relative_url }}): startup, scheduler ownership, rounds, movement, combat, crafting, research and AI.
- [Persistence and services]({{ '/architecture/persistence/' | relative_url }}): save/load ownership, restart recovery, Help, file spools and external boundaries.
- [Diagram gallery]({{ '/architecture/diagrams/' | relative_url }}): 18 UML views plus two explicitly labeled dependency/call-candidate graphs.
- [Source-group coverage]({{ '/architecture/coverage/' | relative_url }}): 75 source groups and their inventory counts.

## What was inventoried?

At the 14 December commit:

- **4,391** tracked DM files, up from 1,462 on 20 October.
- **2,965** files in the root environment's textual include closure, totaling **888,457** lines (383,278 in October).
- **183** registered research nodes and **234** prerequisite edges (93 and 99 in October), with no unresolved or duplicate ids.
- **48** direct legacy process setups (37 in October).
- **39,374** Python function and class declarations in support tooling, with no parse errors.

These are file and lexical inventory counts, not compiler-certified symbol totals or runtime coverage percentages. Included, activated and deployed are different claims.

## What changed since October

Found while re-tracing:

- The save and restore code grew from 15 to 95 files. One world saving itself became **region groups**: several worlds on one host joined by a gateway world, with region travel, trains between regions and standby handovers onto a new build. About 250 files now deal with multi-storey buildings, which did not exist in October.
- The controller loop is now started too, but only for timers; all periodic work still runs on the legacy process scheduler, which also gained an absolute per-tick ceiling and resumes budgeted runs on the next pass.
- Persistent maps never auto-start a round; region autostart or an admin starts it.
- Human sub-tile movement turns on at the first eligible input instead of being included but off.
- Clicks resolve through a line-of-sight target check, and the in-flight projectile cap is now 1,000, dropping the oldest.
- Crafting recipes without a research mapping fail closed, the Crafting window sits beside the classic list, and crafting can draw on nearby storage.
- Research gained a book mode for persistent worlds and grew from a handful of files to 44; the research-snapshot concern from October is resolved.
- The experimental gameplay bridge and immutable capture sources are still outside the include closure, and preferences are still delimiter-file storage.

## Main review targets

1. Scheduler ownership is split between the process scheduler and a timer-only controller loop.
2. Different restart paths use different recovery contracts.
3. Custom persistence couples domain state, transient-field exclusions, derived-state reconstruction and now cross-world payloads.
4. Click, Topic, UI, callbacks, service spools and host endpoints have distinct entry-point and authority boundaries.

These are architectural review concerns, not asserted runtime defects or a security certification. See the [full audit]({{ '/architecture/audit/' | relative_url }}) for evidence and recommended next steps.
