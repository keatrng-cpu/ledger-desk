# NOW — ledger-desk current truth
**As of:** 2026-12-02 08:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `d305fcb` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (956 lines), `month-ahead.ts` (675 lines) intact at HEAD. No truncation on this run. Git log last 8 commits (through `d305fcb`) all normal: Dec 1 restamp (ISM 55.4 / JOLTS 7.74M) went out truncated and was caught and restored same day (`1581241`→`a458210`, merged `d305fcb`) — resolved on main before this run, not a live problem now.

## Open gap — December MonthPlan missing (now 2 days overdue)
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` (line 536) — no `MONTH_DEC_2026`. Overdue per the Sunday-restamp protocol since the month rolled Dec 1. Re-flagged again this run, unchanged since Dec 1.

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30: Neutral / range-build, no high-impact. Ran clean.
- Tue Dec 1: ISM Mfg (Nov) + JOLTS (Oct), both 10:00 ET. Ran per plan.
- **Wed Dec 2 (today):** Event/selective. ADP Employment (Nov) 08:15 ET high-impact — blackout 8:00–8:45 ET, already in effect at this run's 08:06 ET timestamp. Trade: ADP blackout 8:00–8:45, A+ only after second impulse. Skip-if: no entry 8:00–8:45, no clear MSS after the print, no multi-day swing into Fri NFP.
- Thu Dec 3: Claims 08:30 (medium) + ISM Services (Nov) 10:00 (high). No multi-day swing into Fri.
- Fri Dec 4: NFP 08:30 — the week's event. Blackout 8:15–9:00. A+ only after 10:00. Flatten into weekend.
- Dec hike odds last stamped ~98% 25bp (CME FedWatch as of Nov 25–26) — not refreshed since.
- Prior week (Nov 23–27) stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343).
- **08:06 ET run (pre-premarket, Dec 2):** canary clean (956/675 lines). Verified Wed brief directly against week-ahead.ts:795-801 and news-calendar.json:488-493 (ADP 08:15 ET high). Confirmed December MonthPlan gap still open (month-ahead.ts:536, unchanged since Dec 1). No live gateway — narration only. No new finding vs Dec 1 runs; no notification sent (nothing changed, and ADP blackout timing is expected/already-known, not a surprise).

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (now overdue, month has rolled) — whenever the trader or Grok gets to it.

## Last decisions
## 2026-12-02 — NY AM session-partner run: 08:06 ET pre-premarket — canary clean, ADP blackout brief given, Dec MonthPlan gap re-flagged (2 days overdue)
## 2026-12-01 — NY AM session-partner run: 10:06 ET mid-session — canary clean, A+-only/scale-rule reminder given
## 2026-12-01 — NY AM session-partner run: 09:06 ET premarket — canary clean, verified Tue brief against files directly
## 2026-11-27 — NY AM session-partner run: 08:06 ET premarket — canary clean, Friday early-close brief given
## 2026-11-27 — Integrity canary tripped: week-ahead.ts and news-calendar.json fully deleted on main
