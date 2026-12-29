---
layout: default
title: "Validation and reproduction"
permalink: /architecture/validation/
description: "Source-pinned Civ13 architecture, UML diagrams, evidence boundaries and downloadable audit artifacts."
image:
  path: /public/img/architecture-overview.png
  width: 1922
  height: 573
  alt: Civ13 architecture component overview
---

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)

# Validation and reproducibility

## 29 December 2026 refresh

Source pin: [350c19b05679722ba0acab6c15bea48ee1a0d7a7](https://github.com/Civ13/Civ13/tree/350c19b05679722ba0acab6c15bea48ee1a0d7a7) (with shared `core/` submodule [3124fff58885f74df0f879ac292bce92ced34fad](https://github.com/valzargaming/civ13-core/tree/3124fff58885f74df0f879ac292bce92ced34fad)). Companion declaration reference: [Civ13 source API reference](https://civ13.github.io/Civ13/).

Executed: the lexical inventory scripts ran over all 5,138 tracked Civ13 DM files (plus 128 verified `#include` edges into the `core/` submodule), passing all accounting checks (unique paths, every literal include exists, four declaration anchors, three call anchors, two excluded-feature anchors). The runtime and research extractor found 54 direct `/process` setups, 184 research nodes and 235 prerequisite edges with zero unresolved or duplicate ids. Python AST parsing covered 46,618 function/class declarations across 3,708 support files with zero parse errors.

Re-trace, same day: every claim in the 18 UML diagrams and the audit, runtime and persistence reports was checked against `350c19b05679` (and `civ13-core` `3124fff58885`) and updated where the code changed (including the shared `core/` scheduler and adapters, 20-minute occupied checkpoints, live stream handovers, shared group builds, stake-filtered wildlife saves and bulk startup lighting). `validate_artifacts.py` checked 272 commit-pinned source links across the bundle's Markdown files for file existence and valid line ranges with zero errors. All 18 UML views were rendered to SVG and PNG with PlantUML 1.2025.10 and OpenJDK 21, and the lighting call-candidate and research-prerequisite graphs were rendered with Graphviz `dot`, producing 20 valid XML SVGs with zero syntax errors or active scripts. ReportLab packaged the 19-page PDF atlas and the complete evidence ZIP.

Earlier snapshots remain untouched under `/public/architecture/2026-12-14/` (`c03394dcc22a`) and `/public/architecture/2026-10-20/` (`5bf351248de6`), with their original SHA-256 digests pinned by `tools/check_architecture_atlas.py`.

## 14 December 2026 refresh

Source pin: [c03394dcc22ab0f8d19a013fe5d58efa4d6c4135](https://github.com/Civ13/Civ13/tree/c03394dcc22ab0f8d19a013fe5d58efa4d6c4135).

Executed: the October inventory scripts re-ran over all 4,391 tracked DM files in about 45 seconds, with the same accounting checks passing. The research and process extractor found 183 research nodes, 234 prerequisite edges, no unresolved or duplicate ids, and 48 direct process setups. Python AST parsing covered 39,374 function/class declarations with zero parse errors, and 150 source links pinned to `c03394dcc22a` passed validation.

## 20 October 2026 baseline

Source pin: `5bf351248de6050876fe5b53f91209a970cc5668`, audit date 2026-10-20 (1,462 tracked DM files, 93 research registrations, 99 prerequisite edges, 37 direct process setups, 2,036 Python AST declarations, 215 commit-pinned report source links).

## Not claimed

No BYOND compiler, DreamDaemon, live server, connected client, save round trip, gameplay assertion, performance benchmark, deployed bridge or external model was run for the static UML trace. No exact compiler CFG, complete virtual dispatch solution, runtime path coverage, security certification or exhaustive behavioral verification is claimed. For preprocessor-parsed DM symbol documentation, consult the separate `dmdoc`-generated [Civ13 source API reference](https://civ13.github.io/Civ13/).

## Render commands

Use an official PlantUML 1.2025.10 jar, Java and Graphviz:

    java -Djava.awt.headless=true -jar plantuml.jar -tsvg 'OUTPUT_ROOT/**/*.puml'
    java -Djava.awt.headless=true -jar plantuml.jar -tpng 'OUTPUT_ROOT/**/*.puml'
    dot -Tsvg INPUT.dot -o OUTPUT.svg
    python3 tools/build_atlas.py OUTPUT_ROOT

Inventory and report link checks (ensure `git submodule update --init --recursive` in `SOURCE_ROOT` first):

    python3 tools/build_inventory.py SOURCE_ROOT OUTPUT_ROOT/inventory
    python3 tools/summarize_inventory.py SOURCE_ROOT OUTPUT_ROOT
    python3 tools/check_inventory.py OUTPUT_ROOT/inventory
    python3 tools/validate_artifacts.py SOURCE_ROOT OUTPUT_ROOT

Runtime-specific extractor:

    python3 tools/build_runtime_artifacts.py --source SOURCE_ROOT --output OUTPUT_ROOT/runtime

The scripts operate on source and artifacts only. Dependencies for PDF packaging are Pillow and ReportLab; core inventory uses the Python standard library. No paid services or cloud rendering endpoints are needed.

[Atlas home]({{ '/architecture/' | relative_url }}) · [Diagrams]({{ '/architecture/diagrams/' | relative_url }}) · [Audit]({{ '/architecture/audit/' | relative_url }}) · [Runtime]({{ '/architecture/runtime/' | relative_url }}) · [Persistence & services]({{ '/architecture/persistence/' | relative_url }}) · [Coverage]({{ '/architecture/coverage/' | relative_url }}) · [Validation]({{ '/architecture/validation/' | relative_url }}) · [API reference](https://civ13.github.io/Civ13/)
