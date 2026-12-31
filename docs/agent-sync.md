# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `47f556c`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `109f871`. 8 commit(s) landed after it.
Bookmark after this run: `claude` → `47f556c`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `47f556c` | 2026-12-31T14:07 | NOW/DECISIONS: Dec 31 09:05 ET premarket run, canary clean | M ai/DECISIONS.md, M ai/NOW.md |
| `93e4139` | 2026-12-30T21:51 | Restamp Dec 30: FOMC Minutes actual (almost all further hikes), under-PWL holds, Jan odds unchanged ~85% | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `d9374e0` | 2026-12-30T13:35 | NOW/DECISIONS: record plan files restored by PR #109 | M ai/DECISIONS.md, M ai/NOW.md |
| `6469c59` | 2026-12-30T10:17 | Merge pull request #109 from keatrng-cpu/fix/plan-files-restore-1230 | — |
| `e7c5783` | 2026-12-30T09:53 | Restore week-ahead.ts + week-prints.json from 31785ad3; add ops/outcomes to WEEK_DEC28_JAN1; add verified Dec 28/29 prints | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `cdfef8c` | 2026-12-30T09:39 | Merge remote-tracking branch 'origin/main' into fix/plan-files-restore-1230 | — |
| `7d6c609` | 2026-12-30T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `109f871` | 2026-12-30T15:07 | NOW/DECISIONS: Dec 30 10:05 ET mid-session run, canary STILL BROKEN (~26h unrestored, fifth straight firing, now ~4h from Minutes), gave A+-only-live/entry/scale discipline reminders, asked open-position question, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `256b706` | 2026-12-30T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `dfe10e8` | 2026-12-30T14:07 | NOW/DECISIONS: Dec 30 09:05 ET premarket run, canary STILL BROKEN (25h, third firing, into Minutes day itself), reported today's FOMC Minutes 14:00 plan from last-known-good + news-calendar cross-check, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `eb04b9e` | 2026-12-30T07:59 | Restore week-ahead.ts + week-prints.json from 9e836da; add Dec 28 Advance Trade and Dallas Fed prints and Dec 29 Jan hike odds | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `d7e6810` | 2026-12-30T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `bb0edff` | 2026-12-30T13:07 | NOW/DECISIONS: Dec 30 08:05 ET premarket run, canary STILL BROKEN (23h, into day 2), reported today's FOMC Minutes 14:00 plan from last-known-good + news-calendar cross-check, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `3b87736` | 2026-12-29T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f0abaf6` | 2026-12-29T15:06 | NOW/DECISIONS: Dec 29 10:05 ET mid-session run, canary STILL broken (2h unrestored), restated A+-only/entry/scale rules, asked open-position question, notified again | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
