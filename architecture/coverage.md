---
layout: default
title: "Source coverage"
permalink: /architecture/coverage/
description: "Source-pinned Civ13 architecture, UML diagrams, evidence boundaries and downloadable audit artifacts."
image:
  path: /public/img/architecture-overview.png
  width: 1922
  height: 573
  alt: Civ13 architecture component overview
---

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)

# Source-group coverage

Counts are lexical include-union inventory at Civ13 commit [`350c19b05679`](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7) (29 December 2026), not proven runtime coverage. 105 Civ13 source groups (plus 128 literal `#include` edges into the shared `core/` submodule; see the [source API reference](https://civ13.github.io/Civ13/) for documented modules and types).

| Source group | Files | Lines | Proc candidates | Type declarations | Call sites |
|---|---:|---:|---:|---:|---:|
| code/__defines | 107 | 4368 | 17 | 0 | 53 |
| code/_globalvars | 1 | 24 | 0 | 0 | 17 |
| code/_helpers | 43 | 7562 | 430 | 15 | 1593 |
| code/_onclick | 27 | 8451 | 557 | 183 | 2128 |
| code/controllers | 4 | 69 | 6 | 2 | 23 |
| code/datums | 26 | 5342 | 267 | 41 | 1660 |
| code/game/area | 2 | 1825 | 13 | 364 | 151 |
| code/game/atoms.dm | 1 | 720 | 42 | 1 | 270 |
| code/game/atoms_movable.dm | 1 | 584 | 31 | 2 | 171 |
| code/game/base_turf.dm | 1 | 14 | 2 | 0 | 2 |
| code/game/core.dm | 1 | 42 | 1 | 0 | 11 |
| code/game/dna | 2 | 501 | 33 | 1 | 132 |
| code/game/gameticker.dm | 1 | 397 | 10 | 1 | 86 |
| code/game/jobs | 3 | 1454 | 40 | 4 | 399 |
| code/game/lobby_music_player.dm | 1 | 59 | 4 | 1 | 14 |
| code/game/mob | 310 | 94317 | 4600 | 852 | 34110 |
| code/game/objects | 499 | 137247 | 7603 | 4205 | 42232 |
| code/game/sound.dm | 1 | 778 | 6 | 0 | 236 |
| code/game/turfs | 23 | 8236 | 241 | 565 | 2224 |
| code/js | 1 | 37 | 0 | 0 | 0 |
| code/modules/1713 | 915 | 345624 | 18371 | 9215 | 122934 |
| code/modules/access | 1 | 274 | 19 | 4 | 86 |
| code/modules/accolades | 2 | 1479 | 84 | 3 | 635 |
| code/modules/accounts | 3 | 854 | 53 | 2 | 339 |
| code/modules/admin | 99 | 18475 | 660 | 38 | 6707 |
| code/modules/agent_control | 63 | 22121 | 1201 | 67 | 10429 |
| code/modules/antagonists | 3 | 572 | 67 | 12 | 147 |
| code/modules/assembly | 5 | 2488 | 118 | 14 | 1377 |
| code/modules/bug_reports | 3 | 863 | 47 | 3 | 337 |
| code/modules/chat | 2 | 292 | 17 | 3 | 87 |
| code/modules/client | 26 | 5218 | 290 | 54 | 1631 |
| code/modules/collectibles | 3 | 1839 | 39 | 111 | 304 |
| code/modules/compartments | 3 | 1736 | 105 | 8 | 539 |
| code/modules/craft | 50 | 18370 | 1209 | 125 | 6537 |
| code/modules/crew_round | 7 | 1102 | 73 | 13 | 323 |
| code/modules/diagnostics | 1 | 147 | 6 | 0 | 52 |
| code/modules/diet | 3 | 1098 | 72 | 7 | 387 |
| code/modules/divine | 72 | 19756 | 1214 | 80 | 9420 |
| code/modules/dmm_suite | 2 | 308 | 9 | 2 | 82 |
| code/modules/ecology | 19 | 7828 | 502 | 80 | 2646 |
| code/modules/env_sim | 6 | 2231 | 170 | 17 | 932 |
| code/modules/error_handler | 4 | 369 | 14 | 4 | 69 |
| code/modules/flufftext | 2 | 108 | 7 | 0 | 41 |
| code/modules/free_view | 35 | 5140 | 539 | 26 | 1899 |
| code/modules/hotel | 8 | 2959 | 143 | 5 | 1472 |
| code/modules/hull_construction | 1 | 326 | 25 | 4 | 174 |
| code/modules/hunger_games | 4 | 839 | 58 | 6 | 461 |
| code/modules/karma | 4 | 727 | 38 | 0 | 286 |
| code/modules/kestrel | 1 | 179 | 11 | 1 | 55 |
| code/modules/landing_party | 9 | 5399 | 338 | 37 | 2486 |
| code/modules/launcher_presence | 1 | 17 | 3 | 1 | 1 |
| code/modules/lighting | 11 | 1755 | 89 | 8 | 303 |
| code/modules/magic | 15 | 7750 | 264 | 278 | 1958 |
| code/modules/map_variations | 1 | 257 | 16 | 1 | 79 |
| code/modules/materials | 18 | 5653 | 311 | 281 | 1160 |
| code/modules/medicine | 16 | 1846 | 128 | 26 | 529 |
| code/modules/mfd | 10 | 3319 | 211 | 19 | 1199 |
| code/modules/mtgpocket | 2 | 506 | 35 | 2 | 185 |
| code/modules/multiz | 81 | 25483 | 1547 | 184 | 9438 |
| code/modules/nano | 28 | 2779 | 204 | 26 | 770 |
| code/modules/naval | 184 | 61889 | 3663 | 440 | 24042 |
| code/modules/nomad_raids | 10 | 2532 | 133 | 5 | 933 |
| code/modules/npc_lod | 3 | 2381 | 141 | 15 | 1037 |
| code/modules/organs | 16 | 4454 | 237 | 75 | 1098 |
| code/modules/outbreak | 52 | 12181 | 786 | 100 | 5281 |
| code/modules/paintings | 6 | 2290 | 146 | 20 | 882 |
| code/modules/paperwork | 11 | 2364 | 153 | 13 | 968 |
| code/modules/persistence | 112 | 39239 | 2430 | 213 | 16803 |
| code/modules/player_activity | 1 | 523 | 42 | 1 | 243 |
| code/modules/player_changelog | 1 | 92 | 6 | 0 | 31 |
| code/modules/projectiles | 29 | 9408 | 367 | 373 | 2332 |
| code/modules/provinces | 12 | 3137 | 172 | 3 | 1181 |
| code/modules/reagents | 57 | 24259 | 1258 | 1301 | 6510 |
| code/modules/recognition | 5 | 1367 | 106 | 3 | 611 |
| code/modules/region_maps | 1 | 86 | 7 | 1 | 29 |
| code/modules/research_tree | 49 | 18979 | 885 | 66 | 7160 |
| code/modules/server_build | 2 | 348 | 18 | 0 | 134 |
| code/modules/space | 78 | 30268 | 1954 | 261 | 11599 |
| code/modules/space_traffic | 9 | 2842 | 264 | 10 | 1048 |
| code/modules/station_cargo | 1 | 441 | 32 | 6 | 197 |
| code/modules/station_crew | 5 | 654 | 32 | 35 | 158 |
| code/modules/station_events | 1 | 389 | 36 | 5 | 128 |
| code/modules/station_operatives | 5 | 1512 | 113 | 23 | 560 |
| code/modules/station_persistence | 3 | 823 | 58 | 5 | 331 |
| code/modules/station_science | 1 | 122 | 12 | 2 | 41 |
| code/modules/station_security | 1 | 544 | 42 | 8 | 240 |
| code/modules/station_shift | 2 | 1022 | 79 | 10 | 333 |
| code/modules/station_traffic | 2 | 653 | 43 | 3 | 180 |
| code/modules/station_traitor | 2 | 508 | 34 | 19 | 137 |
| code/modules/station_wizard | 8 | 2196 | 166 | 42 | 771 |
| code/modules/statpanel | 1 | 206 | 8 | 1 | 67 |
| code/modules/storage_window | 12 | 2369 | 164 | 38 | 883 |
| code/modules/streamed_ground | 10 | 3875 | 196 | 19 | 1254 |
| code/modules/submarine | 3 | 1055 | 56 | 18 | 293 |
| code/modules/surgery | 12 | 1888 | 136 | 39 | 714 |
| code/modules/tdm_barracks | 13 | 4140 | 267 | 87 | 1464 |
| code/modules/visibility | 9 | 3560 | 161 | 22 | 950 |
| code/modules/voice | 2 | 434 | 37 | 2 | 138 |
| code/modules/webhooks | 5 | 947 | 83 | 3 | 441 |
| code/modules/wiremod | 77 | 6207 | 496 | 96 | 2391 |
| code/modules/xgm | 2 | 412 | 25 | 3 | 55 |
| code/modules/zombie_city | 9 | 2659 | 134 | 19 | 962 |
| code/processes | 62 | 6222 | 440 | 59 | 1446 |
| code/root | 15 | 3667 | 68 | 9 | 677 |
| interface | 1 | 199 | 0 | 12 | 7 |

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)
