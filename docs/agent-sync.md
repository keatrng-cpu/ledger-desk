# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `0120de0`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `020c460`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `0120de0`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `0120de0` | 2026-12-16T15:07 | Dec 16 10:05 ET mid-session discipline: canary clean, A+-only rules restated, exit-rules.ts figures corrected against scheduled prompt's unverified numbers | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `020c460` | 2026-12-16T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `5169bc4` | 2026-12-16T14:07 | Dec 16 09:05 ET premarket (repeat firing): canary clean, Retail Sales actual relayed from trader's own restamp, no notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `fe6a79e` | 2026-12-16T13:35 | Restamp Wed Dec 16 Retail Sales print + Empire; restore week-prints | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `e3d6f8b` | 2026-12-16T07:15 | Restamp Tue Dec 15 PPI/Empire prints in week-ahead and week-prints | M src/data/week-prints.json |
| `cfc54b6` | 2026-12-16T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `11ed856` | 2026-12-16T13:07 | Dec 16 08:05 ET premarket: canary clean, Wed Retail-Sales-day brief delivered | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `2cad2ee` | 2026-12-15T16:54 | Merge pull request #106 from keatrng-cpu/fix/week-prints-restore-1215 | — |
| `c7151e0` | 2026-12-15T16:42 | Restore week-prints.json from a1fb813b + Dec 15 PPI row | M src/data/week-prints.json |
| `2c21166` | 2026-12-15T15:51 | Restamp Dec 15 2026: PPI printed -0.1% MoM / core +0.4%. Under-PWL holds. No bias change. | M src/data/week-prints.json |
| `a1fb813` | 2026-12-15T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `457eef2` | 2026-12-15T15:06 | Dec 15 10:05 ET mid-session discipline: canary clean, A+-only rules restated, scale figures re-verified | M ai/DECISIONS.md, M ai/NOW.md |
| `53358eb` | 2026-12-15T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `e994b7f` | 2026-12-15T14:07 | Dec 15 09:05 ET premarket (repeat firing): canary clean, PPI-day brief re-delivered, no notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `163a300` | 2026-12-15T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
