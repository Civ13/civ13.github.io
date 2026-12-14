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

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }})

# Civ13 architecture audit and UML atlas

<div class="architecture-notice" role="note">
<strong>Re-traced 14 December 2026</strong> against Civ13 commit [`c03394dcc22a`](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135). Every source link on this page points at that commit. The 20 October trace of <code>5bf351248de6</code> is kept unchanged in the <a href="{{ '/public/architecture/2026-10-20/Civ13-architecture-audit-evidence.zip' | relative_url }}">October evidence bundle</a>.
</div>

Audit date: 2026-12-14. Source: [Civ13/Civ13 master at c03394dcc22ab0f8d19a013fe5d58efa4d6c4135](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135). This is an immutable source snapshot, not a report of a deployed server or unmerged pull requests.

## Executive result

Civ13 is a BYOND/DM game with a large subtype and content tree, global registries and singleton controllers, a legacy process scheduler beside a timer-only controller loop, independent yielded and deferred activities, map-specific round policy and custom durable persistence that now spans several cooperating worlds. Its architecture cannot be read as one linear main loop. Native BYOND events, virtual proc overrides, hook enumeration, queued callbacks, browser Topic messages, loopback control endpoints, file spools, world reloads and standby handovers all add entry points.

The atlas covers the entire tracked DM file inventory and the literal include closure of `civ13.dme`. It provides focused UML views of the main lifecycle and subsystem interactions, plus searchable source-linked declarations, inheritance candidates, call sites, control sites and unresolved or dynamic sites. It does **not** claim that every executable runtime path has been enumerated.

### Findings that matter

1. **Scheduler ownership is split, now on purpose.** All periodic work runs on the legacy `/process` scheduler; since October the StonedMC controller loop is started too, but only for `SStimer`, so `addtimer()` callbacks run without the controller's full initialisation. Movement, spawn and native walking loops add further owners. Keep lifecycle diagrams tied to actual startup calls. See [runtime audit]({{ '/architecture/runtime/' | relative_url }}).
2. **Restart contracts still differ.** Single-world scheduled maintenance saves and calls an ordinary reboot that relies on autoload, while the restart transaction, lifecycle endpoint and region handovers bind a specific completed generation. This is a consistency target, not a demonstrated data-loss defect. See [persistence audit]({{ '/architecture/persistence/' | relative_url }}).
3. **Persistence now crosses worlds as well as domains.** The serializer, runtime-field exclusions, durable schemas (45 map profiles), region travel, transfer effects and standby handovers must evolve together. A new transient field, map subtype or cross-region payload can break save assumptions, so schema and ownership review is a feature gate.
4. **Entry-point and authority boundaries are more distributed.** Click (now through a line-of-sight target check), native callbacks, NanoUI with its tgui transport, the Crafting window, direct Topic handlers, admin verbs, Discord spools, the Help bridge, launcher MIDI and voice messages, the lifecycle endpoint (sixteen actions) and the agent-control endpoint each have their own gates. One gate does not prove another route is protected. No vulnerability is asserted.
5. **Derived state has distinct reconstruction phases.** Lighting corners and overlays, fullbright coverage, processing registries, runtime reservations, sparse level baselines, a standby's pre-shaped turfs and restored daylight are not ordinary saved state. Startup and restoration need separately testable invariants.
6. **Names and comments can overstate behaviour.** `preferencesSQLite` still stores delimiter text. The research bench comment still calls prototype submission a shortcut while the code requires it. The restart refusal still says "Gaia and Europe only" though every durable profile is accepted. The `world.dm` header still describes a game controller setup that is commented out.
7. **Included, activated and deployed are different claims.** The gameplay bridge, `immutable_capture.dm` and the new `train_body_graph.dm` are outside the main include closure. Human sub-tile movement is now on by default at the first eligible input. Bot-service deployment is still blocked by its own README. This audit changes none of those states.

## Coverage and evidence strength

| Scope | 14 December | 20 October |
|---|---:|---:|
| Tracked DM files inventoried | 4,391 | 1,462 |
| Tracked DM source lines | 1,164,602 | 415,124 |
| DM files in textual include closure | 2,965 | 1,257 |
| Source lines in that closure | 888,457 | 383,278 |
| Included proc declaration candidates | 46,846 | 14,081 |
| Included type declaration/reopening candidates | 19,067 | 13,131 |
| Tracked support files inventoried | 3,228 | 660 |
| Python AST function/class declarations | 39,374 | 2,036 |
| Python parse errors | 0 | 0 |

These are inventory counts, not compiler-certified symbol totals or a share of runtime behaviour tested. Types can be reopened; procs can be conditionally compiled or macro-generated. All tracked DM files are scanned, including excluded tests and experimental sources; use `in_include_union` to filter production candidates.

The include closure is a **conditional union**: literal includes are followed without evaluating preprocessor conditions. No claim is made that every member executes or compiles in every configuration. Source path and SHA-256 are recorded per file.

### Evidence levels

- **File accounting:** complete for Git-tracked `.dm` files at the pin; repeatable hashing and literal include reachability.
- **Lexical inventory:** navigation aids, not a DM compiler AST. Macro expansion, multiline edge cases and interpolation can escape symbol recognition.
- **Call candidates:** `call-sites.csv` records spellings and receivers; `call-target-name-index.json` lists same-name declaration candidates. Joining them is not proof of an edge.
- **Control sites:** conditions, loops, yields and returns are indexed. `lexical-order-edges.csv` holds consecutive-statement navigation edges, deliberately **not** labelled an executable CFG.
- **Manual diagrams:** source-traced abstractions with direct links in the reports. They omit incidental branches; their notes mark the abstraction boundary.
- **Runtime evidence:** none generated. No DreamDaemon, client, live save or load, deployed service, model or network bridge was exercised, and no Civ13 source was changed.

