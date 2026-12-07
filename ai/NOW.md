# NOW — ledger-desk current truth
**As of:** 2026-12-07 10:06 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `a09065f` (already pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (1083 lines), `month-ahead.ts` (814 lines) intact at HEAD. No truncation this run. Git log last 8 commits (through `18d3d3e`) all normal: the Sunday restamp (`18d3d3e`) plus Dec 3–4 restamps and agent-sync bookmark commits. Agent-sync: 3 commits since bookmark, all already known — nothing unread from Grok.

## Gap closed — December MonthPlan landed
The MonthPlan gap flagged on every run since Dec 1 (overdue through 4+ days) is now resolved: `18d3d3e` ("Sunday restamp: add Dec 7–11 FOMC/CPI week plan + Dec month plan") added `MONTH_DEC_2026` to `month-ahead.ts`'s `MONTH_PLANS` (now `[MONTH_DEC_2026, MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]`) alongside the new `WEEK_DEC7_DEC11` week plan and a `news-calendar.json` update. No open restamp gap right now.

## Current week — Dec 7–11, FOMC + CPI week
- **Mon Dec 7 (today):** Neutral / range-build, no high-impact. Mechanical only on prior-week H/L raid + MSS. Skip-if: no raid of prior extremes.
- Tue Dec 8: Int'l Trade (Oct) + Nonfarm Productivity/ULC (Q3), both 08:30 medium. Stand 9:45–10:15 unless A+ after the cluster.
- Wed Dec 9: **FOMC Rate Decision + SEP 14:00, press conference 14:30, both high.** Flatten before 13:45; A+ only after the second post-presser impulse if structure.
- Thu Dec 10: **CPI (Nov) 08:30 high** + claims 08:30 medium. Blackout 8:15–9:00. A+ only after 10:00. No multi-day.
- Fri Dec 11: Selective/digest, no high-impact. A+ only on clean raid + MSS.
- Context: prior week (Nov 30–Dec 4) stayed under Oct 26–30 seed PWL after soft NFP (-6k, stamped `82c388e`); NQ ~26,883–27,737 / ES ~7,308–7,420. Dec hike odds ~95–100% 25bp per CME FedWatch (Dec 6 stamp). Soft NFP does not invalidate under-PWL. Seed PWH/PWL: NQ 31,095/29,904, ES 7,848.50/7,707.25. Live CWH/CWL from bars only — not hardcoded.
- **08:05 ET run (premarket, Mon Dec 7):** canary clean (1083/814 lines). Agent-sync ran first, nothing unread from Grok. Confirmed the Dec MonthPlan gap closed by the Sunday restamp. Delivered today's premarket brief (no high-impact, range-build) plus full session-constraint restatement ahead of the 09:30 Judas window. No live gateway — narration only, no print invented.
- **09:05 ET run (premarket, 2nd, Mon Dec 7):** canary re-verified clean (1083/814 lines), HEAD advanced to `a7d2791` (own bookmark commit) — nothing unread from Grok. Brief re-verified against files directly, unchanged from 08:05 run. ~25 min ahead of the 09:30–09:45 Judas window.
- **10:06 ET run (mid-session discipline, Mon Dec 7):** canary re-verified clean (1083/814 lines), HEAD advanced to `a09065f` — nothing unread from Grok. Delivered the A+-only-now-live reminder, restated entry (rest limit at CE) and scale (50% off T1, stop to BE, runner to T2, +0.50R/t measured; violating it measured −0.18R to −0.41R/t, drawdown 24%→45%, sourced `entry-ticket.ts:29-30`). Asked the trader whether an open position's management matches the scale rule — no live gateway, so could not check a position directly; pushed a phone notification since this lands inside active NY AM trading hours.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that older gap was flagged, not independently re-verified fixed.

## Owners
No open Dual Desk issue tracked right now. No restamp gap open. Next restamp: whenever Dec 7–11 week prints land (Tue trade/productivity, Wed FOMC, Thu CPI/claims) or the trader/Grok refreshes hike odds.

## Last decisions
## 2026-12-07 — NY AM session-partner run: 10:06 ET mid-session discipline — canary clean, A+-only-now-live + entry/scale rules restated, asked trader about open-position management, pushed notification
## 2026-12-07 — NY AM session-partner run: 09:05 ET premarket (2nd) — canary re-verified clean, Mon range-build brief re-verified ahead of 09:30 Judas window
## 2026-12-07 — NY AM session-partner run: 08:05 ET premarket — canary clean, Dec MonthPlan gap confirmed closed (Sunday restamp), Mon range-build brief given ahead of FOMC/CPI week
## 2026-12-04 — NY AM session-partner run: 09:05 ET premarket (2nd run) — canary clean, Fri NFP brief re-verified ahead of Judas, Dec MonthPlan gap re-flagged (4 days overdue)
## 2026-12-04 — NY AM session-partner run: 08:05 ET premarket — canary clean, Fri NFP brief given (first run of the day), Dec MonthPlan gap re-flagged (4 days overdue)
## 2026-12-03 — NY AM session-partner run: 09:06 ET premarket — canary clean, Thu brief re-verified (duplicate of 08:06 ET run), Dec MonthPlan gap re-flagged (3 days overdue)
