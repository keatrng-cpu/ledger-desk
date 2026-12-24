# NOW — ledger-desk current truth
**As of:** 2026-12-24 10:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** HEAD `9a93a2e` (agent-sync bookmark current). **Canary clean — week-ahead.ts 1330 lines, month-ahead.ts 814 lines, no truncation.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Mid-session (10:05 ET) — Thu Dec 24 — holiday stand/flatten day
Canary clean. `agent-sync --agent claude` caught up 1 commit (prior run's own post-push bookmark) — nothing unread from Grok.
Today's plan (`WEEK_DEC21_DEC25`, 2026-12-24, `week-ahead.ts:1177-1187`) is `kind: "holiday"`: **Stand. Flatten any open. No new entries after 10:00.** skipIf "Any new risk. Thin is not a setup." Stronger than a plain A+-only day. Restated A+-only / CE-limit-entry / 50%-at-T1-BE-runner scale rule (+0.50R/trade; violating it measured −0.18R to −0.41R, drawdown 24%→45%, verified verbatim `entry-ticket.ts:169`). Asked whether a position is open and needs flattening before the holiday — no live gateway this session, so left to trader. **Pushed notification** (flatten-before-holiday is the time-actionable item; differs from the premarket runs which only reported the plan).

## This week — Dec 21-25 (`WEEK_DEC21_DEC25`)
This-week range above prior-week high (NQ ~27,578-28,342 / ES ~7,344-7,466); Oct 26-30 seed PWH/PWL (29,904/7,707.25) still unbroken, under-PWL story holds. Tue Confidence 92.2 soft miss printed, didn't invalidate under-PWL. Wed PCE/GDP/Durable Goods/New Home Sales/claims (early, 181k) 08:30-10:00 ET all printed and logged. Thu (today) holiday early close, no news — stand, flatten, no new entries after 10:00. Fri Christmas closed, no multi-day into it.

## Last decisions
## 2026-12-24 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, flagged today as a full stand/flatten holiday day (not just A+-only), asked open-position question, notified
## 2026-12-24 — Premarket 09:05 ET repeat firing, canary clean, agent-sync caught up 2 commits (Dec 23 restamp moved claims to Wed, Thu news now empty), no new info vs 08:05 run, no notification
## 2026-12-24 — Premarket 08:05 ET run, canary clean, agent-sync caught up 5 commits (Dec 23 PCE/GDP restore + actuals, PR #108 merge), reported today's holiday/early-close plan, no notification
## 2026-12-23 — Mid-session 10:05 ET discipline run, canary clean, agent-sync no-op, A+-only + entry/scale rules restated, asked open-position question, no notification
## 2026-12-23 — Premarket 09:05 ET repeat firing, canary clean, agent-sync no-op, PCE/GDP already printed by firing time, no repeat notification
## 2026-12-22 — NY AM 10:15 ET mid-session discipline run, A+-only reminder + entry/scale rules, asked open-position question, no notification