## Read the atlas

Start with the overview and core type diagram on the [diagram page]({{ '/architecture/diagrams/' | relative_url }}). Then read the [runtime report]({{ '/architecture/runtime/' | relative_url }}) for scheduling, startup, movement, combat, crafting, research and AI, and the [persistence report]({{ '/architecture/persistence/' | relative_url }}) for save, load, restart, handover, region groups and external services. Diagram sources are editable PlantUML (`.puml`); Graphviz (`.dot`) is used only for the labelled call-candidate and research-dependency graphs.

### Additional source-traced boundaries

- **atom.Click and mob.ClickOn**: the native entry now passes the target through `los_click_target`, which swaps an object hidden by line of sight for its tile, then forwards through `usr`. ClickOn applies target, click-clock, travel-hold and modifier gates before type-specific behaviour. Subtype overrides and early exits prevent one universal attack path. [code/_onclick/click.dm:7-10](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/_onclick/click.dm#L7-L10) [code/_onclick/click.dm:39-57](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/_onclick/click.dm#L39-L57)
- **client.Topic**: chat ping, chat ready and chat translation requests are now answered *before* the usr/mob guard, because they only touch the client's own chat; every other route still passes that guard first, and direct handlers own their own checks. [code/modules/client/client_procs.dm:23-51](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/client/client_procs.dm#L23-L51)
- **NanoUI Topic**: updates status, requires interactive status and a matching user, lets window subtypes (prompts, pickers, the paper editor) handle their fixed owned actions through `consume_topic`, then calls `src_object.Topic` and updates attached UIs. The tgui subclass is only a transport: NanoUI's manager and topic states stay authoritative. [Topic-state policies](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/nano/interaction) encode physical, admin, inventory and remote contexts. [code/modules/nano/_nanoui.dm:517-541](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/nano/_nanoui.dm#L517-L541) [code/modules/nano/tgui.dm:1-4](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/nano/tgui.dm#L1-L4)
- **Lighting construction**: builds shared corners with deferred activity, then ordinary and compatibility overlays, activates fresh corners in yielding batches, syncs fullbright coverage, activates existing corners and releases readiness. Exceptions clear readiness and rethrow. Restored rounds use `apply_restored_lighting`, which now goes through the time-of-day worker and also restores sun shadows and stained-glass daylight. [code/modules/lighting/lighting_system.dm:114-146](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/lighting/lighting_system.dm#L114-L146) [code/modules/lighting/lighting_system.dm:155-167](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/modules/lighting/lighting_system.dm#L155-L167)
- **Dynamic hooks**: `text2path` + `typesof` + `call` still build runtime dispatch from a hook name, and startup now also calls optional procs by name (`game_ready_startup_event`, `region_round_autostart`). A name-only call graph cannot recover these edges. [code/hooks.dm:53-65](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/hooks.dm#L53-L65)
- **World Topic**: launcher MIDI and voice messages are handled before the generic rate limiter; lifecycle and agent-control requests are split off before generic logging. [code/world.dm:238-306](https://github.com/Civ13/Civ13/blob/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135/code/world.dm#L238-L306)

## Machine-readable inventory

- `files.csv`: all tracked DM files, include-union membership, line and byte counts, SHA-256, source permalink.
- `includes.csv`: literal include edges with existence checks.
- `declarations.csv`: proc and type declaration candidates, reopenings and anchors.
- `inheritance.csv`: path-default ancestry plus explicit `parent_type` overrides.
- `call-sites.csv` and `call-target-name-index.json`: call spellings, receivers, source-proc association and possible same-name declarations.
- `control-sites.csv`, `statements.csv`, `lexical-order-edges.csv`: indexed control statements and source-order navigation, not executable flow.
- `dynamic-unresolved.csv`: construction, reflection, hooks and callbacks, spawn and sleep, macros and opaque interpolation markers.
- `preprocessor.csv`: directives needing a real preprocessing pass.
- `subsystem-coverage.csv`: 75 source groups and their counts (see [coverage]({{ '/architecture/coverage/' | relative_url }})).
- `support-files.csv`, `python-symbols.csv`, `python-imports.csv`: selected non-DM inventory and Python AST tables.
- `coverage.json` and `check-results.txt`: pin, totals, limitations and the executed accounting checks.

## Recommended next engineering steps

1. Adopt the inventory as a baseline, then obtain a compiler-backed, configuration-specific DM symbol and type graph with engine entry points, `parent_type` resolution, macro expansion and virtual dispatch sets.
2. Keep an entry-point matrix for native callbacks, verbs, Topic handlers (including tgui, lifecycle and agent control), timers, hooks and file or loopback channels, with authority and lifetime requirements and tests per route.
3. Document the scheduler split (legacy processes, `SStimer`, movement loop) and verify each worker's startup, cancellation, budget and teardown.
4. Review single-world maintenance, the restart transaction and region handovers together, with cross-path tests of completed-generation selection and failure holds.
5. Require persistence decisions for new fields, map profiles and cross-region payloads, including restored references, transient clocks, resource ownership and derived registries.
6. For each high-risk sequence add bounded integration tests plus real-client checks where rendering, movement timing or dispatch depends on a connected client.

No broad refactor is recommended solely from this static audit.

## Reproduce

Use a clean checkout of the exact pin. Run `tools/build_inventory.py` with the checkout and an output directory, then `tools/summarize_inventory.py` and `tools/check_inventory.py`. The scripts use the Python standard library and do not execute repository code. Diagram render versions and checks are on the [validation page]({{ '/architecture/validation/' | relative_url }}).

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }})
