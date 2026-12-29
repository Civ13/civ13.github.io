---
layout: default
title: "Architecture audit"
permalink: /architecture/audit/
description: "Source-pinned Civ13 architecture, UML diagrams, evidence boundaries and downloadable audit artifacts."
image:
  path: /public/img/architecture-overview.png
  width: 1922
  height: 573
  alt: Civ13 architecture component overview
---

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)

# Civ13 architecture audit and UML atlas

<div class="architecture-notice" role="note">
<strong>Re-traced 29 December 2026</strong> against Civ13 commit [`350c19b05679`](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7) (with shared `core/` submodule [`3124fff58885`](https://github.com/valzargaming/civ13-core/tree/3124fff58885f74df0f879ac292bce92ced34fad)). Every source link on this page points at that snapshot. Earlier traces of `c03394dcc22a` (14 December) and `5bf351248de6` (20 October) remain unchanged in their archived bundles.
</div>

Audit date: 2026-12-29. Source: [Civ13/Civ13 master at 350c19b05679722ba0acab6c15bea48ee1a0d7a7](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7) and [civ13-core at 3124fff58885f74df0f879ac292bce92ced34fad](https://github.com/valzargaming/civ13-core/tree/3124fff58885f74df0f879ac292bce92ced34fad). For per-type, proc, var and macro documentation generated from the same `civ13.dme` and `core/` tree, open the [Civ13 source API reference](https://civ13.github.io/Civ13/). This is an immutable source snapshot, not a report of a deployed server or unmerged pull requests.

## Executive result

Civ13 is a BYOND/DM game built on a shared game-neutral `core/` submodule (`civ13-core`), a large subtype and content tree, global registries and singleton controllers, a legacy `/process` scheduler running beside the shared core's `/datum/scheduler`, independent yielded and deferred activities, map-specific round policy and custom durable persistence across cooperating region worlds. Its architecture cannot be read as one linear main loop. Native BYOND events, virtual proc overrides, hook enumeration, queued callbacks, browser and Discord Topic messages, loopback control endpoints, file spools, world reloads and live or post-save standby handovers all add entry points.

The atlas covers the entire tracked DM file inventory and the literal include closure of `civ13.dme` (including verified `#include` edges into `core/`). It provides focused UML views of the main lifecycle and subsystem interactions, plus searchable source-linked declarations, inheritance candidates, call sites, control sites and unresolved or dynamic sites. For documented symbols and core guides, pair these views with the [source API reference](https://civ13.github.io/Civ13/). It does **not** claim that every executable runtime path has been enumerated.

### Findings that matter

1. **Scheduler ownership is split between `processScheduler` and the shared core's `/datum/scheduler`.** Since 14 December, StonedMC (`code/controllers/mc/`) and the old timer subsystem were removed; `world.New()` calls `start_timers()`, which starts `core/`'s `/datum/scheduler`. That scheduler runs timers (`addtimer()`), `SSplayer_help`, `core_env_sim` grids (`SSenv_ocean`, `SSenv_weather`, atmos, gravity, radiation) and asset streaming within priority-weighted tick shares, while 54 periodic gameplay setups stay on the legacy `/process` scheduler alongside `movementMachine` and native walking loops. See [runtime audit]({{ '/architecture/runtime/' | relative_url }}).
2. **Restart and update contracts span three routes.** Single-world scheduled maintenance saves and calls an ordinary `world.Reboot` that relies on autoload (now flushing Outbreak and `streamed_ground` chunks before shutdown); region handovers bind a completed generation or stream a `live` handoff directly into a prepared standby; and worlds without a handover can warn players and restart onto an update. See [persistence audit]({{ '/architecture/persistence/' | relative_url }}).
3. **Persistence runs tighter checkpoints and crosses worlds.** Occupied persistent worlds now checkpoint every 20 minutes (down from four hours on 14 December), staggered by port, plus coalesced ship-landfall saves, while skipping automatic saves on idle worlds with no progress since the last save. Level writers serialize row-by-row cells, filter saved animals to those someone has a stake in, snapshot `SSenv_ocean`/`SSenv_weather` grids into durable metadata (45 Nomads profiles plus extended station persistence), and fall back cleanly when the stream library encounters an unsupported value.
4. **Shared-core hooks centralise host, Topic, Discord, Help and HTTP adapters.** `code/datums/core_hooks_civ13.dm` binds `/datum/core_hooks/civ13` and 13 adapter types while globals initialize. `world.Topic` pre-routes launcher MIDI, voice state and Discord presence under dedicated limiters, then delegates keyword dispatch (including flood-guarded public queries and unlogged private `nomads_lifecycle` and `agent_control` handlers) to `world_topic_router()`. Outbound async HTTP routes through `core_http_client()` with optional loopback sidecar routing and a fail-closed `rust_g` check. One gate still does not prove another route is protected.
5. **Derived state has distinct reconstruction phases.** Bulk startup lighting overlays (`lighting_bulk_overlay_pass`), suppressed map-boot wall `view()` scans, streamed-boot lighting skips, fullbright coverage, sparse level baselines, standby pre-shaped turfs and restored daylight are not ordinary saved state. Startup and restoration need separately testable invariants.
6. **Names and comments can still overstate behaviour.** `preferencesSQLite` still stores delimiter text. The research bench comment still calls prototype submission a shortcut while `add_research_ticks` caps study until the prototype is submitted. The restart refusal text still says "Gaia and Europe only" though `supported()` accepts every durable profile. Step 4 of the `world.dm` header comment still mentions `game_controller/setup()` even though step 3 was updated for core timers.
7. **Included, activated and deployed are different claims.** The gameplay bridge, `immutable_capture.dm` and `train_body_graph.dm` remain outside `civ13.dme`. Human sub-tile movement turns on at the first eligible input, and browser/Discord play adds click-to-move and side tabs. Bot-service deployment is still blocked by its own README. This audit changes none of those states.

## Coverage and evidence strength

| Scope | 29 December | 14 December | 20 October |
|---|---:|---:|---:|
| Tracked Civ13 DM files inventoried (+ `core/` submodule) | 5,138 (+154) | 4,391 | 1,462 |
| Tracked Civ13 DM source lines | 1,397,613 | 1,164,602 | 415,124 |
| Civ13 DM files in textual include closure (+128 `core/` includes) | 3,496 | 2,965 | 1,257 |
| Source lines in that closure | 1,055,456 | 888,457 | 383,278 |
| Included proc declaration candidates | 57,896 | 46,846 | 14,081 |
| Included type declaration/reopening candidates | 20,489 | 19,067 | 13,131 |
| Tracked support files inventoried | 3,708 | 3,228 | 660 |
| Python AST function/class declarations | 46,618 | 39,374 | 2,036 |
| Python parse errors | 0 | 0 | 0 |

These are inventory counts, not compiler-certified symbol totals or a share of runtime behaviour tested. `dmdoc` separately generates 4,400 HTML pages across 2,113 documented modules in the [source API reference](https://civ13.github.io/Civ13/). Types can be reopened; procs can be conditionally compiled or macro-generated. All tracked Civ13 DM files are scanned, including excluded tests and experimental sources; use `in_include_union` to filter production candidates.

The include closure is a **conditional union**: literal includes are followed without evaluating preprocessor conditions, including 128 verified `#include` edges into the `core/` submodule. No claim is made that every member executes or compiles in every configuration. Source path and SHA-256 are recorded per file.

### Evidence levels

- **File accounting:** complete for Git-tracked `.dm` files at the pin; repeatable hashing and literal include reachability across `civ13.dme` and `core/`.
- **Lexical inventory:** navigation aids, not a DM compiler AST. Macro expansion, multiline edge cases and interpolation can escape symbol recognition.
- **Call candidates:** `call-sites.csv` records spellings and receivers; `call-target-name-index.json` lists same-name declaration candidates. Joining them is not proof of an edge.
- **Control sites:** conditions, loops, yields and returns are indexed. `lexical-order-edges.csv` holds consecutive-statement navigation edges, deliberately **not** labelled an executable CFG.
- **Manual diagrams:** source-traced abstractions with direct links in the reports. They omit incidental branches; their notes mark the abstraction boundary.
- **Runtime evidence:** none generated for this trace. No DreamDaemon, client, live save or load, deployed service, model or network bridge was exercised.

## Read the atlas

Start with the overview and core type diagram on the [diagram page]({{ '/architecture/diagrams/' | relative_url }}). Read the [runtime report]({{ '/architecture/runtime/' | relative_url }}) for scheduling, startup, movement, combat, crafting, research and AI, and the [persistence report]({{ '/architecture/persistence/' | relative_url }}) for save, load, restart, handover, region groups and external services. Look up documented types, procs, vars, macros and shared-core guides in the [source API reference](https://civ13.github.io/Civ13/). Diagram sources are editable PlantUML (`.puml`); Graphviz (`.dot`) is used only for the labelled call-candidate and research-dependency graphs.

### Additional source-traced boundaries

- **atom.Click and mob.ClickOn**: the native entry passes the target through `los_click_target`, which swaps an object hidden by line of sight for its tile, then forwards through `usr`. ClickOn applies target, click-clock, travel-hold and modifier gates before type-specific behaviour. Subtype overrides and early exits prevent one universal attack path. [code/_onclick/click.dm:7-10](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/_onclick/click.dm#L7-L10) [code/_onclick/click.dm:39-57](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/_onclick/click.dm#L39-L57)
- **client.Topic**: chat ping, chat ready, `device_login` (remembered computers) and chat translation requests/preferences are answered *before* the `usr != mob` guard because they act on the client's own session or pre-mob login; every other route passes that guard first, and direct handlers own their own checks. [code/modules/client/client_procs.dm:23-56](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/client/client_procs.dm#L23-L56)
- **NanoUI Topic**: updates status, requires interactive status and a matching user, lets window subtypes (prompts, pickers, the paper editor) handle fixed owned actions through `consume_topic`, then calls `src_object.Topic` and updates attached UIs. The tgui subclass is only a transport: NanoUI's manager and topic states stay authoritative. [Topic-state policies](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/nano/interaction) encode physical, admin, inventory and remote contexts. [code/modules/nano/_nanoui.dm:529-553](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/nano/_nanoui.dm#L529-L553) [code/modules/nano/tgui.dm:1-4](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/nano/tgui.dm#L1-L4)
- **Lighting construction**: skips initial boot lighting on streamed-width maps (`lighting_skip_streamed_boot`), otherwise builds shared corners with deferred activity, runs bulk overlay creation (`lighting_bulk_overlay_pass`) and compatibility overlays, activates fresh corners in yielding batches of 256, syncs fullbright coverage, activates existing corners and releases readiness. Exceptions clear bulk and readiness flags and rethrow. Restored rounds call `apply_restored_lighting` through the time-of-day worker and restore sun shadows and stained-glass daylight. [code/world.dm:134-142](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/world.dm#L134-L142) [code/modules/lighting/lighting_system.dm:159-195](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/lighting/lighting_system.dm#L159-L195) [code/modules/lighting/lighting_system.dm:204-216](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/modules/lighting/lighting_system.dm#L204-L216)
- **Dynamic hooks and core hooks**: `text2path` + `typesof` + `call` build runtime dispatch from hook names, startup calls optional procs by name (`game_ready_startup_event`, `region_round_autostart`), and `civ13_core_hooks_choose()` wires 14 type variables into `core/` before `/world/New()`. [code/hooks.dm:53-65](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/hooks.dm#L53-L65) [code/datums/core_hooks_civ13.dm:4-22](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/datums/core_hooks_civ13.dm#L4-L22)
- **World Topic**: launcher MIDI, voice-state and Discord-presence messages are answered first under dedicated limiters; all other requests go through `world_topic_router().route(T, addr)`, which flood-guards untrusted peers and dispatches private handlers (`nomads_lifecycle`, `agent_control`) before logging. [code/world.dm:258-279](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/world.dm#L258-L279) [code/datums/world_topic.dm:6-57](https://github.com/Civ13/Civ13/blob/350c19b05679722ba0acab6c15bea48ee1a0d7a7/code/datums/world_topic.dm#L6-L57) [core/modules/host/world_topic.dm:77-115](https://github.com/valzargaming/civ13-core/blob/3124fff58885f74df0f879ac292bce92ced34fad/core/modules/host/world_topic.dm#L77-L115)

## Machine-readable inventory

- `files.csv`: all 5,138 tracked Civ13 DM files, include-union membership, line and byte counts, SHA-256, source permalink.
- `includes.csv`: 3,628 literal include edges (including 128 into `core/`) with existence checks.
- `declarations.csv`: proc and type declaration candidates, reopenings and anchors.
- `inheritance.csv`: path-default ancestry plus explicit `parent_type` overrides.
- `call-sites.csv` and `call-target-name-index.json`: call spellings, receivers, source-proc association and possible same-name declarations.
- `control-sites.csv`, `statements.csv`, `lexical-order-edges.csv`: indexed control statements and source-order navigation, not executable flow.
- `dynamic-unresolved.csv`: construction, reflection, hooks and callbacks, spawn and sleep, macros and opaque interpolation markers.
- `preprocessor.csv`: directives needing a real preprocessing pass.
- `subsystem-coverage.csv`: 105 source groups and their counts (see [coverage]({{ '/architecture/coverage/' | relative_url }})).
- `support-files.csv`, `python-symbols.csv`, `python-imports.csv`: 3,708 non-DM support files and 46,618 Python AST symbols.
- `coverage.json` and `check-results.txt`: pin, totals, limitations and executed accounting checks.

## Recommended next engineering steps

1. Pair the lexical inventory and the [dmdoc source API reference](https://civ13.github.io/Civ13/) with DreamChecker's blocking zero-error ratchet to expand compiler-backed type and proc documentation across core persistence and gameplay types.
2. Keep an entry-point matrix for native callbacks, verbs, Topic handlers (tgui, `world_topic_router`, lifecycle and agent control), timers, hooks and file or loopback channels, with authority and lifetime requirements and tests per route.
3. Document the boundary between legacy `/process` workers (54 setups), shared-core `/datum/subsystem` workers (`/datum/scheduler`) and `movementMachine`, and verify each worker's startup, cancellation, tick share and teardown.
4. Review single-world maintenance, non-handover update restarts, the restart transaction and live/post-save region handovers together, with cross-path tests of completed-generation selection and failure holds.
5. Require persistence decisions for new fields, map profiles, `core_env_sim` grid snapshots, `streamed_ground` chunks and cross-region payloads, including restored references, stake-filtered wildlife and derived registries.
6. For each high-risk sequence add bounded integration tests plus real-client checks where rendering, movement timing or browser/Discord input depends on a connected client.

No broad refactor is recommended solely from this static audit.

## Reproduce

Use a clean checkout of the exact pin with submodules initialized (`git submodule update --init --recursive`). Run `tools/build_inventory.py` with the checkout and `OUT/inventory`, then `tools/summarize_inventory.py` and `tools/check_inventory.py`. The scripts use the Python standard library and do not execute repository code. Diagram render versions and checks are on the [validation page]({{ '/architecture/validation/' | relative_url }}).

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)
