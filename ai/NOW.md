# NOW — ledger-desk current truth
**As of:** 2026-12-08 08:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `7fc4e83` + this run's agent-sync bookmark (pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (1083 lines), `month-ahead.ts` (814 lines) intact at HEAD. No truncation this run. Git log last 8 commits (through `7fc4e83`) all normal: Dec 7 restamp (no high-impact, NQ/ES expanded under prior-week lows, under-PWL holds, hike odds ~99%) plus Dec 7 session-partner runs and agent-sync bookmarks. Agent-sync: 2 commits since bookmark, both already-known Claude restamps — nothing unread from Grok.

## Gap closed — December MonthPlan landed
The MonthPlan gap flagged on every run since Dec 1 (overdue through 4+ days) is now resolved: `18d3d3e` ("Sunday restamp: add Dec 7–11 FOMC/CPI week plan + Dec month plan") added `MONTH_DEC_2026` to `month-ahead.ts`'s `MONTH_PLANS` (now `[MONTH_DEC_2026, MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]`) alongside the new `WEEK_DEC7_DEC11` week plan and a `news-calendar.json` update. No open restamp gap right now.

## Current week — Dec 7–11, FOMC + CPI week
- Mon Dec 7: Neutral / range-build, no high-impact. NQ/ES expanded under prior-week lows (NQ ~26,374–27,120 / ES ~7,210–7,331), still well under seed PWL. Under-PWL holds (restamped `7fc4e83`).
- **Tue Dec 8 (today):** Neutral / two-way. Int'l Trade (Oct) + Nonfarm Productivity/ULC (Q3), both 08:30 medium. Stand 9:45–10:15 unless A+ after the cluster.
- Wed Dec 9: **FOMC Rate Decision + SEP 14:00, press conference 14:30, both high.** Flatten before 13:45; A+ only after the second post-presser impulse if structure.
- Thu Dec 10: **CPI (Nov) 08:30 high** + claims 08:30 medium. Blackout 8:15–9:00. A+ only after 10:00. No multi-day.
- Fri Dec 11: Selective/digest, no high-impact. A+ only on clean raid + MSS.
- Context: seed PWH/PWL NQ 31,095/29,904, ES 7,848.50/7,707.25. Dec hike odds ~99% 25bp per CME FedWatch (Dec 7 stamp). Soft NFP (-6k) does not invalidate under-PWL. Live CWH/CWL from bars only — not hardcoded.
- **08:05 ET run (premarket, Tue Dec 8):** canary clean (1083/814 lines), HEAD `7fc4e83`. Agent-sync ran first — 2 commits since bookmark, both already-known Claude restamps, nothing unread from Grok. Delivered today's premarket brief (neutral/two-way, two medium 08:30 prints) plus full session-constraint restatement ahead of the 09:30 Judas window. No live gateway — narration only, no print invented.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that older gap was flagged, not independently re-verified fixed.

## Owners
No open Dual Desk issue tracked right now. No restamp gap open. Next restamp: whenever Dec 7–11 week prints land (Wed FOMC, Thu CPI/claims) or the trader/Grok refreshes hike odds.

## Last decisions
## 2026-12-08 — NY AM session-partner run: 08:05 ET premarket — canary clean, Tue two-way brief given (Int'l Trade + productivity 08:30 medium), session constraints restated ahead of Judas
## 2026-12-07 — NY AM session-partner run: 10:06 ET mid-session discipline — canary clean, A+-only-now-live + entry/scale rules restated, asked trader about open-position management, pushed notification
## 2026-12-07 — NY AM session-partner run: 08:05 ET premarket — canary clean, Dec MonthPlan gap confirmed closed (Sunday restamp), Mon range-build brief given ahead of FOMC/CPI week
