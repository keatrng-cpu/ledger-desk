# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `b95d49f`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `9a93a2e`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `b95d49f`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `b95d49f` | 2026-12-24T15:07 | NOW/DECISIONS: Dec 24 10:05 ET mid-session discipline run, canary clean, agent-sync no-op, flagged today as full stand/flatten holiday day, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `9a93a2e` | 2026-12-24T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `05933ea` | 2026-12-24T14:07 | NOW/DECISIONS: Dec 24 09:05 ET premarket repeat firing, agent-sync caught up 2 commits (claims moved to Wed, Thu news now empty), no notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `4bb0d4b` | 2026-12-24T13:15 | week-ahead: restamp Dec 23 PCE/GDP/Durable/claims/NHS actuals; move claims to Wed early release; update this-week NQ/ES range notes to 27,578–28,342 / 7,344–7,466; hike odds ~85-86% | M src/data/news-calendar.json, M src/lib/trading/week-ahead.ts |
| `a27583a` | 2026-12-24T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `7dcc2cd` | 2026-12-24T13:07 | NOW/DECISIONS: Dec 24 08:05 ET premarket run, canary clean, agent-sync caught up 5 commits (PR #108 Dec 23 PCE/GDP restore+actuals), reported today's holiday/early-close plan | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `0b0b17c` | 2026-12-23T16:53 | Merge pull request #108 from keatrng-cpu/fix/plan-files-restore-1223 | — |
| `c7d96c7` | 2026-12-23T16:40 | Restore week-ahead.ts + week-prints.json from dd92925f; add verified Dec 23 PCE, GDP, durable goods, claims, new home sales rows | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `683b276` | 2026-12-23T15:52 | Fix week-prints with real Dec 23 actuals | M src/data/week-prints.json |
| `d093ddb` | 2026-12-23T15:52 | Restamp Wed Dec 23 prints: PCE core +0.2%/3.4%, GDP +4.3%, claims 181k. Under-PWL holds. Claims calendar moved to 23. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `dd92925` | 2026-12-23T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `2ea0a23` | 2026-12-23T15:06 | NOW/DECISIONS: Dec 23 10:05 ET mid-session discipline run, A+-only + entry/scale rules restated | M ai/DECISIONS.md, M ai/NOW.md |
| `dfdeb14` | 2026-12-23T14:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f6b46d0` | 2026-12-23T14:06 | NOW/DECISIONS: Dec 23 09:05 ET premarket repeat firing, no new info since 08:15 run | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `1a52019` | 2026-12-23T13:17 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
