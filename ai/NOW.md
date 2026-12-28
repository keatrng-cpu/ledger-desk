# NOW — ledger-desk current truth
**As of:** 2026-12-28 09:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** HEAD `e252399` (agent-sync bookmark current). **Canary clean — week-ahead.ts 1440 lines, month-ahead.ts 961 lines, no truncation.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Premarket (09:05 ET) — Mon Dec 28 — repeat firing, no change vs 08:05 ET run
Canary clean. `agent-sync --agent claude` caught up only its own prior commit (NOW/DECISIONS write + bookmark) — no new Grok commits. `WEEK_DEC28_JAN1` Mon entry unchanged: `kind: "range_build"`, `trade` = "Selective after 10:00 if clean raid + MSS. Stand otherwise.", `skipIf` = "No MSS. Do not chase thin." News still 08:30 Advance Goods Trade Balance + 10:30 Dallas Fed, both medium — no blackout today. No notification (duplicate of 08:05 ET premarket).

## Premarket (08:05 ET) — Mon Dec 28 — first trading day back, thin year-end week
Canary clean. `agent-sync --agent claude` caught up 2 commits: Grok's Sunday restamp (`9e836da`) adding `WEEK_DEC28_JAN1` + Jan 2027 `MonthPlan`, read in full. Today (`WEEK_DEC28_JAN1`, `week-ahead.ts` Mon entry) is `kind: "range_build"`, bias "Range-build / selective": `trade` = "Selective after 10:00 if clean raid + MSS. Stand otherwise.", `skipIf` = "No MSS. Do not chase thin." News today: 08:30 ET Advance Goods Trade Balance (Nov) + 10:30 ET Dallas Fed Manufacturing (Dec), both medium impact — no high-impact print, no ±15m blackout triggers today. Rest of this thin week: Tue quiet, **Wed FOMC Minutes 14:00 (high, blackout 13:45–14:15)**, Thu claims 08:30 + last cash day of 2026 (flatten by 12:00), Fri closed New Year's. HTF still under-PWL: prior week (Dec 21-25) NQ ~27,578-28,389 / ES ~7,344-7,500, Oct 26-30 seed PWH/PWL (31,095/29,904 NQ · 7,848.50/7,707.25 ES) unbroken. Jan hike odds ~86% 25bp per Grok's restamp (sourced to CME FedWatch/futures by the commit, not verified here). Notified — first live trading day after the 3-day holiday closure, new WeekPlan now in force.

## This week — Dec 28-Jan1 (`WEEK_DEC28_JAN1`, thin year-end, closed Fri)
Mon (today) range-build/selective, no high-impact news. Tue Case-Shiller/FHFA 09:00 (medium), quiet/selective. Wed FOMC Minutes 14:00 — A+ only into it, flatten by 15:00 unless BE, no carry into Thu/Fri. Thu Initial Jobless Claims 08:30, last cash day of 2026, flatten by 12:00, no new after 11:00. Fri New Year's Day fully closed. No multi-day holds this week per `asymmetry`. blake_mech longs stay paper per standing rule.

## Last decisions
## 2026-12-28 — Premarket 08:05 ET run, first trading day back from holiday closure, canary clean, agent-sync caught up Grok's Sunday restamp (new WEEK_DEC28_JAN1 + Jan MonthPlan), reported today's range-build/selective plan + no-high-impact-news + rest-of-week calendar, restated session constraints, notified
## 2026-12-25 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, confirmed today is a full closure (not early-close), A+-only/entry/scale rules moot, asked open-position question, no notification (duplicate of already-flagged holiday status)
## 2026-12-25 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up 2 commits (Grok's cosmetic Thu-close range restamp, read, no effect on holiday status), no new info vs 08:05 run, no notification
## 2026-12-25 — Premarket 08:05 ET run on Christmas, canary clean, agent-sync caught up 3 commits (all prior run's own), confirmed full closure day (kind: holiday, "Stand. No PATH."), no session/no notification
## 2026-12-24 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, flagged today as a full stand/flatten holiday day (not just A+-only), asked open-position question, notified
## 2026-12-24 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up 2 commits (Dec 23 restamp moved claims to Wed, Thu news now empty), no new info vs 08:05 run, no notification
## 2026-12-24 — Premarket 08:05 ET run, canary clean, agent-sync caught up 5 commits (Dec 23 PCE/GDP restore + actuals, PR #108 merge), reported today's holiday/early-close plan, no notification
