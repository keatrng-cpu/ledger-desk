# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `601356d`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `e252399`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `601356d`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `601356d` | 2026-12-28T14:06 | NOW/DECISIONS: Dec 28 09:05 ET premarket repeat firing, canary clean, no new info vs 08:05 run, no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `e252399` | 2026-12-28T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `8a6e3d1` | 2026-12-28T13:07 | NOW/DECISIONS: Dec 28 08:05 ET premarket run, first trading day back, WEEK_DEC28_JAN1 in force, canary clean, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `f371107` | 2026-12-28T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `9e836da` | 2026-12-27T22:17 | Sunday restamp: add Dec 28–Jan 1 week plan + Jan 2027 month plan | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `cae5f29` | 2026-12-25T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `c26e244` | 2026-12-25T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `93acb6d` | 2026-12-25T15:06 | NOW/DECISIONS: Dec 25 10:05 ET mid-session discipline run, canary clean, agent-sync no-op, confirmed full Christmas closure (not early-close), no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `8f138cb` | 2026-12-25T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `afff855` | 2026-12-25T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `3d2188a` | 2026-12-25T14:06 | NOW/DECISIONS: Dec 25 09:05 ET premarket repeat firing, canary clean, agent-sync caught up Grok's cosmetic Thu-close range restamp, confirmed holiday closure unchanged, no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `dd94e16` | 2026-12-25T13:14 | week-ahead: restamp Dec 21-25 range through Thu early close | M src/lib/trading/week-ahead.ts |
| `b388cde` | 2026-12-25T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `c697f4d` | 2026-12-25T13:06 | NOW/DECISIONS: Dec 25 08:05 ET premarket run, canary clean, agent-sync caught up 3 commits (all prior run's own), confirmed full Christmas closure (kind: holiday, Stand. No PATH.), no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `62e86fa` | 2026-12-24T21:51 | restamp: 2026-12-24 no high-impact prints (claims already Wed) | M src/data/week-prints.json |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
