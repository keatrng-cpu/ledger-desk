# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `11ed856`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `2cad2ee`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `11ed856`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `11ed856` | 2026-12-16T13:07 | Dec 16 08:05 ET premarket: canary clean, Wed Retail-Sales-day brief delivered | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `2cad2ee` | 2026-12-15T16:54 | Merge pull request #106 from keatrng-cpu/fix/week-prints-restore-1215 | — |
| `c7151e0` | 2026-12-15T16:42 | Restore week-prints.json from a1fb813b + Dec 15 PPI row | M src/data/week-prints.json |
| `2c21166` | 2026-12-15T15:51 | Restamp Dec 15 2026: PPI printed -0.1% MoM / core +0.4%. Under-PWL holds. No bias change. | M src/data/week-prints.json |
| `a1fb813` | 2026-12-15T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `457eef2` | 2026-12-15T15:06 | Dec 15 10:05 ET mid-session discipline: canary clean, A+-only rules restated, scale figures re-verified | M ai/DECISIONS.md, M ai/NOW.md |
| `53358eb` | 2026-12-15T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `e994b7f` | 2026-12-15T14:07 | Dec 15 09:05 ET premarket (repeat firing): canary clean, PPI-day brief re-delivered, no notification | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `163a300` | 2026-12-15T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `be39289` | 2026-12-15T13:07 | Dec 15 08:05 ET premarket: canary clean, Tue PPI-day two-way brief delivered | M ai/DECISIONS.md, M ai/NOW.md |
| `059962d` | 2026-12-14T16:53 | Merge pull request #105 from keatrng-cpu/fix/plan-files-restore-1214 | — |
| `270b394` | 2026-12-14T16:41 | Restore plan files from 6be872e1 after the Dec 14 restamp gut | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `00661e4` | 2026-12-14T15:52 | Restore full week-prints.json and stamp Mon Dec 14 no-print + tape note | M src/data/week-prints.json |
| `363b948` | 2026-12-14T15:52 | Fix restamp: correct week-prints and week-ahead for Mon Dec 14 (no high-impact; tape inside prior-week). | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `1d721ce` | 2026-12-14T15:52 | Restamp Mon Dec 14: no high-impact prints; session inside prior-week under-PWL, Sunday range-build holds. Jan hike odds ~82-84%. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
