# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `be39289`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `059962d`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `be39289`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `be39289` | 2026-12-15T13:07 | Dec 15 08:05 ET premarket: canary clean, Tue PPI-day two-way brief delivered | M ai/DECISIONS.md, M ai/NOW.md |
| `059962d` | 2026-12-14T16:53 | Merge pull request #105 from keatrng-cpu/fix/plan-files-restore-1214 | — |
| `270b394` | 2026-12-14T16:41 | Restore plan files from 6be872e1 after the Dec 14 restamp gut | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `00661e4` | 2026-12-14T15:52 | Restore full week-prints.json and stamp Mon Dec 14 no-print + tape note | M src/data/week-prints.json |
| `363b948` | 2026-12-14T15:52 | Fix restamp: correct week-prints and week-ahead for Mon Dec 14 (no high-impact; tape inside prior-week). | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `1d721ce` | 2026-12-14T15:52 | Restamp Mon Dec 14: no high-impact prints; session inside prior-week under-PWL, Sunday range-build holds. Jan hike odds ~82-84%. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `6be872e` | 2026-12-14T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `e701664` | 2026-12-14T15:07 | Dec 14 10:05 ET mid-session discipline: canary clean, A+-only rules restated, scale-rule figures re-verified | M ai/DECISIONS.md, M ai/NOW.md |
| `5ff9a20` | 2026-12-14T15:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6720f0e` | 2026-12-14T15:06 | agent-sync: bookmark claude post-check 10:05 ET | M docs/agent-sync.json, M docs/agent-sync.md |
| `875a324` | 2026-12-14T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `04d01cf` | 2026-12-14T14:07 | Dec 14 09:05 ET premarket: canary re-verified clean, Mon brief unchanged | M ai/DECISIONS.md, M ai/NOW.md |
| `cebd440` | 2026-12-14T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f11de88` | 2026-12-14T13:07 | Dec 14 08:05 ET premarket: canary clean, Mon range-build brief delivered | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `c024532` | 2026-12-13T22:19 | Sunday restamp Dec 13 2026: add Dec 14–18 week plan, update calendar + Dec month prose | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
