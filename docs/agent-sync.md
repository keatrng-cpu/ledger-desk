# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `df8f78e`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `18d3d3e`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `df8f78e`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `df8f78e` | 2026-12-07T13:07 | Dec 7 08:05 ET premarket: canary clean, Dec MonthPlan gap confirmed closed, Mon range-build brief given ahead of FOMC/CPI week | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `18d3d3e` | 2026-12-06T22:16 | Sunday restamp: add Dec 7–11 FOMC/CPI week plan + Dec month plan | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `82c388e` | 2026-12-04T22:02 | restamp: stamp Fri NFP -6k actual; Sunday under-PWL plan holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `8b0934a` | 2026-12-04T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `98297d9` | 2026-12-04T14:07 | Dec 4 09:05 ET premarket (2nd run): canary clean, Fri NFP brief re-verified ahead of Judas, Dec MonthPlan gap re-flagged (4 days overdue) | M ai/DECISIONS.md, M ai/NOW.md |
| `2761eb0` | 2026-12-04T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `7d3285f` | 2026-12-04T13:07 | Dec 4 08:05 ET premarket: canary clean, Fri NFP brief given, Dec MonthPlan gap re-flagged (4 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `589b2c7` | 2026-12-03T21:52 | Restamp 2026-12-03: claims 181k (lowest since 1969), ISM Services 55.8; Sunday under-PWL holds (NQ/ES still well under seed PWL) | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `fe663e1` | 2026-12-03T15:51 | Restamp 2026-12-03 prints: claims 181k, ISM Services 55.8 | M src/data/week-prints.json |
| `ef1767b` | 2026-12-03T15:51 | Restamp 2026-12-03: claims 181k (lowest since 1969), ISM Services 55.8; Sunday under-PWL holds (NQ/ES still well under seed PWL) | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `51af0fd` | 2026-12-03T15:51 | Restamp 2026-12-03: claims 181k, ISM Services 55.8; Sunday under-PWL holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `366b3ba` | 2026-12-03T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `9a40e57` | 2026-12-03T14:08 | Dec 3 09:06 ET premarket: canary clean, Thu brief re-verified (dup of 08:06 ET run), Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `3459df5` | 2026-12-03T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `d23541d` | 2026-12-03T13:08 | Dec 3 08:06 ET pre-premarket: canary clean, Thu claims/ISM Services brief given, Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
