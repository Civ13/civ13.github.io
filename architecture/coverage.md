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

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }})

# Source-group coverage

Counts are lexical include-union inventory at Civ13 commit [`c03394dcc22a`](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135) (14 December 2026), not proven runtime coverage. 75 source groups.

| Source group | Files | Lines | Proc candidates | Type declarations | Call sites |
|---|---:|---:|---:|---:|---:|
| code/__defines | 92 | 3969 | 19 | 0 | 71 |
| code/_globalvars | 1 | 24 | 0 | 0 | 17 |
| code/_helpers | 43 | 7545 | 431 | 15 | 1568 |
| code/_onclick | 27 | 8217 | 541 | 182 | 2040 |
| code/controllers | 6 | 1725 | 52 | 5 | 193 |
| code/datums | 28 | 4463 | 192 | 44 | 1115 |
| code/game/area | 2 | 1811 | 13 | 364 | 140 |
| code/game/atoms.dm | 1 | 712 | 42 | 1 | 264 |
| code/game/atoms_movable.dm | 1 | 557 | 31 | 2 | 155 |
| code/game/base_turf.dm | 1 | 14 | 2 | 0 | 2 |
| code/game/core.dm | 1 | 42 | 1 | 0 | 11 |
| code/game/dna | 2 | 492 | 33 | 1 | 127 |
| code/game/gameticker.dm | 1 | 393 | 10 | 1 | 82 |
| code/game/jobs | 3 | 1421 | 40 | 4 | 377 |
| code/game/lobby_music_player.dm | 1 | 59 | 4 | 1 | 14 |
| code/game/mob | 270 | 81700 | 3916 | 803 | 27885 |
| code/game/objects | 476 | 126183 | 6886 | 4024 | 37038 |
| code/game/sound.dm | 1 | 783 | 6 | 0 | 232 |
| code/game/turfs | 23 | 7447 | 230 | 560 | 2018 |
| code/js | 1 | 37 | 0 | 0 | 0 |
| code/modules/1713 | 810 | 308478 | 15999 | 8737 | 107404 |
| code/modules/accolades | 2 | 1468 | 84 | 3 | 625 |
| code/modules/accounts | 1 | 128 | 6 | 1 | 50 |
| code/modules/admin | 91 | 17493 | 596 | 36 | 6170 |
| code/modules/agent_control | 25 | 8328 | 410 | 26 | 3961 |
| code/modules/bug_reports | 3 | 847 | 47 | 3 | 322 |
| code/modules/chat | 2 | 549 | 34 | 4 | 165 |
| code/modules/client | 24 | 4513 | 248 | 49 | 1336 |
| code/modules/collectibles | 3 | 1810 | 39 | 111 | 279 |
| code/modules/craft | 42 | 14318 | 1031 | 110 | 4616 |
| code/modules/diet | 3 | 1041 | 71 | 7 | 342 |
| code/modules/divine | 61 | 15751 | 951 | 69 | 7387 |
| code/modules/dmm_suite | 2 | 307 | 9 | 2 | 83 |
| code/modules/ecology | 17 | 5827 | 417 | 75 | 2008 |
| code/modules/error_handler | 4 | 369 | 14 | 4 | 69 |
| code/modules/flufftext | 2 | 108 | 7 | 0 | 41 |
| code/modules/karma | 4 | 727 | 38 | 0 | 286 |
| code/modules/kestrel | 1 | 179 | 11 | 1 | 55 |
| code/modules/lighting | 10 | 1621 | 84 | 8 | 284 |
| code/modules/magic | 15 | 7717 | 262 | 278 | 1907 |
| code/modules/map_variations | 1 | 257 | 16 | 1 | 79 |
| code/modules/materials | 18 | 5644 | 310 | 281 | 1148 |
| code/modules/medicine | 16 | 1846 | 128 | 26 | 528 |
| code/modules/mfd | 8 | 6905 | 310 | 17 | 5203 |
| code/modules/multiz | 67 | 19548 | 1161 | 154 | 7105 |
| code/modules/nano | 28 | 2737 | 202 | 26 | 750 |
| code/modules/naval | 155 | 50445 | 2970 | 389 | 19174 |
| code/modules/nomad_raids | 10 | 2473 | 131 | 5 | 897 |
| code/modules/organs | 16 | 4434 | 235 | 75 | 1090 |
| code/modules/paintings | 6 | 2283 | 146 | 20 | 867 |
| code/modules/paperwork | 11 | 2363 | 153 | 13 | 957 |
| code/modules/persistence | 93 | 32565 | 1900 | 157 | 13948 |
| code/modules/player_activity | 1 | 489 | 41 | 1 | 230 |
| code/modules/player_changelog | 1 | 92 | 6 | 0 | 31 |
| code/modules/projectiles | 26 | 8488 | 325 | 370 | 2019 |
| code/modules/provinces | 12 | 3118 | 172 | 3 | 1174 |
| code/modules/reagents | 54 | 22722 | 1186 | 1242 | 5985 |
| code/modules/recognition | 4 | 1263 | 95 | 2 | 570 |
| code/modules/research_tree | 44 | 16716 | 779 | 61 | 6091 |
| code/modules/server_build | 2 | 348 | 18 | 0 | 134 |
| code/modules/space | 72 | 27287 | 1670 | 223 | 10254 |
| code/modules/statpanel | 1 | 206 | 8 | 1 | 67 |
| code/modules/storage_window | 12 | 2352 | 164 | 38 | 872 |
| code/modules/submarine | 13 | 6713 | 243 | 95 | 1258 |
| code/modules/surgery | 12 | 1876 | 136 | 39 | 707 |
| code/modules/tdm_barracks | 10 | 3580 | 234 | 83 | 1272 |
| code/modules/visibility | 7 | 2885 | 131 | 22 | 753 |
| code/modules/voice | 1 | 361 | 28 | 1 | 119 |
| code/modules/webhooks | 4 | 650 | 58 | 3 | 220 |
| code/modules/wiremod | 75 | 5995 | 477 | 92 | 2309 |
| code/modules/xgm | 2 | 412 | 25 | 3 | 55 |
| code/modules/zombie_city | 9 | 2652 | 131 | 19 | 945 |
| code/processes | 55 | 5832 | 403 | 54 | 1318 |
| code/root | 15 | 3548 | 47 | 8 | 662 |
| interface | 1 | 199 | 0 | 12 | 7 |
