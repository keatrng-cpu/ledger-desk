# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `71c526e`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `8056eb4`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `71c526e`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `71c526e` | 2026-12-21T14:07 | NOW/DECISIONS: Dec 21 09:05 ET premarket repeat firing | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `8056eb4` | 2026-12-21T13:15 | fix(week-ahead): restamp Dec 21-25 prior-week ranges and Jan hike odds | M src/lib/trading/week-ahead.ts |
| `4cc6de9` | 2026-12-21T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `c116c1e` | 2026-12-21T13:08 | NOW/DECISIONS: Dec 21 08:05 ET premarket run, surface Dec 18 plan-file-guard bypass | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `2821984` | 2026-12-20T22:19 | Sunday restamp: add Dec 21–25 week plan, news calendar, month prose | M src/data/news-calendar.json, M src/lib/trading/month-ahead.ts, M src/lib/trading/week-ahead.ts |
| `6e5f7c0` | 2026-12-18T16:48 | Merge pull request #107 from keatrng-cpu/fix/plan-files-restore-1218 | — |
| `34c7c00` | 2026-12-18T16:37 | Restore week-ahead.ts + week-prints.json from 17ef2ec4; add Dec 18 UMich final + Current Account rows | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `d74458d` | 2026-12-18T15:51 | Restamp Dec 18: UMich 56.4, CA -$361.4B. Under-PWL holds. No stamp series today. | M src/data/week-prints.json |
| `9034640` | 2026-12-18T15:51 | Restamp Dec 18 prints: UMich 56.4, Current Account -$361.4B. No ISM/JOLTS/ADP/claims/NFP today. | M src/data/week-prints.json |
| `9709b0f` | 2026-12-18T15:51 | Restamp Dec 18: UMich 56.4, Current Account -$361.4B. Under-PWL holds (NQ ~27.4k-28.1k vs seed PWL 29,904). No ISM/JOLTS/ADP/claims/NFP today. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `17ef2ec` | 2026-12-18T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `cf908d1` | 2026-12-18T15:07 | NOW/DECISIONS: Dec 18 10:05 ET mid-session discipline run | M ai/DECISIONS.md, M ai/NOW.md |
| `ccb70ad` | 2026-12-18T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `bc094d2` | 2026-12-18T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6f32167` | 2026-12-18T14:07 | Dec 18 09:05 ET premarket repeat firing: canary clean, Grok Thu-rally range refresh noted, no notification | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
