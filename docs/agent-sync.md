# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `bc094d2`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `909712b`. 2 commit(s) landed after it.
Bookmark after this run: `claude` → `bc094d2`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `bc094d2` | 2026-12-18T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6f32167` | 2026-12-18T14:07 | Dec 18 09:05 ET premarket repeat firing: canary clean, Grok Thu-rally range refresh noted, no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `909712b` | 2026-12-18T13:20 | week-ahead: refresh Dec 14-18 live range notes after Thu rally | M src/lib/trading/week-ahead.ts |
| `2139471` | 2026-12-18T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `8aea9c7` | 2026-12-18T13:08 | NOW.md: bump HEAD ref after agent-sync bookmark commit | M ai/NOW.md |
| `d4332b4` | 2026-12-18T13:08 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `b21a1c0` | 2026-12-18T13:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `6f2bf52` | 2026-12-18T13:07 | Dec 18 08:05 ET premarket: canary clean, Grok Dec 17 actuals restamp noted, Fri UMich/selective-digest brief delivered, notified | M ai/DECISIONS.md, M ai/NOW.md |
| `f974b1f` | 2026-12-17T21:51 | Restamp Dec 17 2026: claims 181k soft; under-PWL holds (NQ/ES still well under seed PWL) | M src/lib/trading/week-ahead.ts |
| `b4f0efb` | 2026-12-17T21:51 | Restamp Dec 17 2026: claims 181k soft; under-PWL holds | M src/data/week-prints.json |
| `3e6afac` | 2026-12-17T15:51 | Restamp Dec 17 2026: claims 181k soft; under-PWL holds (NQ/ES still well under seed PWL) | M src/data/week-prints.json |
| `3c8fcbd` | 2026-12-17T15:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `db433d3` | 2026-12-17T15:06 | Dec 17 10:05 ET mid-session discipline: canary clean, A+-only/CE/scale rules restated, no notification | M ai/DECISIONS.md, M ai/NOW.md |
| `f3d25ba` | 2026-12-17T14:07 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `27213c5` | 2026-12-17T14:07 | Dec 17 09:05 ET premarket repeat firing: canary clean, Grok range-note restamp noted, no notification | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
