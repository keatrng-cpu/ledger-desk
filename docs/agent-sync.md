# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `ed6ac0c`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `4eed73e`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `ed6ac0c`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `ed6ac0c` | 2026-12-08T14:07 | Dec 8 09:06 ET premarket (2nd run): canary re-verified clean, Tue two-way brief re-verified against files directly | M ai/DECISIONS.md, M ai/NOW.md |
| `4eed73e` | 2026-12-08T13:13 | week-ahead: restamp Dec 8 odds and range notes | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `15ca9eb` | 2026-12-08T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `ea01a19` | 2026-12-08T13:07 | Dec 8 08:05 ET premarket: canary clean, Tue two-way brief given ahead of FOMC/CPI week | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `7fc4e83` | 2026-12-07T21:51 | restamp Dec 7: no high-impact prints; NQ/ES expanded under prior-week lows, under-PWL holds; hike odds ~99% | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `86ae5d9` | 2026-12-07T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6d2ce88` | 2026-12-07T15:07 | Dec 7 10:06 ET mid-session: canary clean, A+-only-now-live + entry/scale rules restated | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `a09065f` | 2026-12-07T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `521d396` | 2026-12-07T14:07 | Dec 7 09:05 ET premarket (2nd run): canary re-verified clean, Mon range-build brief re-verified ahead of 09:30 Judas window | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `a7d2791` | 2026-12-07T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `df8f78e` | 2026-12-07T13:07 | Dec 7 08:05 ET premarket: canary clean, Dec MonthPlan gap confirmed closed, Mon range-build brief given ahead of FOMC/CPI week | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `18d3d3e` | 2026-12-06T22:16 | Sunday restamp: add Dec 7–11 FOMC/CPI week plan + Dec month plan | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `82c388e` | 2026-12-04T22:02 | restamp: stamp Fri NFP -6k actual; Sunday under-PWL plan holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `8b0934a` | 2026-12-04T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `98297d9` | 2026-12-04T14:07 | Dec 4 09:05 ET premarket (2nd run): canary clean, Fri NFP brief re-verified ahead of Judas, Dec MonthPlan gap re-flagged (4 days overdue) | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
