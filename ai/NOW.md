# NOW — ledger-desk current truth
**As of:** 2026-12-01 08:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `4074768` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (956 lines), `month-ahead.ts` (675 lines), `news-calendar.json` intact at HEAD. No truncation on this run.

## Open gap — December MonthPlan missing (now live, not just upcoming)
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` — no `MONTH_DEC_2026`. Today is Dec 1 — the month has rolled without the Sunday-restamp protocol swapping in a new MonthPlan. Not blocking this week (`WEEK_NOV30_DEC4` covers through Fri Dec 4), but it is now overdue per the protocol, not just "before it matters."

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30: Neutral / range-build, no high-impact. Ran clean, no new finding by 10:06 ET check.
- **Tue Dec 1 (today):** Event/selective. ISM Manufacturing PMI (Nov) + JOLTS Job Openings (Oct), both 10:00 ET high-impact. Stand 9:45–10:15 ET. Skip-if: no raid of prior-week extremes, no clear MSS after. Mechanical only on prior-week H/L raid + MSS after prints.
- Wed Dec 2: ADP (Nov) 08:15 ET. Blackout 8:00–8:45.
- Thu Dec 3: Claims 08:30 + ISM Services (Nov) 10:00. No multi-day swing into Fri.
- Fri Dec 4: NFP 08:30 — the week's event. Blackout 8:15–9:00. A+ only after 10:00. Flatten into weekend.
- Dec hike odds last stamped ~98% 25bp (CME FedWatch as of Nov 25–26) — not refreshed since.
- Prior week (Nov 23–27) stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343).
- **08:06 ET run (premarket, Dec 1):** agent-sync clean (7 commits since bookmark, all week-prints.json restamps/merges — nothing new to read). Canary re-checked clean. Gave Tue's file-sourced brief (ISM/JOLTS 10:00, stand 9:45–10:15) plus standing CLAUDE.md constraints. Re-flagged December MonthPlan gap as now overdue (month has rolled). No live gateway — narration only.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (now overdue, month has rolled) — whenever the trader or Grok gets to it.
