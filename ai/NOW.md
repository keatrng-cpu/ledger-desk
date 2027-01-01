# NOW — ledger-desk current truth
**As of:** 2027-01-01 08:05 AM ET · **Maintainer:** Claude (session-partner), updated by Graph Keeper · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** checked at `a29a078`. **Plan-file incident stays resolved.** `week-ahead.ts` (1,453 lines) and `month-ahead.ts` (961 lines) both well clear of the truncation threshold; last 8 commits show the Dec 31 claims-actual restamp (188k) landed cleanly on top of the Dec 30 FOMC restamp and PR #109 recovery. No restore needed. Canary re-check at 08:05 ET Jan 1: still clean.

> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Today — Fri Jan 1, 2027 — full holiday closure
`WEEK_DEC28_JAN1` day entry for 2027-01-01: `kind: "holiday"`, `dailyBias: "Closed / holiday"`. No session, no premarket/mid-session/close-out jobs apply. Nothing carries over from Thu Dec 31.

Context from Thu Dec 31 (last cash day of 2026): Claims printed 188k (restamped). Tape held under the seed PWL (NQ 29,904 / ES 7,707.25) through year-end close — under-PWL bias was the story into the close.

## Open risk (standing)
Direct API restamps can still overwrite `week-ahead.ts` / `week-prints.json`, because `plan-file-guard.mjs` in CI only catches a bad write after it reaches `main`. Patch the existing plan files and run `node scripts/plan-file-guard.mjs --worktree` before pushing.
