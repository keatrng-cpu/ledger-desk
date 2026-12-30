# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `dfe10e8`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `d7e6810`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `dfe10e8`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `dfe10e8` | 2026-12-30T14:07 | NOW/DECISIONS: Dec 30 09:05 ET premarket run, canary STILL BROKEN (25h, third firing, into Minutes day itself), reported today's FOMC Minutes 14:00 plan from last-known-good + news-calendar cross-check, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `d7e6810` | 2026-12-30T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `bb0edff` | 2026-12-30T13:07 | NOW/DECISIONS: Dec 30 08:05 ET premarket run, canary STILL BROKEN (23h, into day 2), reported today's FOMC Minutes 14:00 plan from last-known-good + news-calendar cross-check, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `3b87736` | 2026-12-29T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f0abaf6` | 2026-12-29T15:06 | NOW/DECISIONS: Dec 29 10:05 ET mid-session run, canary STILL broken (2h unrestored), restated A+-only/entry/scale rules, asked open-position question, notified again | M ai/DECISIONS.md, M ai/NOW.md |
| `1d9dbc4` | 2026-12-29T14:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `9caf7cc` | 2026-12-29T14:07 | NOW/DECISIONS: Dec 29 09:05 ET run — integrity canary FAILED, week-ahead.ts + week-prints.json wiped on main, named last-good commit + restore command, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `71a11de` | 2026-12-29T07:15 | week-ahead: stamp Mon Advance Trade -162.7B and Dallas Fed -1.9; update Jan hike odds ~83-85% | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `f1d6215` | 2026-12-29T07:15 | week-ahead: stamp Mon Advance Trade -162.7B and Dallas Fed -1.9 | M src/data/week-prints.json |
| `8befe5f` | 2026-12-29T07:14 | week-ahead: stamp Mon Advance Trade -162.7B and Dallas Fed -1.9; update Jan hike odds to ~83-85% | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `31785ad` | 2026-12-29T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `457f4d2` | 2026-12-29T13:07 | NOW/DECISIONS: Dec 29 08:05 ET premarket run, canary clean, Tue quiet/selective, no high-impact news, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `9ce05aa` | 2026-12-28T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `50d64b7` | 2026-12-28T15:06 | NOW/DECISIONS: Dec 28 10:05 ET mid-session discipline run, canary clean, agent-sync no-op, restated A+-only/entry/scale rules, asked open-position question, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `e21da6f` | 2026-12-28T14:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
