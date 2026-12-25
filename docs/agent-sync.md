# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `8f138cb`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `afff855`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `8f138cb`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `8f138cb` | 2026-12-25T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `afff855` | 2026-12-25T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `3d2188a` | 2026-12-25T14:06 | NOW/DECISIONS: Dec 25 09:05 ET premarket repeat firing, canary clean, agent-sync caught up Grok's cosmetic Thu-close range restamp, confirmed holiday closure unchanged, no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `dd94e16` | 2026-12-25T13:14 | week-ahead: restamp Dec 21-25 range through Thu early close | M src/lib/trading/week-ahead.ts |
| `b388cde` | 2026-12-25T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `c697f4d` | 2026-12-25T13:06 | NOW/DECISIONS: Dec 25 08:05 ET premarket run, canary clean, agent-sync caught up 3 commits (all prior run's own), confirmed full Christmas closure (kind: holiday, Stand. No PATH.), no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `62e86fa` | 2026-12-24T21:51 | restamp: 2026-12-24 no high-impact prints (claims already Wed) | M src/data/week-prints.json |
| `9fda8c1` | 2026-12-24T15:50 | restamp: 2026-12-24 no high-impact prints (claims already Wed) | M src/data/week-prints.json |
| `9961207` | 2026-12-24T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `b95d49f` | 2026-12-24T15:07 | NOW/DECISIONS: Dec 24 10:05 ET mid-session discipline run, canary clean, agent-sync no-op, flagged today as full stand/flatten holiday day, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `9a93a2e` | 2026-12-24T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `05933ea` | 2026-12-24T14:07 | NOW/DECISIONS: Dec 24 09:05 ET premarket repeat firing, agent-sync caught up 2 commits (claims moved to Wed, Thu news now empty), no notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `4bb0d4b` | 2026-12-24T13:15 | week-ahead: restamp Dec 23 PCE/GDP/Durable/claims/NHS actuals; move claims to Wed early release; update this-week NQ/ES range notes to 27,578–28,342 / 7,344–7,466; hike odds ~85-86% | M src/data/news-calendar.json, M src/lib/trading/week-ahead.ts |
| `a27583a` | 2026-12-24T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `7dcc2cd` | 2026-12-24T13:07 | NOW/DECISIONS: Dec 24 08:05 ET premarket run, canary clean, agent-sync caught up 5 commits (PR #108 Dec 23 PCE/GDP restore+actuals), reported today's holiday/early-close plan | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
