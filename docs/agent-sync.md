# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `3a283d1`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `e537145`. 2 commit(s) landed after it.
Bookmark after this run: `claude` → `3a283d1`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `3a283d1` | 2026-12-22T15:16 | NOW/DECISIONS: Dec 22 10:15 ET mid-session discipline run | M ai/DECISIONS.md, M ai/NOW.md |
| `db163e1` | 2026-12-22T14:17 | NOW/DECISIONS: Dec 22 09:15 ET premarket repeat firing | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `e537145` | 2026-12-22T13:15 | week-ahead: refresh Dec 21-25 prose for live range and Jan hike odds | M src/lib/trading/week-ahead.ts |
| `eedda2c` | 2026-12-22T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `de8cd07` | 2026-12-22T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `84a1631` | 2026-12-22T13:06 | NOW/DECISIONS: Dec 22 08:05 ET premarket run | M ai/DECISIONS.md, M ai/NOW.md |
| `bb742d1` | 2026-12-21T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `e5b8d4b` | 2026-12-21T15:07 | NOW/DECISIONS: Dec 21 10:05 ET mid-session discipline run | M ai/DECISIONS.md, M ai/NOW.md |
| `ff11098` | 2026-12-21T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `71c526e` | 2026-12-21T14:07 | NOW/DECISIONS: Dec 21 09:05 ET premarket repeat firing | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `8056eb4` | 2026-12-21T13:15 | fix(week-ahead): restamp Dec 21-25 prior-week ranges and Jan hike odds | M src/lib/trading/week-ahead.ts |
| `4cc6de9` | 2026-12-21T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `c116c1e` | 2026-12-21T13:08 | NOW/DECISIONS: Dec 21 08:05 ET premarket run, surface Dec 18 plan-file-guard bypass | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `2821984` | 2026-12-20T22:19 | Sunday restamp: add Dec 21–25 week plan, news calendar, month prose | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `6e5f7c0` | 2026-12-18T16:48 | Merge pull request #107 from keatrng-cpu/fix/plan-files-restore-1218 | — |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
