---
name: site-checks
description: Build the Civ13 website locally and run the checks CI runs (build contract, roadmap, calendar, map explorer, Player Help, previews, architecture atlas, Worker tests), choosing the ones that cover the change. Use before pushing any change to this repository.
---

# Building and checking the site

Ruby 3.3 and Bundler 2.7.2, Node 22, Python 3. Install once with
`bundle install` (committed lockfile; never hand-edit `Gemfile.lock`).

```bash
bundle exec ruby tools/check_build_contract.rb
bundle exec jekyll build                 # writes _site/
```

Then run the checks for what you touched (all of them for layout, include or
config changes). These mirror `.github/workflows/jekyll-build.yml`:

| Area | Commands |
| --- | --- |
| Roadmap | `node --test tools/test_roadmap.cjs` and `node tools/check_roadmap.cjs _site` |
| Calendar | `node tools/calendar/build.cjs --check`, `node --test tools/test_calendar.cjs tools/test_discord_calendar.cjs`, `python3 -m unittest discover -s tools -p 'test_calendar_html.py'` |
| Map explorer | `node tools/map-explorer/build.cjs --check` and `node --test tools/map-explorer/test.cjs` |
| Player Help, monitoring | `node --test tools/test_player_help.cjs tools/test_monitoring.cjs`, `node tools/monitoring/check.cjs`, `python3 tools/check_player_help.py _site` |
| Hosted BYOND join pages | `python3 tools/test_persistence_join.py` and `python3 tools/test_persistence_join.py _site` (every BYOND game hosted through the BYOND server manager needs a `<slug>/index.html` static redirect page to its front-door `byond://` address and an entry in `HOSTED_JOIN_PAGES`) |
| Previews | `python3 tools/check_site_previews.py _site` and `python3 tools/test_previews.py` |
| Architecture atlas | `python3 tools/check_architecture_atlas.py _site` |

The Worker under `workers/public-services/` has its own README and tests and
is not part of the Jekyll build. Files that should not be published go in
`exclude:` in `_config.yml`.

Report each command and its result in the PR; say which checks you did not
run and why.
