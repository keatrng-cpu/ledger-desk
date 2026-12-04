# NOW — ledger-desk current truth
**As of:** 2026-12-04 09:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `2761eb0` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (959 lines), `month-ahead.ts` (675 lines) intact at HEAD. No truncation on this run. Git log last 8 commits (through `2761eb0`) all normal: Dec 3 restamps plus agent-sync bookmark commits. Agent-sync bookmark already current (only the prior run's own bookmark commit was new since last check) — nothing unread from Grok.

## Open gap — December MonthPlan missing (now 4 days overdue)
`month-ahead.ts`'s `MONTH_PLANS` is still `[MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]` (line 536) — no `MONTH_DEC_2026`. Overdue per the Sunday-restamp protocol since the month rolled Dec 1. Re-flagged again this run, unchanged since Dec 1.

## Current week — Nov 30 – Dec 4, NFP week
- Mon 30: Neutral / range-build, no high-impact. Ran clean.
- Tue Dec 1: ISM Mfg (Nov) 55.4 + JOLTS (Oct) 7.739M, both 10:00 ET. Ran per plan.
- Wed Dec 2: ADP Employment (Nov) 08:15 ET printed +76k (exp +80k / Oct rev +67k) — mild miss. Ran per plan.
- Thu Dec 3: Claims 08:30 ET printed 181k (lowest since 1969, holiday-exaggerated; exp ~195k/prev 191k rev) + ISM Services PMI (Nov) 10:00 ET printed 55.8 (exp 54.5/prev 54.5), beat. Session NQ ~27,012–27,793 / ES ~7,315–7,425, still well under seed PWL. Ran per plan.
- **Fri Dec 4 (today):** Event / A+ only. NFP / Employment Situation (Nov) 08:30 ET high, not yet printed — the week's event, confirmed as the only scheduled release today (week-ahead.ts:818-828, news-calendar.json:507-511, exact match). Blackout 8:15–9:00. A+ only after 10:00. Short only on BSL raid + MSS if offered, do not chase. Skip-if: no entry 8:15–9:00, no multi-day swing, no fading first impulse without structure. Flatten into weekend.
- Dec hike odds last stamped ~91% 25bp (CME FedWatch, post-ADP Dec 2) — not refreshed since.
- Prior week (Nov 23–27) stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343). This week NQ ~26,768–27,793, still under seed PWL.
- **08:05 ET run (premarket, Dec 4):** canary clean (959/675 lines). Agent-sync ran first: 5 new commits since bookmark, all Dec 3 restamps already reflected above, nothing unread from Grok. Delivered today's NFP premarket brief (first run of the day) plus full session-constraint restatement. Confirmed December MonthPlan gap still open, now 4 days overdue. No live gateway — narration only, no print invented.
- **09:05 ET run (premarket, Dec 4, 2nd run of day):** canary clean (959/675 lines). Agent-sync bookmark current, nothing unread from Grok. Re-verified NFP brief directly against week-ahead.ts/news-calendar.json (exact match, NFP still unprinted) ahead of the 09:30 Judas window; restated session constraints. Dec MonthPlan gap re-flagged, still 4 days overdue. No live gateway — narration only.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that gap was flagged, not re-verified fixed this run.

## Owners
No open Dual Desk issue tracked right now. Next restamp due: December MonthPlan (now overdue, month has rolled) — whenever the trader or Grok gets to it.

## Last decisions
## 2026-12-04 — NY AM session-partner run: 09:05 ET premarket (2nd run) — canary clean, Fri NFP brief re-verified ahead of Judas, Dec MonthPlan gap re-flagged (4 days overdue)
## 2026-12-04 — NY AM session-partner run: 08:05 ET premarket — canary clean, Fri NFP brief given (first run of the day), Dec MonthPlan gap re-flagged (4 days overdue)
## 2026-12-03 — NY AM session-partner run: 09:06 ET premarket — canary clean, Thu brief re-verified (duplicate of 08:06 ET run), Dec MonthPlan gap re-flagged (3 days overdue)
## 2026-12-03 — NY AM session-partner run: 08:06 ET pre-premarket — canary clean, Thu claims/ISM Services brief given, Dec MonthPlan gap re-flagged (3 days overdue)
## 2026-12-02 — NY AM session-partner run: 08:06 ET pre-premarket — canary clean, ADP blackout brief given, Dec MonthPlan gap re-flagged (2 days overdue)
