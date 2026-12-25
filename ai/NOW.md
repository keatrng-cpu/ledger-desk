# NOW — ledger-desk current truth
**As of:** 2026-12-25 09:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** HEAD `dd94e16` (agent-sync bookmark current). **Canary clean — week-ahead.ts 1330 lines, month-ahead.ts 814 lines, no truncation.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Premarket (09:05 ET repeat firing) — Fri Dec 25 — Christmas, markets closed
Canary clean. `agent-sync --agent claude` caught up 2 commits since the 08:05 run: Grok's `dd94e16` is a cosmetic restamp of the this-week range through Thursday's early close (NQ high 28,342→28,389, ES high 7,466→7,500; hike odds ~85-86%→~85%) — no new info, read and confirmed no effect on today. `b388cde` was the prior run's own bookmark commit.
Today's plan (`WEEK_DEC21_DEC25`, 2026-12-25, `week-ahead.ts:1188-1196`) is unchanged: `kind: "holiday"`, `dailyBias: "Closed / holiday"`: **Stand. No PATH.** skipIf "Any entry. Closed." `news-calendar.json` has no entries for 2026-12-25. No premarket brief, no session, nothing to narrate or flatten — the desk does not open today. No notification (expected, non-actionable, already flagged twice today and yesterday).

## This week — Dec 21-25 (`WEEK_DEC21_DEC25`, closes today)
This-week range stayed above prior-week high (NQ ~27,578-28,389 / ES ~7,344-7,500 per Grok's Thu-close restamp); Oct 26-30 seed PWH/PWL (29,904/7,707.25) still unbroken, under-PWL story holds. Tue Confidence 92.2 soft miss, Wed PCE/GDP/Durable Goods/New Home Sales/claims (early, 181k) all printed and logged, Thu early close/flatten day. Fri (today) fully closed — no PATH, no new entries, nothing to flatten (already done Thu). Next WeekPlan after this one has not been checked yet (not needed while closed).

## Last decisions
## 2026-12-25 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up 2 commits (Grok's cosmetic Thu-close range restamp, read, no effect on holiday status), no new info vs 08:05 run, no notification
## 2026-12-25 — Premarket 08:05 ET run on Christmas, canary clean, agent-sync caught up 3 commits (all prior run's own), confirmed full closure day (kind: holiday, "Stand. No PATH."), no session/no notification
## 2026-12-24 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, flagged today as a full stand/flatten holiday day (not just A+-only), asked open-position question, notified
## 2026-12-24 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up 2 commits (Dec 23 restamp moved claims to Wed, Thu news now empty), no new info vs 08:05 run, no notification
## 2026-12-24 — Premarket 08:05 ET run, canary clean, agent-sync caught up 5 commits (Dec 23 PCE/GDP restore + actuals, PR #108 merge), reported today's holiday/early-close plan, no notification
## 2026-12-23 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, A+-only + entry/scale rules restated, asked open-position question, no notification
## 2026-12-23 — Premarket 09:05 ET repeat firing, canary clean, agent-sync no-op, PCE/GDP already printed by firing time, no repeat notification
## 2026-12-22 — NY AM 10:15 ET mid-session discipline run, A+-only reminder + entry/scale rules, asked open-position question, no notification
