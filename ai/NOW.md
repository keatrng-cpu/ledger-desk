# NOW — ledger-desk current truth
**As of:** 2026-12-03 08:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `d95e7b1` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (958 lines), `month-ahead.ts` (675 lines) intact at HEAD. No truncation on this run. Git log last 8 commits (through `d95e7b1`) all normal: Dec 2 ADP restamp landed in two passes (`20449a8` then a same-day fix `d95e7b1` correcting a bad placeholder push) — resolved on main before this run, not a live problem now.

## Open gap — December MonthPlan missing (now 3 days overdue)
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` (line 536) — no `MONTH_DEC_2026`. Overdue per the Sunday-restamp protocol since the month rolled Dec 1. Re-flagged again this run, unchanged since Dec 1.

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30: Neutral / range-build, no high-impact. Ran clean.
- Tue Dec 1: ISM Mfg (Nov) 55.4 + JOLTS (Oct) 7.739M, both 10:00 ET. Ran per plan.
- Wed Dec 2: ADP Employment (Nov) 08:15 ET printed +76k (exp +80k / Oct rev +67k) — mild miss. Ran per plan.
- **Thu Dec 3 (today):** Two-way / selective. Claims 08:30 ET (medium) + ISM Services PMI (Nov) 10:00 ET (high). Trade: A+ only after 8:30; ISM Services stand 9:45–10:15; stand unless clear structure. Skip-if: no multi-day swing into Fri NFP.
- Fri Dec 4: NFP 08:30 — the week's event. Blackout 8:15–9:00. A+ only after 10:00. Flatten into weekend.
- Dec hike odds last stamped ~91% 25bp (CME FedWatch, post-ADP Dec 2) — not refreshed since.
- Prior week (Nov 23–27) stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343). This week so far NQ ~26,768–27,613, still under seed PWL.
- **08:06 ET run (pre-premarket, Dec 3):** canary clean (958/675 lines). Verified Thu brief directly against week-ahead.ts:803-816 and news-calendar.json:495-505 (claims 08:30 medium, ISM Services 10:00 high — exact match). Confirmed December MonthPlan gap still open (month-ahead.ts:536, unchanged since Dec 1, now 3 days overdue). No live gateway — narration only. No new finding vs prior runs; no notification sent (nothing changed, today's releases are expected/already-known, not a surprise).

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (now overdue, month has rolled) — whenever the trader or Grok gets to it.

## Last decisions
## 2026-12-03 — NY AM session-partner run: 08:06 ET pre-premarket — canary clean, Thu claims/ISM Services brief given, Dec MonthPlan gap re-flagged (3 days overdue)
## 2026-12-02 — NY AM session-partner run: 08:06 ET pre-premarket — canary clean, ADP blackout brief given, Dec MonthPlan gap re-flagged (2 days overdue)
## 2026-12-01 — NY AM session-partner run: 10:06 ET mid-session — canary clean, A+-only/scale-rule reminder given
## 2026-12-01 — NY AM session-partner run: 09:06 ET premarket — canary clean, verified Tue brief against files directly
