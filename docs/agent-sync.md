# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `6900c61`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `d305fcb`. 2 commit(s) landed after it.
Bookmark after this run: `claude` → `6900c61`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `6900c61` | 2026-12-02T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `bf35d01` | 2026-12-02T13:08 | Dec 2 08:06 ET pre-premarket: canary clean, ADP blackout brief given, Dec MonthPlan gap re-flagged | M ai/DECISIONS.md, M ai/NOW.md |
| `d305fcb` | 2026-12-01T16:49 | Merge pull request #101 from keatrng-cpu/fix/week-prints-restore-1201 | — |
| `a458210` | 2026-12-01T16:37 | Restore week-prints.json after the Dec 1 restamp gut | M src/data/week-prints.json |
| `1581241` | 2026-12-01T15:51 | Fix restamp: full week-prints.json with Dec 1 ISM 55.4 and JOLTS 7.74M | M src/data/week-prints.json |
| `dcbab35` | 2026-12-01T15:51 | Restamp 2026-12-01: stamp ISM Mfg 55.4 and JOLTS 7.74M actuals | M src/data/week-prints.json |
| `d565c1c` | 2026-12-01T15:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `650224a` | 2026-12-01T15:07 | Dec 1 10:06 ET mid-session discipline: canary clean, A+-only/scale-rule reminder | M ai/DECISIONS.md, M ai/NOW.md |
| `a860e13` | 2026-12-01T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `53eaad7` | 2026-12-01T14:07 | Dec 1 09:06 ET premarket: canary clean, verified Tue brief against files | M ai/DECISIONS.md, M ai/NOW.md |
| `134e786` | 2026-12-01T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `690d1ae` | 2026-12-01T13:07 | Dec 1 08:06 ET premarket: canary clean, ISM/JOLTS brief given, December MonthPlan gap now overdue | M ai/DECISIONS.md, M ai/NOW.md |
| `4074768` | 2026-11-30T21:52 | Resolve: keep restamp for Nov 30 no high-impact prints | — |
| `8bfb421` | 2026-11-30T21:51 | Restamp Nov 30 2026: no ISM/JOLTS/ADP/claims/NFP; session under PWL, Sunday plan holds | M src/data/week-prints.json |
| `c843191` | 2026-11-30T15:51 | Restamp Nov 30 2026: no ISM/JOLTS/ADP/claims/NFP; session under PWL, Sunday plan holds | M src/data/week-prints.json |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
