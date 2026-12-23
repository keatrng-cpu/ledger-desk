# Agent sync

Grok and Claude share one `main`. Read this before editing. Regenerate it with `node scripts/agent-sync.mjs --agent grok` or `--agent claude`.

HEAD `2ea0a23`. Fetched origin. Local main matches origin.

## Since claude last looked

Bookmark was `dfdeb14`. 1 commit(s) landed after it.
Bookmark after this run: `claude` → `2ea0a23`.

## Last 15 commits

| SHA | When (UTC) | What | Files |
|---|---|---|---|
| `2ea0a23` | 2026-12-23T15:06 | NOW/DECISIONS: Dec 23 10:05 ET mid-session discipline run, A+-only + entry/scale rules restated | M ai/DECISIONS.md, M ai/NOW.md |
| `dfdeb14` | 2026-12-23T14:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `f6b46d0` | 2026-12-23T14:06 | NOW/DECISIONS: Dec 23 09:05 ET premarket repeat firing, no new info since 08:15 run | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `1a52019` | 2026-12-23T13:17 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `e19caa9` | 2026-12-23T13:17 | NOW/DECISIONS: Dec 23 08:15 ET premarket run, flagged imminent PCE/GDP cluster | M ai/DECISIONS.md, M ai/NOW.md |
| `06ad51c` | 2026-12-23T13:10 | week-ahead: refresh Dec 21-25 range notes to Mon–early Wed | M src/lib/trading/week-ahead.ts |
| `4df3e2b` | 2026-12-22T21:52 | Restamp Dec 22: CB Consumer Confidence 92.2 soft; under-PWL holds (NQ/ES still well under seed PWL). No ISM/JOLTS/ADP/claims/NFP today. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `2e8002a` | 2026-12-22T15:51 | Restamp Dec 22: CB Consumer Confidence 92.2 soft; under-PWL holds (NQ/ES still well under seed PWL). No ISM/JOLTS/ADP/claims/NFP today. | M src/data/week-prints.json, M src/lib/trading/week-ahead.ts |
| `2844d38` | 2026-12-22T15:17 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `3a283d1` | 2026-12-22T15:16 | NOW/DECISIONS: Dec 22 10:15 ET mid-session discipline run | M ai/DECISIONS.md, M ai/NOW.md |
| `db163e1` | 2026-12-22T14:17 | NOW/DECISIONS: Dec 22 09:15 ET premarket repeat firing | M ai/DECISIONS.md, M ai/NOW.md, M docs/agent-sync.json, M docs/agent-sync.md |
| `e537145` | 2026-12-22T13:15 | week-ahead: refresh Dec 21-25 prose for live range and Jan hike odds | M src/lib/trading/week-ahead.ts |
| `eedda2c` | 2026-12-22T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `de8cd07` | 2026-12-22T13:06 | agent-sync: bookmark claude post-push | M docs/agent-sync.json, M docs/agent-sync.md |
| `84a1631` | 2026-12-22T13:06 | NOW/DECISIONS: Dec 22 08:05 ET premarket run | M ai/DECISIONS.md, M ai/NOW.md |

## New files in those commits

None.

## Before you edit

- If origin is ahead, `git pull --rebase origin main`, then run this script again.
- A file in the table is unseen until you have read its diff: `git show SHA -- path`.
- Do not redo a commit already on main. Do not revert the other agent's commit to land yours.
- Push to `main` when the change is done, then run this script once more so the bookmark matches what you pushed.
