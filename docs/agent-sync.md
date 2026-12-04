# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `98297d9`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `7d3285f`. 2 commit(s) landed after it.
Bookmark after this run: `claude` → `98297d9`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `98297d9` | 2026-12-04T14:07 | Dec 4 09:05 ET premarket (2nd run): canary clean, Fri NFP brief re-verified ahead of Judas, Dec MonthPlan gap re-flagged (4 days overdue) | M ai/DECISIONS.md, M ai/NOW.md |
| `2761eb0` | 2026-12-04T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `7d3285f` | 2026-12-04T13:07 | Dec 4 08:05 ET premarket: canary clean, Fri NFP brief given, Dec MonthPlan gap re-flagged (4 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `589b2c7` | 2026-12-03T21:52 | Restamp 2026-12-03: claims 181k (lowest since 1969), ISM Services 55.8; Sunday under-PWL holds (NQ/ES still well under seed PWL) | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `fe663e1` | 2026-12-03T15:51 | Restamp 2026-12-03 prints: claims 181k, ISM Services 55.8 | M src/data/week-prints.json |
| `ef1767b` | 2026-12-03T15:51 | Restamp 2026-12-03: claims 181k (lowest since 1969), ISM Services 55.8; Sunday under-PWL holds (NQ/ES still well under seed PWL) | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `51af0fd` | 2026-12-03T15:51 | Restamp 2026-12-03: claims 181k, ISM Services 55.8; Sunday under-PWL holds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `366b3ba` | 2026-12-03T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `9a40e57` | 2026-12-03T14:08 | Dec 3 09:06 ET premarket: canary clean, Thu brief re-verified (dup of 08:06 ET run), Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `3459df5` | 2026-12-03T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `d23541d` | 2026-12-03T13:08 | Dec 3 08:06 ET pre-premarket: canary clean, Thu claims/ISM Services brief given, Dec MonthPlan gap re-flagged (3 days overdue) | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `d95e7b1` | 2026-12-02T21:52 | fix restamp 2026-12-02: correct ADP +76k stamp and week-ahead update; restore from bad placeholder push | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `20449a8` | 2026-12-02T15:51 | restamp 2026-12-02: ADP +76k mild miss (exp +80k / Oct rev +67k); Sunday under-PWL plan holds; hike odds ~91% 25bp | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `60421ac` | 2026-12-02T13:18 | week-ahead: stamp Tue ISM/JOLTS actuals, note this-week NQ range under PWL | M src/lib/trading/week-ahead.ts |
| `ad4b464` | 2026-12-02T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
