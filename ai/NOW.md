# NOW — ledger-desk current truth
**As of:** 2026-11-30 08:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `6548528` (already pushed to origin). **Canary CLEAN — fully restored.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (956 lines), `month-ahead.ts` (675 lines), `news-calendar.json` (511 lines) are all intact at HEAD. The Nov 27 full-deletion incident (commit `5d55d66`) was restored via `e2bb919` and later restamps (merges #98, #99). No truncation on this run.

## Open gap — December MonthPlan missing
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` — no `MONTH_DEC_2026`. The last-Sunday-of-month restamp (Nov 29) only touched `src/data/week-prints.json` (Advance Goods Trade Oct actual, −$149.5B); it did not swap in a new MonthPlan for December per the Sunday-restamp protocol. Dec 1 is tomorrow (Tue). Not blocking today — this week's plan (`WEEK_NOV30_DEC4`) already covers through Fri Dec 4 — but the trader should stamp `month-ahead.ts` before December's phase boundaries matter.

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30 (today): Neutral / range-build. No high-impact releases. Skip-if: no raid, no clear structure. Opens inside post-breakdown range, still under the Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343 last week).
- Tue Dec 1: ISM Manufacturing PMI (Nov) + JOLTS (Oct), both 10:00 ET. Stand 9:45–10:15.
- Wed Dec 2: ADP (Nov) 08:15 ET. Blackout 8:00–8:45.
- Thu Dec 3: Claims 08:30 + ISM Services (Nov) 10:00. No multi-day swing into Fri.
- Fri Dec 4: NFP 08:30 — the week's event. Blackout 8:15–9:00. A+ only after 10:00. Flatten into weekend.
- Dec hike odds last stamped ~98% 25bp (CME FedWatch as of Nov 25–26).
- **08:06 ET run (premarket):** canary checked clean, gave the file-sourced premarket brief above plus standing CLAUDE.md session constraints (Judas 09:30–09:45 fails closed without sub-15m tape, ±15m news blackout, one book, max 2/killzone, 2%/5% halts, A+ only after 10:00). Pushed a notification since canary status + the daily brief is the deliverable this routine exists to produce.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (see gap above), whenever the trader or Grok gets to it.
