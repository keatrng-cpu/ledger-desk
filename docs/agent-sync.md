# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `cd0a988`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `a29a078`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `cd0a988`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `cd0a988` | 2027-01-01T13:06 | NOW/DECISIONS: Jan 1 08:05 ET holiday check-in, canary clean, no session | M ai/DECISIONS.md, M ai/NOW.md |
| `a29a078` | 2026-12-31T21:51 | Restamp Dec 31 claims actual 188k; plan holds under-PWL | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `8ca1b9c` | 2026-12-31T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `2b78384` | 2026-12-31T15:07 | NOW/DECISIONS: Dec 31 10:05 ET mid-session discipline run, canary clean | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `9ca7b3d` | 2026-12-31T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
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

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
