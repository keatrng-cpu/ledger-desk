# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `9a40e57`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `3459df5`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `9a40e57`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `9a40e57` | 2026-12-03T14:08 | Dec 3 09:06 ET premarket: canary clean, Thu brief re-verified (dup of 08:06 ET run), Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `3459df5` | 2026-12-03T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `d23541d` | 2026-12-03T13:08 | Dec 3 08:06 ET pre-premarket: canary clean, Thu claims/ISM Services brief given, Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `d95e7b1` | 2026-12-02T21:52 | fix restamp 2026-12-02: correct ADP +76k stamp and week-ahead update; restore from bad placeholder push | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `20449a8` | 2026-12-02T15:51 | restamp 2026-12-02: ADP +76k mild miss (exp +80k / Oct rev +67k); Sunday under-PWL plan holds; hike odds ~91% 25bp | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `60421ac` | 2026-12-02T13:18 | week-ahead: stamp Tue ISM/JOLTS actuals, note this-week NQ range under PWL | M src/lib/trading/week-ahead.ts |
| `ad4b464` | 2026-12-02T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6900c61` | 2026-12-02T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `bf35d01` | 2026-12-02T13:08 | Dec 2 08:06 ET pre-premarket: canary clean, ADP blackout brief given, Dec MonthPlan gap re-flagged | M ai/DECISIONS.md, M ai/NOW.md |
| `d305fcb` | 2026-12-01T16:49 | Merge pull request #101 from keatrng-cpu/fix/week-prints-restore-1201 | — |
| `a458210` | 2026-12-01T16:37 | Restore week-prints.json after the Dec 1 restamp gut | M src/data/week-prints.json |
| `1581241` | 2026-12-01T15:51 | Fix restamp: full week-prints.json with Dec 1 ISM 55.4 and JOLTS 7.74M | M src/data/week-prints.json |
| `dcbab35` | 2026-12-01T15:51 | Restamp 2026-12-01: stamp ISM Mfg 55.4 and JOLTS 7.74M actuals | M src/data/week-prints.json |
| `d565c1c` | 2026-12-01T15:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `650224a` | 2026-12-01T15:07 | Dec 1 10:06 ET mid-session discipline: canary clean, A+-only/scale-rule reminder | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
