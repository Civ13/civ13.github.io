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

<p><strong>Re-traced · 29 December 2026</strong></p>

Explore the game's architecture through readable UML views, source-linked reports and a reproducible inventory. Everything on these pages describes [Civ13/Civ13 at 350c19b05679](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7) (with shared `core/` submodule [civ13-core at 3124fff58885](https://github.com/valzargaming/civ13-core/tree/3124fff58885f74df0f879ac292bce92ced34fad)): the inventory and counts, the 18 UML diagrams and the audit, runtime and persistence reports. For documented types, procs, vars, macros and shared-core guides generated from the same `civ13.dme` tree, open the [Civ13 source API reference](https://civ13.github.io/Civ13/). Earlier traces of [c03394dcc22a](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135) (14 December) and [5bf351248de6](https://github.com/Civ13/Civ13/tree/5bf351248de6050876fe5b53f91209a970cc5668) (20 October) are kept unchanged in the archive below. None describes the state of a deployed server or unmerged changes.

<div class="architecture-notice" role="note">
<strong>Coverage boundary:</strong> these are selected static architecture paths, not an exhaustive enumeration of all possible runtime paths. Dynamic dispatch, callbacks, external input and unbounded loops remain explicit limitations. No gameplay runtime or live server was tested for this audit.
</div>

