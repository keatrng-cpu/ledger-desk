# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `690d1ae`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `4074768`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `690d1ae`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `690d1ae` | 2026-12-01T13:07 | Dec 1 08:06 ET premarket: canary clean, ISM/JOLTS brief given, December MonthPlan gap now overdue | M ai/DECISIONS.md, M ai/NOW.md |
| `4074768` | 2026-11-30T21:52 | Resolve: keep restamp for Nov 30 no high-impact prints | — |
| `8bfb421` | 2026-11-30T21:51 | Restamp Nov 30 2026: no ISM/JOLTS/ADP/claims/NFP; session under PWL, Sunday plan holds | M src/data/week-prints.json |
| `c843191` | 2026-11-30T15:51 | Restamp Nov 30 2026: no ISM/JOLTS/ADP/claims/NFP; session under PWL, Sunday plan holds | M src/data/week-prints.json |
| `d16aa84` | 2026-11-30T10:17 | Merge pull request #100 from keatrng-cpu/fix/week-prints-restore-1130 | — |
| `b3c776e` | 2026-11-30T10:07 | Restamp Fri Nov 27 Advance Goods Trade to the Census actual | M src/data/week-prints.json |
| `4f26dcb` | 2026-11-30T09:51 | Restore week-prints.json after the Nov 29 Sunday restamp gut | M src/data/week-prints.json |
| `3aff33a` | 2026-11-30T15:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `5337616` | 2026-11-30T15:08 | Nov 30 10:06 ET mid-session discipline: canary clean, A+-only reminder | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `ea8fb10` | 2026-11-30T14:12 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `b030d83` | 2026-11-30T14:12 | Nov 30 09:06 ET premarket repeat: canary clean, no new finding | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `dab89e9` | 2026-11-30T13:09 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `87eb067` | 2026-11-30T13:08 | Nov 30 08:06 ET premarket run: canary clean, December MonthPlan gap flagged | M ai/DECISIONS.md, M ai/NOW.md |
| `6548528` | 2026-11-29T16:21 | Sunday restamp: stamp Advance Goods Trade Oct actual -$149.5B (correct content) | M src/data/week-prints.json |
| `3618d5a` | 2026-11-29T16:20 | Sunday restamp: stamp Advance Goods Trade Oct actual -$149.5B | M src/data/week-prints.json |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
