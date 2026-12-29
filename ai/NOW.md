# NOW — ledger-desk current truth
**As of:** 2026-12-29 10:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** HEAD `1d9dbc4`. **CANARY STILL BROKEN at 10:05 ET — 2 hours unrestored.** week-ahead.ts is 0 lines, week-prints.json is 0 lines. main is broken right now, through the A+-only window.
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## ⚠️ ACTIVE INCIDENT (first seen 09:05 ET, STILL OPEN at 10:05 ET) — week-ahead.ts + week-prints.json wiped on main
Commits `8befe5f` and `71a11de` (author keatrng-cpu, ~08:14 ET today, between a prior `f1d6215` that only touched week-prints.json) replaced **both** `src/lib/trading/week-ahead.ts` (1440→0 lines) and `src/data/week-prints.json` (744→1 line) with the literal 9-byte string `see local` — not a recognized stub token, so `plan-file-guard.mjs` never ran against it (confirmed: re-running the guard over that exact range **would have blocked it** — "shrank from 71306 bytes to 9 bytes", "does not parse" — so the hook was bypassed or absent, not fooled). `month-ahead.ts` (961 lines) and `news-calendar.json` (727 lines) are untouched and fine. Last good commit: **`9e836da`** (Sunday restamp, Dec 27, 1440/744 lines). Restore:
```
git checkout 9e836da -- src/lib/trading/week-ahead.ts src/data/week-prints.json
```
Then re-stamp anything from the two bad commits worth keeping (Mon Advance Trade -162.7B, Dallas Fed -1.9, Jan hike odds ~83-85%) on top of the restored file — not done here, narration-only session, no restore pushed. Trader notified.

## This week — Dec 28-Jan1 (`WEEK_DEC28_JAN1`, thin year-end, closed Fri) — from last-known-good (9e836da), not the live (broken) file
Mon range-build/selective (done). Tue (today) quiet/selective, Case-Shiller/FHFA 09:00 medium only, no high-impact news. Wed FOMC Minutes 14:00 — A+ only into it, flatten by 15:00 unless BE, no carry into Thu/Fri. Thu Initial Jobless Claims 08:30, last cash day of 2026, flatten by 12:00, no new after 11:00. Fri New Year's Day fully closed. No multi-day holds this week per `asymmetry`. blake_mech longs stay paper per standing rule.

## Last decisions
## 2026-12-29 — 10:05 ET mid-session run: CANARY STILL BROKEN (2h unrestored) — re-verified week-ahead.ts/week-prints.json still 0 lines on HEAD 1d9dbc4, agent-sync confirms no new commits from either agent since the 09:05 ET alert, restore command unchanged (git checkout 9e836da -- src/lib/trading/week-ahead.ts src/data/week-prints.json), did not restore (narration-only); separately gave A+-only/entry/scale discipline reminders and asked the open-position question (no live data to answer it); notified loudly again
## 2026-12-29 — 09:05 ET run: INTEGRITY CANARY FAILED — week-ahead.ts + week-prints.json wiped to "see local" on main by commits 8befe5f/71a11de (~08:14 ET); guard would have blocked it (confirmed by re-running it), so it was bypassed; named last good commit 9e836da + exact restore command; did not restore (narration-only, no live data to re-verify against); notified loudly
## 2026-12-29 — Premarket 08:05 ET run, canary clean, agent-sync no-op (no new Grok commits since Sunday restamp), reported Tue quiet/selective + Case-Shiller 09:00 medium (no high-impact today), restated session constraints, notified
## 2026-12-28 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op (no new Grok commits), restated A+-only/entry/scale rules with their measured numbers, asked open-position question (no live data to answer it myself), notified
## 2026-12-28 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up only its own prior commit, no new Grok commits, WEEK_DEC28_JAN1 Mon entry unchanged, no notification (duplicate of 08:05 ET premarket)
