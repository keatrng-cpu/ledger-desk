# NOW — ledger-desk current truth
**As of:** 2026-12-09 08:05 ET · **Maintainer:** Claude (session-partner) · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** `main` is `cc85c56`. **CANARY TRIPPED — week-ahead.ts destroyed on main, trader notified.**
> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## CANARY TRIPPED — production is almost certainly broken right now
`src/lib/trading/week-ahead.ts` is **17 bytes**, containing only the literal unexpanded token `PLACEHOLDER_AHEAD` — not the ~1083-line plan file. This is the exact failure CLAUDE.md names (happened before 2026-09-04, 09-20, 09-25, and again 2026-11-27).
- Caused by two commits already on `main`, both already read via agent-sync (not unseen Grok work): `795a471` ("Restamp Dec 8 prints...") deleted the entire 1083-line body to 0 bytes; `cc85c56` ("Restamp Dec 8: Prod 4.9%...") then wrote the single unexpanded placeholder token into it. `scripts/plan-file-guard.mjs` / pre-commit / CI did **not** block either commit — this is the **second** time this guard has failed to catch exactly the failure it exists to prevent (first was Nov 27, per the decision log below).
- **Last good commit: `4eed73e`** ("week-ahead: restamp Dec 8 odds and range notes") — `week-ahead.ts` is 1083 lines there, correct.
- **Restore command:** `git checkout 4eed73e -- src/lib/trading/week-ahead.ts` — then the Dec 9 FOMC-day entry (and any other restamped content from `795a471`/`cc85c56` worth keeping, e.g. updated hike odds / prints) needs to be re-applied by hand on top, since both of those commits' real changes were lost along with the corruption.
- `month-ahead.ts` (814 lines) and `news-calendar.json` (548 lines) are intact and were not touched by the bad commits.
- Did **not** self-fix: a desk-partner session narrates and flags, it does not push a repair to shared `main` unasked. Reported loudly instead; pushed a notification.

## Today — Wed Dec 9, FOMC day
Per the **last known-good** `week-ahead.ts` (commit `4eed73e`, since the live file is destroyed) and `news-calendar.json` (still intact, cross-checked):
- Daily bias: **Event / selective.**
- **14:00 ET FOMC Rate Decision + SEP (high), 14:30 ET Press Conference (high).**
- Plan: flatten before 13:45 ET. A+ only after the **second** post-presser impulse, and only with structure — not on the 14:01 print.
- Skip-if: anything open at 13:45 ET; no entry into the first impulse without MSS.
- Context carried from the Dec 7–11 week plan: hike odds were last stamped ~97% 25bp / ~3% >25bp (Dec 8 morning, since overwritten); NQ/ES were under seed PWL (NQ 31,095/29,904, ES 7,848.50/7,707.25) as of Dec 7–8 prints, now unverifiable from the live file.

## Live constraints
- If copy and `src/lib/aplus/config.ts` disagree, code wins. Agents never change those numbers.
- No invented fills or prices. This session has no live gateway/market data — narration only.
- `scripts/plan-file-guard.mjs` has now failed to catch a full-body deletion + placeholder-token write **twice** (Nov 27, Dec 8-into-9). Worth the trader's attention as a guard-script bug, not just a one-off restamp mistake.

## Owners
Open issue: `week-ahead.ts` needs restoring from `4eed73e` and the lost Dec 8/9 restamp content (prints, hike odds, any Dec 9 FOMC-day updates) re-applied on top. Trader notified; no agent action taken on `main` without their say.

## Last decisions
## 2026-12-09 — NY AM session-partner run: 08:05 ET premarket — CANARY TRIPPED, week-ahead.ts reduced to placeholder token by two already-landed commits, guard script failed twice now, trader notified with restore command
## 2026-12-08 — NY AM session-partner run: 10:05 ET mid-session discipline — canary clean, A+-only-now-live + entry/scale rules restated (scale figure re-verified against entry-ticket.ts), asked trader about open-position management, pushed notification
## 2026-12-08 — NY AM session-partner run: 09:06 ET premarket (2nd) — canary re-verified clean at new HEAD `4eed73e` (Dec hike odds restamped ~99%→~97%/~3%), Tue two-way brief re-verified against files directly
## 2026-12-08 — NY AM session-partner run: 08:05 ET premarket — canary clean, Tue two-way brief given (Int'l Trade + productivity 08:30 medium), session constraints restated ahead of Judas
