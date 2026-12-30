# NOW — ledger-desk current truth
**As of:** 2026-12-30 1:35 PM CT · **Maintainer:** Claude (session-partner), updated by Graph Keeper · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** checked at `6469c591`. **Plan-file incident resolved.** Both `src/lib/trading/week-ahead.ts` (1,451 lines) and `src/data/week-prints.json` (110 entries) are restored on `main`, and CI `check` passed on `6469c591`. Use the live plan files.

> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Plan files — restored by PR #109
PR [#109](https://github.com/keatrng-cpu/ledger-desk/pull/109) merged at 10:17 AM CT on Dec 30, restoring the files emptied by the Dec 29 restamps. It added the required `ops` and `outcomes` for `WEEK_DEC28_JAN1` and four sourced print rows for Dec 28 and Dec 29.

Do not rerun the previous recovery command (`git checkout 9e836da -- src/lib/trading/week-ahead.ts src/data/week-prints.json`). That commit predates the additions in PR #109, and restoring it now would remove them.

Open risk: direct API restamps can still overwrite these files, because `plan-file-guard.mjs` in CI detects a bad write only after it reaches `main`. Patch the existing plan files and run `node scripts/plan-file-guard.mjs --worktree` before pushing.

## This week — Dec 28-Jan1 (`WEEK_DEC28_JAN1`, thin year-end, closed Fri), all times ET
Mon range-build/selective (done). Tue quiet/selective (done, no high-impact). **Wed (today) FOMC Minutes 14:00 — no entry 13:45–14:15 and flatten before 13:45; A+ only on a clean post-14:00 second impulse + MSS; flatten by 15:00 unless BE; no carry into Thu/Fri** (confirmed in `news-calendar.json`: 2026-12-30 14:00 ET FOMC Minutes, high impact; no other high-impact print today). Thu Initial Jobless Claims 08:30, last cash day of 2026, flatten by 12:00, no new after 11:00. Fri New Year's Day fully closed. No multi-day holds this week per `asymmetry`. blake_mech longs stay paper per standing rule.
