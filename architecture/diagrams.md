---
layout: default
title: "Architecture diagrams"
permalink: /architecture/diagrams/
description: "Source-pinned Civ13 architecture, UML diagrams, evidence boundaries and downloadable audit artifacts."
image:
  path: /public/img/architecture-overview.png
  width: 1922
  height: 573
  alt: Civ13 architecture component overview
---

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }})

# Architecture diagrams

<div class="architecture-notice" role="note">
<strong>Re-traced 14 December 2026</strong> against Civ13 commit [`c03394dcc22a`](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135). Each view was checked against that commit and redrawn where the code changed; the reports beside them carry the source links. The 20 October views of `5bf351248de6` are kept unchanged in the [October archive](#october-archive).
</div>

Source pin: [`c03394dcc22ab0f8d19a013fe5d58efa4d6c4135`](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135). These are static abstractions, not exhaustive runtime execution paths. Select an image or SVG link to zoom; editable PlantUML sources are alongside each view.

## System overview and boundaries

### System components

<a href="{{ '/public/architecture/2026-12-14/diagrams/01-system-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/01-system-components.png' | relative_url }}" loading="lazy" alt="System components; full details and source links in the accompanying report" width="2382" height="660"></a>

[SVG]({{ '/public/architecture/2026-12-14/diagrams/01-system-components.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/diagrams/01-system-components.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/diagrams/01-system-components.puml' | relative_url }})

### Core domain types

<a href="{{ '/public/architecture/2026-12-14/diagrams/02-domain-types.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/02-domain-types.png' | relative_url }}" loading="lazy" alt="Core domain types; full details and source links in the accompanying report" width="1940" height="814"></a>

[SVG]({{ '/public/architecture/2026-12-14/diagrams/02-domain-types.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/diagrams/02-domain-types.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/diagrams/02-domain-types.puml' | relative_url }})

### Player input dispatch

<a href="{{ '/public/architecture/2026-12-14/diagrams/03-input-dispatch.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/03-input-dispatch.png' | relative_url }}" loading="lazy" alt="Player input dispatch; full details and source links in the accompanying report" width="1494" height="1117"></a>

[SVG]({{ '/public/architecture/2026-12-14/diagrams/03-input-dispatch.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/diagrams/03-input-dispatch.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/diagrams/03-input-dispatch.puml' | relative_url }})

### Lighting lifecycle

<a href="{{ '/public/architecture/2026-12-14/diagrams/04-lighting-lifecycle.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/04-lighting-lifecycle.png' | relative_url }}" loading="lazy" alt="Lighting lifecycle; full details and source links in the accompanying report" width="1121" height="1572"></a>

[SVG]({{ '/public/architecture/2026-12-14/diagrams/04-lighting-lifecycle.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/diagrams/04-lighting-lifecycle.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/diagrams/04-lighting-lifecycle.puml' | relative_url }})

### Lighting call-name candidates (not proven calls)

This larger graph is provided as a separate zoomable SVG to keep this page lightweight.

[SVG]({{ '/public/architecture/2026-12-14/diagrams/05-lighting-call-candidates.svg' | relative_url }}) · [DOT]({{ '/public/architecture/2026-12-14/diagrams/05-lighting-call-candidates.dot' | relative_url }})

### NanoUI interaction boundary

<a href="{{ '/public/architecture/2026-12-14/diagrams/06-nanoui-boundary.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/diagrams/06-nanoui-boundary.png' | relative_url }}" loading="lazy" alt="NanoUI interaction boundary; full details and source links in the accompanying report" width="951" height="883"></a>

[SVG]({{ '/public/architecture/2026-12-14/diagrams/06-nanoui-boundary.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/diagrams/06-nanoui-boundary.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/diagrams/06-nanoui-boundary.puml' | relative_url }})

## Runtime and gameplay

### Runtime ownership

<a href="{{ '/public/architecture/2026-12-14/runtime/01_runtime_components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/01_runtime_components.png' | relative_url }}" loading="lazy" alt="Runtime ownership; full details and source links in the accompanying report" width="1622" height="1232"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/01_runtime_components.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/01_runtime_components.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/01_runtime_components.puml' | relative_url }})

### Round lifecycle

<a href="{{ '/public/architecture/2026-12-14/runtime/02_round_lifecycle.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/02_round_lifecycle.png' | relative_url }}" loading="lazy" alt="Round lifecycle; full details and source links in the accompanying report" width="1531" height="1049"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/02_round_lifecycle.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/02_round_lifecycle.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/02_round_lifecycle.puml' | relative_url }})

### Movement and collision ownership

<a href="{{ '/public/architecture/2026-12-14/runtime/03_movement_sequence.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/03_movement_sequence.png' | relative_url }}" loading="lazy" alt="Movement and collision ownership; full details and source links in the accompanying report" width="2108" height="1145"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/03_movement_sequence.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/03_movement_sequence.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/03_movement_sequence.puml' | relative_url }})

### Combat dispatch

<a href="{{ '/public/architecture/2026-12-14/runtime/04_combat_dispatch.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/04_combat_dispatch.png' | relative_url }}" loading="lazy" alt="Combat dispatch; full details and source links in the accompanying report" width="809" height="1788"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/04_combat_dispatch.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/04_combat_dispatch.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/04_combat_dispatch.puml' | relative_url }})

### Crafting transaction

<a href="{{ '/public/architecture/2026-12-14/runtime/05_crafting_sequence.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/05_crafting_sequence.png' | relative_url }}" loading="lazy" alt="Crafting transaction; full details and source links in the accompanying report" width="1711" height="1102"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/05_crafting_sequence.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/05_crafting_sequence.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/05_crafting_sequence.puml' | relative_url }})

### Research model

<a href="{{ '/public/architecture/2026-12-14/runtime/06_research_model.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/06_research_model.png' | relative_url }}" loading="lazy" alt="Research model; full details and source links in the accompanying report" width="1341" height="989"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/06_research_model.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/06_research_model.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/06_research_model.puml' | relative_url }})

### Animal AI states

<a href="{{ '/public/architecture/2026-12-14/runtime/07_animal_ai.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/07_animal_ai.png' | relative_url }}" loading="lazy" alt="Animal AI states; full details and source links in the accompanying report" width="2975" height="754"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/07_animal_ai.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/07_animal_ai.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/07_animal_ai.puml' | relative_url }})

### Research prerequisites (dependency graph)

This larger graph is provided as a separate zoomable SVG to keep this page lightweight.

[SVG]({{ '/public/architecture/2026-12-14/runtime/08_research_prerequisites.svg' | relative_url }}) · [MMD]({{ '/public/architecture/2026-12-14/runtime/08_research_prerequisites.mmd' | relative_url }}) · [DOT]({{ '/public/architecture/2026-12-14/runtime/08_research_prerequisites.dot' | relative_url }})

### Process lifecycle

<a href="{{ '/public/architecture/2026-12-14/runtime/09_process_state.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/runtime/09_process_state.png' | relative_url }}" loading="lazy" alt="Process lifecycle; full details and source links in the accompanying report" width="1192" height="1088"></a>

[SVG]({{ '/public/architecture/2026-12-14/runtime/09_process_state.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/runtime/09_process_state.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/runtime/09_process_state.puml' | relative_url }})

## Persistence and services

### Help service sequence

<a href="{{ '/public/architecture/2026-12-14/persistence-services/help-sequence.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/persistence-services/help-sequence.png' | relative_url }}" loading="lazy" alt="Help service sequence; full details and source links in the accompanying report" width="1610" height="1010"></a>

[SVG]({{ '/public/architecture/2026-12-14/persistence-services/help-sequence.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/persistence-services/help-sequence.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/persistence-services/help-sequence.puml' | relative_url }})

### Persistence components

<a href="{{ '/public/architecture/2026-12-14/persistence-services/persistence-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/persistence-services/persistence-components.png' | relative_url }}" loading="lazy" alt="Persistence components; full details and source links in the accompanying report" width="1947" height="1559"></a>

[SVG]({{ '/public/architecture/2026-12-14/persistence-services/persistence-components.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/persistence-services/persistence-components.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/persistence-services/persistence-components.puml' | relative_url }})

### Restart recovery

<a href="{{ '/public/architecture/2026-12-14/persistence-services/restart-state.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/persistence-services/restart-state.png' | relative_url }}" loading="lazy" alt="Restart recovery; full details and source links in the accompanying report" width="1321" height="1752"></a>

[SVG]({{ '/public/architecture/2026-12-14/persistence-services/restart-state.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/persistence-services/restart-state.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/persistence-services/restart-state.puml' | relative_url }})

### Save and load sequence

<a href="{{ '/public/architecture/2026-12-14/persistence-services/save-load-sequence.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/persistence-services/save-load-sequence.png' | relative_url }}" loading="lazy" alt="Save and load sequence; full details and source links in the accompanying report" width="1341" height="1493"></a>

[SVG]({{ '/public/architecture/2026-12-14/persistence-services/save-load-sequence.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/persistence-services/save-load-sequence.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/persistence-services/save-load-sequence.puml' | relative_url }})

### External services

<a href="{{ '/public/architecture/2026-12-14/persistence-services/services-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-14/persistence-services/services-components.png' | relative_url }}" loading="lazy" alt="External services; full details and source links in the accompanying report" width="2671" height="957"></a>

[SVG]({{ '/public/architecture/2026-12-14/persistence-services/services-components.svg' | relative_url }}) · [PNG]({{ '/public/architecture/2026-12-14/persistence-services/services-components.png' | relative_url }}) · [PUML]({{ '/public/architecture/2026-12-14/persistence-services/services-components.puml' | relative_url }})

## October archive

The 20 October trace of [`5bf351248de6`](https://github.com/Civ13/Civ13/tree/5bf351248de6050876fe5b53f91209a970cc5668) is kept as it was published, with its PlantUML and Mermaid sources: [architecture views]({{ '/public/architecture/2026-10-20/diagrams/01-system-components.svg' | relative_url }}), [UML atlas PDF]({{ '/public/architecture/2026-10-20/Civ13-architecture-UML-atlas.pdf' | relative_url }}) and [evidence bundle ZIP]({{ '/public/architecture/2026-10-20/Civ13-architecture-audit-evidence.zip' | relative_url }}). Its source links point at the October commit and stay valid.

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }})
