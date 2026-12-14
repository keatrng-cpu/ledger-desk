# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `c024532`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `ddc8664`. 8 commit(s) landed after it.
Bookmark after this run: `claude` → `c024532`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `c024532` | 2026-12-13T22:19 | Sunday restamp Dec 13 2026: add Dec 14–18 week plan, update calendar + Dec month prose | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `44e74bb` | 2026-12-11T21:52 | Add Dec 11 2026 no high-impact print entry | — |
| `b8ca05d` | 2026-12-11T21:51 | Restamp Fri Dec 11 session: NQ/ES under seed PWL, Sunday plan holds | M src/lib/trading/week-ahead.ts |
| `97bbc3c` | 2026-12-11T21:51 | Fix week-prints.json after bad restamp; add Dec 11 no-print entry | M src/data/week-prints.json |
| `5566903` | 2026-12-11T15:51 | Restamp Fri Dec 11 2026: no high-impact prints; NQ/ES session under seed PWL, Sunday under-PWL plan holds | M src/data/week-prints.json |
| `038274b` | 2026-12-11T09:56 | Merge pull request #104 from keatrng-cpu/fix/week-ahead-restore-1211 | — |
| `cda277c` | 2026-12-11T09:41 | Restore week-ahead.ts from ec8e45c7 + Dec 7-11 range notes | M src/lib/trading/week-ahead.ts |
| `c5268f5` | 2026-12-11T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `ddc8664` | 2026-12-11T15:06 | Dec 11 10:05 ET mid-session discipline: canary clean, A+-only-now-live + entry/scale rules restated, drawdown figure re-verified against entry-ticket.ts before relaying, asked trader about open-position management | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `f54a26d` | 2026-12-11T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `416cce5` | 2026-12-11T14:07 | Dec 11 09:05 ET premarket: canary clean at HEAD, but flagged 6th occurrence of truncation bug (Grok's own commit stubbed week-ahead.ts to PLACEHOLDER on main for ~3min, self-healed) and that the guard still isn't a blocking local hook; Fri digest-day brief delivered, standing constraints restated, pushed notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `fcd92e7` | 2026-12-11T07:16 | Fix Dec 7-11 week-ahead range notes: NQ low ~25,638, ES low ~6,990 | M src/lib/trading/week-ahead.ts |
| `628a1a4` | 2026-12-11T07:13 | Update Dec 7-11 week-ahead range notes for live NQ/ES lows | M src/lib/trading/week-ahead.ts |
| `ec8e45c` | 2026-12-11T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `a22eb04` | 2026-12-11T13:07 | Dec 11 08:05 ET premarket: canary clean, Grok's Dec 10 CPI-actuals restamp absorbed, Fri digest-day brief delivered (no scheduled news), standing session constraints restated, pushed notification | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
