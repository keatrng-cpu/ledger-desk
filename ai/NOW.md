# NOW — ledger-desk current truth
**As of:** 2026-12-01 10:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `a860e13` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (956 lines), `month-ahead.ts` (675 lines), `news-calendar.json` intact at HEAD. No truncation on this run.

## Open gap — December MonthPlan missing (now live, not just upcoming)
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` — no `MONTH_DEC_2026`. Overdue per the Sunday-restamp protocol since the month rolled Dec 1. Re-flagged again this run, unchanged since the 08:06 ET check.

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30: Neutral / range-build, no high-impact. Ran clean.
- **Tue Dec 1 (today):** Event/selective. ISM Manufacturing PMI (Nov) + JOLTS Job Openings (Oct), both 10:00 ET high-impact. Stand 9:45–10:15 ET. Skip-if: no raid of prior-week extremes, no clear MSS after. Mechanical only on prior-week H/L raid + MSS after prints.
- Wed Dec 2: ADP (Nov) 08:15 ET. Blackout 8:00–8:45.
- Thu Dec 3: Claims 08:30 + ISM Services (Nov) 10:00. No multi-day swing into Fri.
- Fri Dec 4: NFP 08:30 — the week's event. Blackout 8:15–9:00. A+ only after 10:00. Flatten into weekend.
- Dec hike odds last stamped ~98% 25bp (CME FedWatch as of Nov 25–26) — not refreshed since.
- Prior week (Nov 23–27) stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343).
- **09:06 ET run (premarket, Dec 1):** canary re-checked clean (956/675 lines, 8 recent commits all normal restamp/sync activity). Verified today's brief directly against week-ahead.ts:777-789 and news-calendar.json:477-487 (ISM + JOLTS both 10:00 ET) rather than from memory alone. Confirmed MONTH_PLANS still has no MONTH_DEC_2026 (month-ahead.ts:536). Gave file-sourced premarket brief + standing CLAUDE.md session constraints. No live gateway — narration only. No new finding vs the 08:06 ET run; no notification sent (nothing changed).
- **10:06 ET run (mid-session, Dec 1):** canary re-checked clean (956/675 lines; git log last 8 commits = agent-sync bookmarks + the 08:06/09:06 ET entries, nothing abnormal). Gave the A+-only-after-10:00 reminder, restated entry rule (rest limit at CE, never pay print) and scale rule (+0.50R/t measured vs −0.42/−0.07/−0.30R for the rejected alternatives), and asked whether an open position's management matches 50%-off-at-T1/stop-to-BE/runner-to-T2. No live gateway — could not check an actual open position myself, so left that question to the trader. No new finding vs 09:06 ET; no notification sent (nothing changed).

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (now overdue, month has rolled) — whenever the trader or Grok gets to it.

## Last decisions
## 2026-12-01 — NY AM session-partner run: 10:06 ET mid-session — canary clean, A+-only/scale-rule reminder given
## 2026-12-01 — NY AM session-partner run: 09:06 ET premarket — canary clean, verified Tue brief against files directly
## 2026-11-27 — NY AM session-partner run: 08:06 ET premarket — canary clean, Friday early-close brief given
## 2026-11-27 — Integrity canary tripped: week-ahead.ts and news-calendar.json fully deleted on main
