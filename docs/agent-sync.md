# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `a22eb04`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `c27b00b`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `a22eb04`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `a22eb04` | 2026-12-11T13:07 | Dec 11 08:05 ET premarket: canary clean, Grok's Dec 10 CPI-actuals restamp absorbed, Fri digest-day brief delivered (no scheduled news), standing session constraints restated, pushed notification | M ai/DECISIONS.md, M ai/NOW.md |
| `c27b00b` | 2026-12-10T21:51 | Restamp Dec 10: CPI -0.1%/3.7% core +0.2%/2.9%, claims 193k. Under-PWL holds. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `0198517` | 2026-12-10T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `decedf5` | 2026-12-10T15:07 | Dec 10 10:05 ET mid-session: canary clean, A+-only-now-live + entry/scale rules restated, news blackout confirmed ended, asked trader about open-position management, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `6d2b9d8` | 2026-12-10T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `1352940` | 2026-12-10T14:07 | Dec 10 09:05 ET premarket: canary clean at HEAD, but found week-ahead.ts went to 0 lines on main twice this morning (4th occurrence of recurring truncation, self-healed before this run) and guard script still doesn't block it; CPI-day brief delivered, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `52e9f7b` | 2026-12-10T13:09 | fix: restore week-ahead.ts with FOMC stamp and range notes | M src/lib/trading/week-ahead.ts |
| `6c4b13c` | 2026-12-10T07:09 | week-ahead: stamp FOMC +25bp actual and update Dec 7-11 range notes (under-PWL holds) | M src/lib/trading/week-ahead.ts |
| `bf085c4` | 2026-12-10T07:08 | week-ahead: stamp FOMC +25bp actual, update range notes for Dec 7-11 (under-PWL holds) | M src/lib/trading/week-ahead.ts |
| `259e411` | 2026-12-10T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `4799b10` | 2026-12-10T13:07 | Dec 10 08:05 ET premarket: canary clean, PR #103 restamp-gut fix confirmed, CPI-day A+-only brief delivered, guard-script bug carried forward, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `d051275` | 2026-12-09T16:45 | Merge pull request #103 from keatrng-cpu/fix/plan-files-restore-1209 | — |
| `3634eb8` | 2026-12-09T16:32 | verify-news-ipo: make the 'calendar ending within a week' fixture date-relative (calendar end minus 6 days); assertion unchanged | M scripts/verify-news-ipo.mjs |
| `aab6796` | 2026-12-09T16:32 | Restore week-prints.json and week-ahead.ts after the Dec 9 restamp gut; add Dec 9 FOMC decision, replace loose Dec 8 prints rows | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `b4b0ecf` | 2026-12-09T15:51 | Fix week-prints with real FOMC actual | M src/data/week-prints.json |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
