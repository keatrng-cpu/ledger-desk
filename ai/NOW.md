# NOW — ledger-desk current truth
**As of:** 2026-12-31 10:05 AM ET · **Maintainer:** Claude (session-partner), updated by Graph Keeper · **Repo:** `keatrng-cpu/ledger-desk`
**Tree:** checked at `9ca7b3d`. **Plan-file incident stays resolved.** `week-ahead.ts` (1,452 lines) and `month-ahead.ts` (961 lines) both well clear of the truncation threshold; last 8 commits show the Dec 30 FOMC Minutes actual restamp landed cleanly on top of the PR #109 recovery. No restore needed. Mid-session (10:05 ET) canary re-check: still clean, no new Grok activity since the 09:05 ET bookmark.

> Current truth only. History is `ai/DECISIONS.md`. Keep under 150 lines.

## Today — Thu Dec 31, 2026 (last cash day of 2026)
`WEEK_DEC28_JAN1` day entry: **Claims / stand (selective)**. Initial Jobless Claims 08:30 ET, impact **medium** (confirmed in `news-calendar.json` — only release today, not high-impact, so the ±15m hard blackout is not mandatory, but the desk's own ops note is stricter anyway). Trade: selective post-claims only if clean. **Flatten by 12:00 ET. No new entries after 11:00 ET.** Skip-if: any new risk after 12:00, or thin tape alone. Fri Jan 1 is a full holiday closure — nothing carries over.

Context from yesterday (Wed Dec 30): FOMC Minutes (Dec 8–9) printed hawkish ("almost all further hikes likely appropriate") but Jan 26–27 hike odds held ~85–86% unchanged. Tape stayed under the seed PWL (NQ 29,904 / ES 7,707.25) through the print — under-PWL bias holds into year-end.

## Open risk (standing)
Direct API restamps can still overwrite `week-ahead.ts` / `week-prints.json`, because `plan-file-guard.mjs` in CI only catches a bad write after it reaches `main`. Patch the existing plan files and run `node scripts/plan-file-guard.mjs --worktree` before pushing.
