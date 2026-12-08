# NOW — ledger-desk current truth
**As of:** 2026-12-08 10:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `05a5173` + this run's agent-sync bookmark (pushed to origin). **Canary CLEAN.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Canary — resolved
`week-ahead.ts` (1083 lines), `month-ahead.ts` (814 lines) intact at HEAD `4eed73e`. No truncation this run. Git log last 8 commits all normal: Dec 8 13:13 UTC restamp (week-ahead: Dec 8 odds/range notes — hike odds now ~97% 25bp / ~3% >25bp, was ~99-100% on Dec 7) plus the 08:05 ET premarket run and agent-sync bookmarks. Agent-sync: local already matched origin at session start — nothing unread from Grok.

## Gap closed — December MonthPlan landed
The MonthPlan gap flagged on every run since Dec 1 (overdue through 4+ days) is now resolved: `18d3d3e` ("Sunday restamp: add Dec 7–11 FOMC/CPI week plan + Dec month plan") added `MONTH_DEC_2026` to `month-ahead.ts`'s `MONTH_PLANS` (now `[MONTH_DEC_2026, MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026]`) alongside the new `WEEK_DEC7_DEC11` week plan and a `news-calendar.json` update. No open restamp gap right now.

## Current week — Dec 7–11, FOMC + CPI week
- Mon Dec 7: Neutral / range-build, no high-impact. NQ/ES expanded under prior-week lows (NQ ~26,374–27,120 / ES ~7,210–7,331), still well under seed PWL. Under-PWL holds (restamped `7fc4e83`).
- **Tue Dec 8 (today):** Neutral / two-way. Int'l Trade (Oct) + Nonfarm Productivity/ULC (Q3), both 08:30 medium. Stand 9:45–10:15 unless A+ after the cluster.
- Wed Dec 9: **FOMC Rate Decision + SEP 14:00, press conference 14:30, both high.** Flatten before 13:45; A+ only after the second post-presser impulse if structure.
- Thu Dec 10: **CPI (Nov) 08:30 high** + claims 08:30 medium. Blackout 8:15–9:00. A+ only after 10:00. No multi-day.
- Fri Dec 11: Selective/digest, no high-impact. A+ only on clean raid + MSS.
- Context: seed PWH/PWL NQ 31,095/29,904, ES 7,848.50/7,707.25. Dec hike odds ~97% 25bp / ~3% >25bp per CME FedWatch (Dec 8 morning stamp, `4eed73e`; was ~99-100% 25bp Dec 7). Soft NFP (-6k) does not invalidate under-PWL. Live CWH/CWL from bars only — not hardcoded.
- **08:05 ET run (premarket, Tue Dec 8):** canary clean (1083/814 lines), HEAD `7fc4e83`. Delivered today's premarket brief ahead of the 09:30 Judas window.
- **09:06 ET run (premarket, 2nd, Tue Dec 8):** canary re-verified clean (1083/814 lines), HEAD advanced to `4eed73e` (Dec 8 odds restamp landed between runs — hike odds ticked down to ~97%/~3%). Re-verified today's Tue two-way brief (Int'l Trade + productivity, both 08:30 medium, stand 9:45–10:15 unless A+) directly against `week-ahead.ts` and `news-calendar.json`, plus full session-constraint restatement. No live gateway — narration only, no print invented.
- **10:05 ET run (mid-session discipline, Tue Dec 8):** canary re-verified clean (1083/814 lines), HEAD at `05a5173` (no code change since 09:06, only that run's own agent-sync bookmark). Delivered the 10:00 ET job: A+-only-now-live, entry rule (CE limit, never chase), scale rule (50% off at T1 → BE → runner, +0.50R/t vs −0.18R to −0.41R/t and 24%→45% drawdown for abandoning it, verified against `entry-ticket.ts:25-29`). Asked the trader whether an open position's management matches the rule — no live gateway/DB in this session, could not check one directly. Pushed a notification (matches Dec 7's same-slot precedent — lands inside active NY AM hours, time-sensitive question).

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` refuses a stub token and a >50% shrink on the four plan files — it did NOT catch the Nov 27 full-deletion commit; that older gap was flagged, not independently re-verified fixed.

## Owners
No open Dual Desk issue tracked right now. No restamp gap open. Next restamp: whenever Dec 7–11 week prints land (Wed FOMC, Thu CPI/claims) or the trader/Grok refreshes hike odds.

## Last decisions
## 2026-12-08 — NY AM session-partner run: 10:05 ET mid-session discipline — canary clean, A+-only-now-live + entry/scale rules restated (scale figure re-verified against entry-ticket.ts), asked trader about open-position management, pushed notification
## 2026-12-08 — NY AM session-partner run: 09:06 ET premarket (2nd) — canary re-verified clean at new HEAD `4eed73e` (Dec hike odds restamped ~99%→~97%/~3%), Tue two-way brief re-verified against files directly
## 2026-12-08 — NY AM session-partner run: 08:05 ET premarket — canary clean, Tue two-way brief given (Int'l Trade + productivity 08:30 medium), session constraints restated ahead of Judas
## 2026-12-07 — NY AM session-partner run: 10:06 ET mid-session discipline — canary clean, A+-only-now-live + entry/scale rules restated, asked trader about open-position management, pushed notification
## 2026-12-07 — NY AM session-partner run: 08:05 ET premarket — canary clean, Dec MonthPlan gap confirmed closed (Sunday restamp), Mon range-build brief given ahead of FOMC/CPI week
