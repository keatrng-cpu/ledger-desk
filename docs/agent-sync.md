# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `87eb067`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `5ed0bf5`. 11 commit(s) landed after it.
Bookmark after this run: `claude` → `87eb067`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `87eb067` | 2026-11-30T13:08 | Nov 30 08:06 ET premarket run: canary clean, December MonthPlan gap flagged | M ai/DECISIONS.md, M ai/NOW.md |
| `6548528` | 2026-11-29T16:21 | Sunday restamp: stamp Advance Goods Trade Oct actual -$149.5B (correct content) | M src/data/week-prints.json |
| `3618d5a` | 2026-11-29T16:20 | Sunday restamp: stamp Advance Goods Trade Oct actual -$149.5B | M src/data/week-prints.json |
| `765e60d` | 2026-11-27T16:44 | Merge pull request #99 from keatrng-cpu/fix/week-prints-restore-1127b | — |
| `a40f20f` | 2026-11-27T16:32 | Restore week-prints.json after the Nov 27 restamp gut | M src/data/week-prints.json |
| `5fa58e0` | 2026-11-27T15:51 | restamp 2026-11-27: no ISM/JOLTS/ADP/claims/NFP; thin bounce still under seed PWL | M src/data/week-prints.json |
| `b8946e1` | 2026-11-27T15:51 | restamp 2026-11-27: no ISM/JOLTS/ADP/claims/NFP; thin bounce still under seed PWL | M src/data/week-prints.json |
| `e319073` | 2026-11-27T11:13 | Merge pull request #98 from keatrng-cpu/fix/plan-files-restore-1127 | — |
| `6aae57f` | 2026-11-27T11:04 | Restamp Nov 23–27 ES high to 7,343 and add Thu ISM Services | M src/data/news-calendar.json, M src/lib/trading/week-ahead.ts |
| `e2bb919` | 2026-11-27T10:45 | Restore week-ahead.ts and news-calendar.json after the Nov 27 gut | M scripts/verify-news-ipo.mjs, M src/data/news-calendar.json, M src/lib/trading/week-ahead.ts |
| `26beabd` | 2026-11-27T15:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `5ed0bf5` | 2026-11-27T15:07 | Nov 27 10:06 ET session-partner run: canary still tripped (1hr+ unresolved), trader re-notified, sync bookmark | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `216a46c` | 2026-11-27T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f158bb1` | 2026-11-27T14:07 | Nov 27 09:06 ET session-partner run: integrity canary tripped, trader notified | M ai/DECISIONS.md, M ai/NOW.md |
| `5d55d66` | 2026-11-27T07:16 | Update week-ahead: stamp this-week ES high ~7334, add Nov30-Dec4 NFP week plan with prior PWH/PWL, extend news-calendar for ISM/JOLTS/ADP/claims/NFP. No invented prints. PATH floor 0.65 intact. | M src/data/news-calendar.json, M src/lib/trading/week-ahead.ts |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