[Read the audit]({{ '/architecture/audit/' | relative_url }}) · [Browse the diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Validation and limits]({{ '/architecture/validation/' | relative_url }}) · [Source API reference](https://civ13.github.io/Civ13/)

<a href="{{ '/public/architecture/2026-12-29/diagrams/01-system-components.svg' | relative_url }}"><img class="architecture-diagram" style="height: auto;" src="{{ '/public/architecture/2026-12-29/diagrams/01-system-components.png' | relative_url }}" alt="Component overview: BYOND client, legacy and shared-core schedulers, gameplay, lighting, persistence, region groups and external services" width="3046" height="735"></a>

Open the overview image for a full-size, zoomable SVG.

## Downloads

- [UML atlas PDF · 19 pages · 2.0 MB]({{ '/public/architecture/2026-12-29/Civ13-architecture-UML-atlas.pdf' | relative_url }})
- [Complete evidence bundle, 29 December · ZIP · 42.2 MB]({{ '/public/architecture/2026-12-29/Civ13-architecture-audit-evidence.zip' | relative_url }})
- [Declared research prerequisite graph, 184 nodes · SVG]({{ '/public/architecture/2026-12-29/runtime/08_research_prerequisites.svg' | relative_url }})
- Archive, 14 December (`c03394dcc22a`): [UML atlas PDF]({{ '/public/architecture/2026-12-14/Civ13-architecture-UML-atlas.pdf' | relative_url }}) · [evidence bundle ZIP]({{ '/public/architecture/2026-12-14/Civ13-architecture-audit-evidence.zip' | relative_url }})
- Archive, 20 October (`5bf351248de6`): [UML atlas PDF]({{ '/public/architecture/2026-10-20/Civ13-architecture-UML-atlas.pdf' | relative_url }}) · [evidence bundle ZIP]({{ '/public/architecture/2026-10-20/Civ13-architecture-audit-evidence.zip' | relative_url }})

The 29 December bundle holds the regenerated inventory, scripts, re-traced PlantUML sources, rendered diagrams and reports. Large call-site tables are downloadable rather than rendered into this page.

## Explore by subject

- [Runtime and gameplay]({{ '/architecture/runtime/' | relative_url }}): startup, dual scheduler ownership (`processScheduler` + shared-core `/datum/scheduler`), rounds, movement, combat, crafting, research and AI.
- [Persistence and services]({{ '/architecture/persistence/' | relative_url }}): 20-minute checkpoints, live stream handovers, restart recovery, shared-core Help/Topic/Discord/HTTP boundaries and host tooling.
- [Diagram gallery]({{ '/architecture/diagrams/' | relative_url }}): 18 UML views plus two explicitly labeled dependency/call-candidate graphs.
- [Source-group coverage]({{ '/architecture/coverage/' | relative_url }}): 105 source groups and their inventory counts.
- [Source API reference](https://civ13.github.io/Civ13/): searchable `dmdoc` reference for documented types, procs, vars, macros and shared-core guides.

## What was inventoried?

At the 29 December commit:

- **5,138** tracked Civ13 DM files (up from 4,391 on 14 December and 1,462 on 20 October), plus **154** tracked DM files in the `core/` submodule.
- **3,496** Civ13 files in the root environment's textual include closure (plus **128** verified `#include` edges into `core/`), totaling **1,055,456** lines (888,457 on 14 December; 383,278 in October).
- **184** registered research nodes and **235** prerequisite edges (183 and 234 on 14 December; 93 and 99 in October), with no unresolved or duplicate ids.
- **54** direct legacy process setups (48 on 14 December; 37 in October).
- **46,618** Python function and class declarations across **3,708** support files, with no parse errors.

These are file and lexical inventory counts, not compiler-certified symbol totals or runtime coverage percentages. Included, activated and deployed are different claims.

## What changed since 14 December

Found while re-tracing:

- **Shared `core/` submodule replaces StonedMC**: `code/controllers/mc/` and the local timer subsystem are gone. `civ13.dme` includes `core/` (`civ13-core`), wired through `code/datums/core_hooks_civ13.dm`. `start_timers()` starts `core/`'s `/datum/scheduler`, which runs `addtimer()`, `SSplayer_help`, `core_env_sim` grids (`SSenv_ocean`, `SSenv_weather`, atmos, gravity, radiation) and asset streaming within priority-weighted tick shares beside the 54 legacy `/process` setups.
- **20-minute occupied checkpoints, live handovers and shared group builds**: occupied persistent worlds now checkpoint every 20 minutes (down from four hours) with per-port stagger and coalesced ship-landfall saves, while idle worlds with no progress skip redundant autosaves. Region handovers gained `live` stream loading (18 lifecycle actions), saving region groups share one compiled `.dmb` build across lands, and non-handover worlds can warn and restart onto an update.
- **Row-by-row cells, stake-filtered wildlife and streamed ground**: level writers address cells row by row, filter saved wildlife to animals somebody has a stake in, fall back cleanly when the stream helper rejects an unsupported value, and flush Outbreak and `streamed_ground` chunks before `world.Reboot`.
- **Shared-core Topic, Help, Discord and HTTP adapters**: `world.Topic` pre-routes launcher MIDI, voice and Discord presence before `world_topic_router()`; Help runs on `/datum/player_help` (`SSplayer_help`); Discord spools run through `discord_bridge()`; and outbound async HTTP uses `core_http_client()` with optional loopback sidecar routing.
- **Startup, browser/Discord input and BYOND 516.1694**: startup suppresses per-wall `view()` scans during map load, runs bulk lighting overlays, skips deferred floor icons when a save load is pending, and pre-opens runtime pictures for BYOND `516.1694`. Browser and Discord play gained click-to-move and side tabs, and DreamChecker runs under a zero-error blocking ratchet.

## Main review targets

1. Scheduler ownership is split between the 54 legacy `/process` setups, the shared core's `/datum/scheduler` subsystems and `movementMachine`.
2. Single-world maintenance, non-handover update restarts and generation-bound or live-stream handovers use distinct recovery contracts.
3. Custom persistence couples domain state, transient-field exclusions, `core_env_sim` snapshots, stake-filtered wildlife, `streamed_ground` flushes and cross-world payloads.
4. Click, Topic, UI, callbacks, service spools, loopback sidecars and host endpoints enforce separate authority boundaries.

These are architectural review concerns, not asserted runtime defects or a security certification. See the [full audit]({{ '/architecture/audit/' | relative_url }}) for evidence and recommended next steps.
