# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `4799b10`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `d051275`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `4799b10`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `4799b10` | 2026-12-10T13:07 | Dec 10 08:05 ET premarket: canary clean, PR #103 restamp-gut fix confirmed, CPI-day A+-only brief delivered, guard-script bug carried forward, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `d051275` | 2026-12-09T16:45 | Merge pull request #103 from keatrng-cpu/fix/plan-files-restore-1209 | — |
| `3634eb8` | 2026-12-09T16:32 | verify-news-ipo: make the 'calendar ending within a week' fixture date-relative (calendar end minus 6 days); assertion unchanged | M scripts/verify-news-ipo.mjs |
| `aab6796` | 2026-12-09T16:32 | Restore week-prints.json and week-ahead.ts after the Dec 9 restamp gut; add Dec 9 FOMC decision, replace loose Dec 8 prints rows | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `b4b0ecf` | 2026-12-09T15:51 | Fix week-prints with real FOMC actual | M src/data/week-prints.json |
| `dbe9817` | 2026-12-09T15:51 | Restamp Dec 9 FOMC actual +25bps to 4.00-4.25% unanimous 12-0; under-PWL plan holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `e9e3e61` | 2026-12-09T15:51 | Restamp Dec 9 FOMC actual +25bps to 4.00-4.25% unanimous; under-PWL plan holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `acba308` | 2026-12-09T15:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `d610493` | 2026-12-09T15:07 | Dec 9 10:05 ET mid-session: canary clean, A+-only-now-live + entry/scale rules restated, FOMC 14:00/14:30 confirmed not yet in blackout, asked trader about open-position management, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `6eb7cc2` | 2026-12-09T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `382f2e8` | 2026-12-09T14:07 | Dec 9 09:05 ET premarket (2nd): canary re-verified clean (Grok restored week-ahead.ts in 2dc559d), FOMC-day brief delivered, guard-script bug flagged still-unfixed | M ai/DECISIONS.md, M ai/NOW.md |
| `2dc559d` | 2026-12-09T13:15 | Restamp Dec 9: restore week-ahead from 4eed73e + stamp Tue prints (Prod 4.9%/ULC -2.0%, Trade -$120.3B). Odds ~95-97% 25bp. Range holds under PWL. Next blackout FOMC 13:45. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `3de7552` | 2026-12-09T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `10542e0` | 2026-12-09T13:07 | Dec 9 08:05 ET premarket: CANARY TRIPPED, week-ahead.ts reduced to placeholder token | M ai/DECISIONS.md, M ai/NOW.md |
| `cc85c56` | 2026-12-08T15:51 | Restamp Dec 8: Prod 4.9% / ULC -2.0%, Trade -$120.3B, ADP weekly soft. Session stayed under PWL; Sunday under-PWL plan holds. Hike odds ~98-99% 25bp. Next blackout FOMC Wed 13:45. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
