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

<p><strong>Inventory refreshed · 14 December 2026 · diagrams traced 20 October 2026</strong></p>

Explore the game's architecture through readable UML views, source-linked reports and a reproducible inventory. The inventory, research graph and counts describe [Civ13/Civ13 at c03394dcc22a](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135). The UML diagrams and the audit, runtime and persistence reports are the hand-traced review of [5bf351248de6](https://github.com/Civ13/Civ13/tree/5bf351248de6050876fe5b53f91209a970cc5668) from 20 October and were not re-traced. Neither describes the state of a deployed server or unmerged changes.

<div class="architecture-notice" role="note">
<strong>Coverage boundary:</strong> these are selected static architecture paths, not an exhaustive enumeration of all possible runtime paths. Dynamic dispatch, callbacks, external input and unbounded loops remain explicit limitations. No gameplay runtime or live server was tested for this audit.
</div>

[Read the audit]({{ '/architecture/audit/' | relative_url }}) · [Browse the diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Validation and limits]({{ '/architecture/validation/' | relative_url }})

<a href="{{ '/public/architecture/2026-10-20/diagrams/01-system-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-10-20/diagrams/01-system-components.png' | relative_url }}" alt="Component overview: BYOND client, runtime scheduler, gameplay, lighting, persistence and external services" width="1922" height="573"></a>

Open the overview image for a full-size, zoomable SVG.

## Downloads

- [UML atlas PDF · 19 pages · 1.4 MB]({{ '/public/architecture/2026-12-14/Civ13-architecture-UML-atlas.pdf' | relative_url }})
- [Complete evidence bundle, 14 December · ZIP · 29.4 MB]({{ '/public/architecture/2026-12-14/Civ13-architecture-audit-evidence.zip' | relative_url }})
- [Declared research prerequisite graph, 183 nodes · SVG]({{ '/public/architecture/2026-12-14/runtime/08_research_prerequisites.svg' | relative_url }})
- Archive, 20 October: [UML atlas PDF]({{ '/public/architecture/2026-10-20/Civ13-architecture-UML-atlas.pdf' | relative_url }}) · [evidence bundle ZIP]({{ '/public/architecture/2026-10-20/Civ13-architecture-audit-evidence.zip' | relative_url }})

The 14 December bundle holds the regenerated inventory, scripts and the October diagrams and reports; it contains editable PlantUML/Mermaid sources, rendered diagrams, reports, machine-readable inventories and reproduction tools. Large call-site tables are downloadable rather than rendered into this page.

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

Checked against the new source:

- The save and restore code grew from 15 to 95 files, and about 250 files now deal with multi-storey buildings, which did not exist in October. The October persistence and movement diagrams do not show either.
- Human sub-tile movement is no longer simply disabled: humans now start with the default-pending state set, and it is enabled once the movement is ready. October's "included but defaults disabled" no longer holds.
- The experimental gameplay bridge and immutable capture sources are still outside the include closure.
- The legacy process scheduler is still created and started in `code/world.dm` alongside the controller-based timer loop, so the October scheduler-ownership finding still stands.
- Preferences are still delimiter-file storage rather than a database.

## Main review targets (October review, re-checked where noted above)

1. Different restart paths use different recovery contracts.
2. Scheduler comments and included controller infrastructure do not always establish actual ownership or activation.
3. Custom persistence couples domain state, transient-field exclusions and derived-state reconstruction.
4. Click, Topic, UI, callbacks and service spools have distinct entry-point and authority boundaries.

These are architectural review concerns, not asserted runtime defects or a security certification. See the [full audit]({{ '/architecture/audit/' | relative_url }}) for evidence and recommended next steps.
