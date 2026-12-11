# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `ddc8664`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `f54a26d`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `ddc8664`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `ddc8664` | 2026-12-11T15:06 | Dec 11 10:05 ET mid-session discipline: canary clean, A+-only-now-live + entry/scale rules restated, drawdown figure re-verified against entry-ticket.ts before relaying, asked trader about open-position management | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `f54a26d` | 2026-12-11T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `416cce5` | 2026-12-11T14:07 | Dec 11 09:05 ET premarket: canary clean at HEAD, but flagged 6th occurrence of truncation bug (Grok's own commit stubbed week-ahead.ts to PLACEHOLDER on main for ~3min, self-healed) and that the guard still isn't a blocking local hook; Fri digest-day brief delivered, standing constraints restated, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `fcd92e7` | 2026-12-11T07:16 | Fix Dec 7-11 week-ahead range notes: NQ low ~25,638, ES low ~6,990 | M src/lib/trading/week-ahead.ts |
| `628a1a4` | 2026-12-11T07:13 | Update Dec 7-11 week-ahead range notes for live NQ/ES lows | M src/lib/trading/week-ahead.ts |
| `ec8e45c` | 2026-12-11T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `a22eb04` | 2026-12-11T13:07 | Dec 11 08:05 ET premarket: canary clean, Grok's Dec 10 CPI-actuals restamp absorbed, Fri digest-day brief delivered (no scheduled news), standing session constraints restated, pushed notification | M ai/DECISIONS.md, M ai/NOW.md |
| `c27b00b` | 2026-12-10T21:51 | Restamp Dec 10: CPI -0.1%/3.7% core +0.2%/2.9%, claims 193k. Under-PWL holds. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `0198517` | 2026-12-10T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `decedf5` | 2026-12-10T15:07 | Dec 10 10:05 ET mid-session: canary clean, A+-only-now-live + entry/scale rules restated, news blackout confirmed ended, asked trader about open-position management, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `6d2b9d8` | 2026-12-10T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `1352940` | 2026-12-10T14:07 | Dec 10 09:05 ET premarket: canary clean at HEAD, but found week-ahead.ts went to 0 lines on main twice this morning (4th occurrence of recurring truncation, self-healed before this run) and guard script still doesn't block it; CPI-day brief delivered, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `52e9f7b` | 2026-12-10T13:09 | fix: restore week-ahead.ts with FOMC stamp and range notes | M src/lib/trading/week-ahead.ts |
| `6c4b13c` | 2026-12-10T07:09 | week-ahead: stamp FOMC +25bp actual and update Dec 7-11 range notes (under-PWL holds) | M src/lib/trading/week-ahead.ts |
| `bf085c4` | 2026-12-10T07:08 | week-ahead: stamp FOMC +25bp actual, update range notes for Dec 7-11 (under-PWL holds) | M src/lib/trading/week-ahead.ts |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
