# StatRelay V6 · Release candidate
This private evaluation build contains two modes. Launch the connected server for staging. Opening dist/index.html directly uses an offline December 27, 2026 sample. Never serve dist as the live site.

## Connected staging
Use Node.js 22 or newer. There are no external npm packages. Run node test.mjs and provide SGO_API_KEY through your host's secret manager before running node server.mjs. The default listener is 127.0.0.1 on PORT 8080. Set HOST for your deployment environment. Use a single persistent process behind HTTPS. Check /status for fresh, updated, lastHistory and warnings. Never put credentials in browser code.

The SportsGameOdds v2 events adapter requests NFL, NBA, NHL, EPL, LA_LIGA and BUNDESLIGA. It targets a 90-second refresh for the rolling schedule, full-game pregame lines, alternate lines and recent finals. Today and seven more Eastern dates are selectable. Lines disappear after three minutes without a successful refresh. The historical pass requests up to 100 days every six hours. Memory resets on restart. Active input or an open dialog pauses page replacement and offers a manual refresh. Saved slip prices are historical selections and must be rechecked.

## Before public launch
- Verify plan access, request costs, monthly object limits, redistribution rights, provider latency and rate limits for all six competitions. Backfill and alternate lines can consume significant quota. The adapter was tested with fixtures only.
- Compare each league with source schedules, completed box scores, withdrawn markets and multiple book prices. Confirm player IDs and positions. Unknown positions can be unclassified or inferred. Similar names, postponed games, transfers and corrections need staging checks.
- Only full-game over/under player props, game or team totals, spreads and moneylines are mapped. In-play, period and other exotic markets are excluded. Current feed timestamps indicate the time of retrieval. Source updates can lag. A successful response does not guarantee complete event coverage.
- Run load tests, monitor memory and page sizes, add durable caching and alerts for empty leagues, stale results, quota errors and timeouts. Review deployment security and privacy. Clear the editorial photographs, logos and data rights or replace those assets before distributing.
- Ask uses local rules over available logs. Test averages, thresholds, opponent splits and comparisons against independent results. An unsupported split or compound question can still be misinterpreted. There is no external language model or wager submission.

## Reference
https://sportsgameodds.com/docs/endpoints/getEvents
https://sportsgameodds.com/docs/data-types/stats
https://sportsgameodds.com/docs/info/v1-to-v2

