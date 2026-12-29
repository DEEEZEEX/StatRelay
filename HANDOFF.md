# StatRelay V6 handoff
Baseline: December 27, 2026 snapshot. Repository prepared December 29, 2026.
## Start here
Open dist/index.html for the offline V6 preview. No data key needed for this view. Node 22+ is required for backend tests and staging. Run node test.mjs from the project root. Configure SGO_API_KEY in the server environment only, then node server.mjs. See README.md for limits.
## Files
- dist/index.html, v6.js: main frontend, research, odds, Ask, dates and settings.
- dist/style.css, v4.css, v5.css, themes.css, brands.css, hd.css: layout, themes and embedded imagery.
- dist/snapshot.js, data.js, markets.js, football.js: local historical snapshot and sample data, not current live lines.
- server.mjs: provider normalization, pagination, cache, refresh, status and live HTML rendering.
- test.mjs: mocked provider checks, fixtures, stale prices and date handling.
## Status
Offline mode is interactive but coverage is incomplete. The live feed requires a key and commercial/public permissions appropriate to the selected provider. No actual feed call has been verified. The 90-second target is not guaranteed and likely exceeds typical free quota. The current deployment uses in-memory data and only mapped pregame full-game markets. Public asset rights are unverified. No betting execution or deposit features.
## Collaboration
Before editing, check the latest branch and commit. Preserve other work. Run tests, document the result and push the changes to a feature branch or agreed branch. Do not publish unverified claims or secrets. The user wants a free-first data budget and a private source repository.
