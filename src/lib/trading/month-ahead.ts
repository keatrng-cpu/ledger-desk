/**
 * Month-ahead bias the desk, session brief, brain, and HUD all read.
 * Sunday seed is static. Live CMH/CML overlay from bars (no lookahead).
 * Swap/add a MonthPlan on the last Sunday of the prior month.
 */

import type { OhlcBar } from "@/lib/market/types";
import { etDateKey } from "./week-ahead";
import { etWallParts } from "./sessions";

export type MonthPhaseId =
  | "labor"
  | "holiday_cpi"
  | "fomc"
  | "digest"
  | "pce";

export interface MonthBookLevels {
  settle: number;
  pwh: number;
  pwl: number;
  ath: number;
  eq: number;
  drawUp: string;
  drawDown: string;
  note: string;
  /** Current-month high from tape (this month only, no future bars). */
  cmh?: number | null;
  cml?: number | null;
  live?: boolean;
}

export interface MonthPhase {
  id: MonthPhaseId;
  label: string;
  start: string;
  end: string;
  character: string;
  dailyBias: string;
  pathQuota: string;
  book: string;
  strategy: string;
  skipIf: string;
  blackouts: string;
}

export interface MonthLiq {
  bsl: string[];
  irl: string[];
  ssl: string[];
}

export interface MonthPlan {
  id: string;
  monthLabel: string;
  monthStart: string;
  monthEnd: string;
  headline: string;
  thesis: string;
  htfBias: string;
  fed: string;
  seasonality: string;
  nq: MonthBookLevels;
  es: MonthBookLevels;
  liqNq: MonthLiq;
  liqEs: MonthLiq;
  rules: string[];
  ops: string[];
  phases: MonthPhase[];
  outcomes: { p: number; name: string; detail: string }[];
}

export interface MonthAheadRead {
  plan: MonthPlan;
  dateKey: string;
  phase: MonthPhase | null;
  nextPhase: MonthPhase | null;
  window: "prep" | "live" | "done";
  live: boolean;
  refreshedAt: string;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function addDays(dateKey: string, n: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = Date.UTC(y!, m! - 1, d! + n);
  const dt = new Date(utc);
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

/** September 2026 — data-then-Fed. Visible from Sun Aug 30. */
export const MONTH_SEP_2026: MonthPlan = {
  id: "2026-09",
  monthLabel: "September 2026",
  monthStart: "2026-08-31",
  monthEnd: "2026-09-30",
  headline:
    "Data-then-Fed month — not a clean trend. Labor → CPI → FOMC. News is liquidity, not a directional call.",
  thesis:
    "Conditional two-way on NQ. ES is the stronger book. Labor + CPI stack printed; FOMC Wed is the delivery window.",
  htfBias:
    "NQ weaker (duration + hike repricing), −2.9% 3-month, ~1,480 pts off Jun 16 ATH 30,975. ES holds better, ~116 pts off Aug 13 ATH 7,838. SMT shorts need NQ to take a high ES does not (or NQ to take a low ES refuses).",
  fed: "Funds 3.50–3.75%. July 9–3 hold; three wanted a hike. Sep 16 is SEP + dots. Statement 14:00 ET, presser 14:30 ET. Post-NFP (+162k hot, U 4.1%) + CPI (core +0.3% slightly hot) CME FedWatch ~85–90% for +25. Base case hike, not hold.",
  seasonality:
    "September is the weakest S&P month on a long sample (~−0.6% to −1.2%). Tendency, not a setup. Do not short “because September.” Size down and demand A / A+.",
  nq: {
    settle: 29492,
    pwh: 29811,
    pwl: 28947,
    ath: 30975,
    eq: 29379,
    drawUp: "PWH 29,811 then Aug 18 30,121 / Aug 17 30,343. ATH 30,975 only on soft-data + dovish Fed — do not pre-buy.",
    drawDown: "Fri low 29,436 then 29,367 then PWL 28,947 then early-Aug 28,314 if 28,947 goes.",
    note: "Fri 8/28 settle just above EQ of 28,947–29,811. Premium shorts only after they raid PWH. First real break of last week’s range after quiet VIX is usually the one that sticks.",
  },
  es: {
    settle: 7723,
    pwh: 7783,
    pwl: 7655,
    ath: 7838.5,
    eq: 7719,
    drawUp: "7,783 then ATH 7,838.50",
    drawDown: "Hold-zone 7,700 then 7,670 then 7,655",
    note: "SMT companion. Not the primary book unless NQ is dead and ES has the clean raid.",
  },
  liqNq: {
    bsl: ["Fri/PWH 29,811", "Aug 18 30,121", "Aug 17 30,343", "ATH 30,975"],
    irl: ["EQ ~29,379", "Fri settle 29,492", "29,367"],
    ssl: ["Fri low 29,436", "PWL 28,947 (Aug 24)", "Early-Aug 28,314"],
  },
  liqEs: {
    bsl: ["Week high ~7,783", "ATH 7,838.50"],
    irl: ["Settle ~7,723", "EQ ~7,719"],
    ssl: ["Hold 7,700", "PWL area 7,655"],
  },
  rules: [
    "One book per day. MNQ or ES, not both same bias.",
    "Judas 9:30–9:45 ET every day. No entry 8:15–9:00 on NFP / CPI / FOMC morning.",
    "After 10:00 ET, A+ only on event days.",
    "blake_mech longs stay paper / B+ until WR recovers.",
    "Primary: mechanical + SMT/TJR companion.",
    "PATH floor 0.65. Month cap ~9 — after 9, A+ only or stand. 6–9 is the cap not the goal.",
    "Soft-data longs you skipped that paid are still process wins.",
    "A+ size 2% until A+ sample n≥20 and WR≥65%.",
  ],
  ops: [
    "8:20 CDT brief. 8:30–8:44 Judas. 8:45–9:00 pulses. After 10:00 ET on event days, A+ only.",
    "Blackouts ±15m: 9/1 10:00 · 9/2 8:15 · 9/3 8:30/10:00 · 9/4 8:30 · 9/10 8:30 · 9/11 8:30 · 9/16 8:30 and 13:45–15:00 · 9/29 10:00 · 9/30 8:15–8:45.",
    "Journal skips on Labor Day Tue, FOMC Tue, and CPI/NFP opens with no MSS as process wins.",
    "Sunday night: restamp this file if levels, odds, or actuals drifted. Do not invent fills.",
  ],
  phases: [
    {
      id: "labor",
      label: "Labor",
      start: "2026-08-31",
      end: "2026-09-04",
      character: "Two-way. NFP Fri is the raid, not a directional call.",
      dailyBias: "Conditional two-way. Lean short only if ISM/ADP/NFP stack hot.",
      pathQuota: "1–2 PATH is a win. Cap is not the job on an NFP week.",
      book: "MNQ primary. ES only if NQ is dead.",
      strategy:
        "Mechanical + SMT after the print. Mon range-build. Tue ISM/JOLTS 10:00 stand 9:50–10:15. Wed ADP A+ only, flatten before AVGO. Thu selective. Fri NFP: no entry 8:15–9:00, second impulse after 9:45, stand if no MSS+IFVG by 10:15.",
      skipIf: "No raid of Friday extremes by 10:00 Mon. No displacement after 10:15 on event days.",
      blackouts: "Tue 10:00 · Wed 8:15 · Thu 8:30/10:00 · Fri 8:30",
    },
    {
      id: "holiday_cpi",
      label: "Holiday + CPI",
      start: "2026-09-07",
      end: "2026-09-11",
      character: "Thin Tuesday then inflation. Last hard CPI before FOMC.",
      dailyBias: "A / A+ only into CPI. Do not fade the first 30 min of CPI.",
      pathQuota: "A / A+ only. If Week 1 already took a hawkish short and CPI is hot, you do not need a second Friday short.",
      book: "One book. MNQ primary.",
      strategy:
        "Mon Labor Day — cash closed, Globex fake, do not treat Asia as HTF. Tue post-holiday Judas, A+ until the range is in. Wed quiet PATH if Week 1 left a clean dealing range. Thu PPI = CPI sneak preview. Fri CPI same protocol as NFP. Hot core ≥0.3% m/m → draw PWL 28,947 after BSL raid + MSS. In-line → stand unless A+. Soft → squeeze 29,811 / 7,838 only after SSL in discount.",
      skipIf: "No MSS + IFVG by 10:15 Fri. Do not short the first CPI spike.",
      blackouts: "Thu 8:30 PPI · Fri 8:30 CPI",
    },
    {
      id: "fomc",
      label: "FOMC + SEP",
      start: "2026-09-14",
      end: "2026-09-18",
      character: "Compression then the event. Most desks overtrade after 14:00. Yours should not.",
      dailyBias: "Stand into the decision. Delivery is Thu/Fri, not Wed 14:01.",
      pathQuota: "0–1 PATH before 14:00 Wed. After the decision: stand or A+ displacement only.",
      book: "Flatten before 13:45 ET Wednesday. Do not hold a runner into 14:00.",
      strategy:
        "Mon: do not buy strength into Tue/Wed. Tue FOMC day 1 — A+ only, no statement. Wed Retail Sales 8:30 then statement 14:00 + dots + presser 14:30. Do not invent a PATH from the first 60 seconds. Hold+hawkish SEP → NQ-lead lower, SMT short if ES holds, take Thu/Fri. +25 hike → both sides first, real move after presser fail. Hold+dovish → raid Week 2 lows then squeeze, long only discount SSL + MSS.",
      skipIf: "Already have a book this week. Anything still open at 13:45 Wed.",
      blackouts: "Wed 8:30 Retail · Wed 13:45–15:00 decision/presser",
    },
    {
      id: "digest",
      label: "Digest",
      start: "2026-09-21",
      end: "2026-09-25",
      character: "Quietest cash week. July-20-style mechanical if the range is clean.",
      dailyBias: "Normal PATH if FOMC resolved the range. Two-way if it did not.",
      pathQuota: "Normal PATH. Gold-standard = raid + mechanical + clean risk-off.",
      book: "MNQ primary. Use post-Fed CMH/CML — do not keep trading August PWH/PWL if taken.",
      strategy:
        "If FOMC resolved the range, HTF draw is the post-Fed extreme. If not, still inside the Aug 24–Sep 16 box — same Week 1 two-way rules. Claims Thu 8:30. Housing / Richmond / confidence midweek are not your trigger.",
      skipIf: "No clean raid. Do not force the 9/month quota on a dead week.",
      blackouts: "Thu 8:30 claims (medium)",
    },
    {
      id: "pce",
      label: "PCE",
      start: "2026-09-28",
      end: "2026-09-30",
      character: "Next labor/inflation cycle. PCE is the Fed’s gauge. Oct 2 is September NFP — do not swing into it.",
      dailyBias: "Hot core PCE after a hold = October hike repricing, NQ-lead weakness. Soft PCE = squeeze.",
      pathQuota: "A+ into the prints. No multi-day swing Wed night into Oct 2 NFP.",
      book: "MNQ primary. SMT: NQ still the leader if hike is re-priced.",
      strategy:
        "Tue JOLTS Aug 10:00 — first look at August openings after NFP. Wed ADP 8:15 + GDP Q2 3rd + PCE Aug 8:30. Same 8:00–8:45 blackout. Mechanical after the second impulse only.",
      skipIf: "No MSS + IFVG by 10:15 Wed. Do not carry a runner into Oct 2.",
      blackouts: "Tue 10:00 JOLTS · Wed 8:15–8:45 ADP/GDP/PCE",
    },
  ],
  outcomes: [
    {
      p: 40,
      name: "Two-way into FOMC",
      detail: "Labor + CPI split. NQ stays inside 28,947–29,811 into Sep 16. Best PATH days: post-ISM, post-ADP, post-CPI second impulse, post-Fed Thu.",
    },
    {
      p: 35,
      name: "Hawkish stack",
      detail: "Hot labor and/or hot CPI. Hike odds up. NQ draws 29,367 → 28,947. ES holds = SMT short month. Highest-quality mechanical shorts: NFP week and post-Fed Thu/Fri.",
    },
    {
      p: 25,
      name: "Squeeze",
      detail: "Soft labor + soft CPI, fade Warsh. Raid Friday/holiday lows then squeeze 29,811 / 7,838. Long only SSL in discount + MSS. Do not buy strength into FOMC.",
    },
  ],
};

/** October 2026 — services, CPI, then Oct 28 FOMC. Visible from Sun Oct 4. */
export const MONTH_OCT_2026: MonthPlan = {
  id: "2026-10",
  monthLabel: "October 2026",
  monthStart: "2026-10-01",
  monthEnd: "2026-10-30",
  headline:
    "Services, then CPI, then the Oct 28 decision. Not a clean trend. News is liquidity, not a directional call.",
  thesis:
    "Conditional two-way. Sep NFP already printed soft (+29k, U 4.2%). Sep FOMC already hiked. This month is minutes, CPI, then the Oct 27–28 meeting (no SEP).",
  htfBias:
    "Prior-week tape already in the seed: NQ ~30,357–31,282.50 faded near 31,050–31,074; ES ~7,672.75–7,810, Sep 21–25 7,848.50 untouched. Do not invent CMH/CML.",
  fed: "Funds 3.75–4.00% after Sep 16 +25, unanimous. SEP median end-2026 4.1%; 12 of 18 saw one more hike. Oct 27–28 is the decision (statement 14:00, presser 14:30). No SEP — December 8–9 is the next dots. FedWatch cited Oct 4: hold 77.9%, +25 22.1% (was 17–22% post-NFP). Base case hold, not a second hike, until CPI says otherwise.",
  seasonality:
    "October is not a free long. Tendency, not a setup. Size down into CPI and the decision. Demand A / A+.",
  nq: {
    settle: 31050,
    pwh: 31282.5,
    pwl: 30357,
    ath: 31282.5,
    eq: 30819.75,
    drawUp: "Prior-week 31,282.50 — only if tape is already there. Do not pre-buy a new high.",
    drawDown: "Prior-week 30,357 then next SSL if that goes.",
    note: "PWH/PWL = Sep 28–Oct 2 tape already stamped (NQ ~30,357–31,282.50). Not a new print. September plan levels left untouched. Live CMH/CML from bars.",
  },
  es: {
    settle: 7804,
    pwh: 7810,
    pwl: 7672.75,
    ath: 7848.5,
    eq: 7741.38,
    drawUp: "Prior-week 7,810 then Sep 21–25 7,848.50",
    drawDown: "Prior-week 7,672.75",
    note: "PWH/PWL = Sep 28–Oct 2 ES tape already stamped (~7,672.75–7,810). ATH field is the Sep 21–25 PWH already in the week seed, not a new tick. Settle keeps 7,804 — Fri settle was not printed. Live CMH/CML from bars.",
  },
  liqNq: {
    bsl: ["Prior-week 31,282.50"],
    irl: ["EQ ~30,820", "Fri fade band 31,050–31,074"],
    ssl: ["Prior-week 30,357"],
  },
  liqEs: {
    bsl: ["Prior-week 7,810", "Sep 21–25 7,848.50"],
    irl: ["Seed settle 7,804"],
    ssl: ["Prior-week 7,672.75"],
  },
  rules: [
    "One book per day. MNQ or ES, not both same bias.",
    "Judas 9:30–9:45 ET every day. No entry 8:15–9:00 on CPI. Flatten before 13:45 on minutes and the decision.",
    "After 10:00 ET, A+ only on event days.",
    "blake_mech longs stay paper / B+ until WR recovers.",
    "Primary: mechanical + SMT/TJR companion.",
    "PATH floor 0.65. Month cap ~9 — after 9, A+ only or stand. 6–9 is the cap not the goal.",
    "Soft-data longs you skipped that paid are still process wins.",
    "A+ size 2% until A+ sample n≥20 and WR≥65%.",
  ],
  ops: [
    "8:20 CDT brief. 8:30–8:44 Judas. 8:45–9:00 pulses. After 10:00 ET on event days, A+ only.",
    "Blackouts ±15m: 10/5 10:00 · 10/6 8:30 · 10/7 13:45–14:15 · 10/8 8:30 · 10/9 10:00 · 10/14 8:30 and 14:00 · 10/15 8:30 · 10/16 8:30 · 10/28 13:45–15:00 · 10/29 8:30 · 10/30 8:30.",
    "Journal skips on Columbus Day, CPI open with no MSS, and FOMC Wed as process wins.",
    "Sunday night: restamp this file if levels, odds, or actuals drifted. Do not invent fills.",
  ],
  phases: [
    {
      id: "labor",
      label: "Services + minutes",
      start: "2026-10-01",
      end: "2026-10-09",
      character: "NFP already printed soft. This window is ISM Services and the Sep minutes.",
      dailyBias: "Two-way. Hot services or hawkish minutes = October hike repricing. Soft = squeeze.",
      pathQuota: "1–2 PATH is a win. Cap is not the job into minutes.",
      book: "MNQ primary. ES only if NQ is dead.",
      strategy:
        "Thu Oct 1 ISM mfg and Fri Oct 2 NFP already printed. Mon ISM Services 10:00 stand 9:45–10:15. Tue trade 8:30 is not the raid. Wed minutes 14:00 — flatten 13:45, A+ only after 14:15. Thu claims. Fri UMich 10:00, flatten into the weekend.",
      skipIf: "No raid of prior-week H/L. No MSS + IFVG after the print. Anything open at 13:45 Wed.",
      blackouts: "Mon 10:00 · Tue 8:30 · Wed 13:45–14:15 · Thu 8:30 · Fri 10:00",
    },
    {
      id: "holiday_cpi",
      label: "Holiday + CPI",
      start: "2026-10-12",
      end: "2026-10-16",
      character: "Cash closed Monday. CPI Wednesday is the raid, not a directional call.",
      dailyBias: "A / A+ only into CPI. Do not fade the first 30 min.",
      pathQuota: "A / A+ only. If services week already took a hawkish short and CPI is hot, you do not need a second short.",
      book: "One book. MNQ primary.",
      strategy:
        "Mon Columbus Day — cash closed, Globex fake, do not treat Asia as HTF. Tue post-holiday Judas, A+ until the range is in. Wed CPI 8:30 then Beige Book 14:00. Thu PPI + retail sales 8:30. Fri import/export prices 8:30. Hot core → draw prior-week 30,357 after BSL raid + MSS. In-line → stand unless A+. Soft → squeeze 31,282.50 only after SSL in discount.",
      skipIf: "No MSS + IFVG by 10:15 Wed. Do not short the first CPI spike.",
      blackouts: "Wed 8:30 CPI · Wed 14:00 Beige Book · Thu 8:30 PPI/retail · Fri 8:30 import prices",
    },
    {
      id: "digest",
      label: "Digest",
      start: "2026-10-19",
      end: "2026-10-23",
      character: "Quietest cash stretch before the decision. Mechanical only if the range is clean.",
      dailyBias: "Normal PATH if CPI resolved the range. Two-way if it did not.",
      pathQuota: "Normal PATH. Do not force the month quota.",
      book: "MNQ primary. Use post-CPI CMH/CML — do not keep trading the Sep 28–Oct 2 box if taken.",
      strategy:
        "Housing starts Tue 10/20 are not the trigger. Claims Thu 8:30. UMich final Fri 10:00. If CPI resolved the range, HTF draw is that extreme. If not, still inside the prior-week box.",
      skipIf: "No clean raid. Do not swing into Oct 28.",
      blackouts: "Thu 8:30 claims (medium) · Fri 10:00 UMich (medium)",
    },
    {
      id: "fomc",
      label: "FOMC",
      start: "2026-10-26",
      end: "2026-10-28",
      character: "Compression then the event. No SEP this meeting.",
      dailyBias: "Stand into the decision. Delivery is Thu/Fri, not Wed 14:01.",
      pathQuota: "0–1 PATH before 14:00 Wed. After the decision: stand or A+ displacement only.",
      book: "Flatten before 13:45 ET Wednesday. Do not hold a runner into 14:00.",
      strategy:
        "Mon: do not buy strength into the decision. Tue durables 8:30 — A+ only. Wed statement 14:00 + presser 14:30. Hold is the cited base (77.9% as of Oct 4). Hold+hawkish → NQ-lead lower after BSL raid + MSS. +25 hike → both sides first, real move after presser fail. Hold+dovish → raid lows then squeeze, long only discount SSL + MSS.",
      skipIf: "Already have a book this week. Anything still open at 13:45 Wed.",
      blackouts: "Tue 8:30 durables · Wed 13:45–15:00 decision/presser",
    },
    {
      id: "pce",
      label: "GDP + PCE + ECI",
      start: "2026-10-29",
      end: "2026-10-30",
      character: "Post-decision prints. GDP advance and PCE share Thu 8:30. ECI Fri 8:30.",
      dailyBias: "Hot PCE after a hold = December hike repricing. Soft = squeeze. Do not swing into November NFP.",
      pathQuota: "A+ into the prints. No multi-day swing into Nov 6 NFP.",
      book: "MNQ primary.",
      strategy:
        "Thu GDP Q3 advance + PCE Sep 8:30 (BEA). Same 8:00–8:45 blackout. Fri ECI Q3 8:30 (BLS). Mechanical after the second impulse only.",
      skipIf: "No MSS + IFVG by 10:15. Do not carry a runner into November.",
      blackouts: "Thu 8:30 GDP/PCE · Fri 8:30 ECI",
    },
  ],
  outcomes: [
    {
      p: 40,
      name: "Two-way into FOMC",
      detail: "Services + CPI split. NQ stays inside prior-week box into Oct 28. Best PATH: post-ISM, post-CPI second impulse, post-Fed Thu.",
    },
    {
      p: 35,
      name: "Hawkish stack",
      detail: "Hot services and/or hot CPI. Hike odds up. NQ draws prior-week 30,357. ES holds = SMT short month.",
    },
    {
      p: 25,
      name: "Squeeze",
      detail: "Soft data, fade the hike path. Raid lows then squeeze prior-week 31,282.50 / 7,810. Long only SSL in discount + MSS. Do not buy strength into FOMC.",
    },
  ],
};

/** November 2026 — NFP then CPI then minutes. Visible from Sun Nov 1. */
export const MONTH_NOV_2026: MonthPlan = {
  id: "2026-11",
  monthLabel: "November 2026",
  monthStart: "2026-11-01",
  monthEnd: "2026-11-30",
  headline:
    "NFP then CPI then minutes. Not a clean trend. News is liquidity, not a directional call.",
  thesis:
    "Conditional two-way. Oct FOMC already held. NFP hot (+165k). CPI Oct +0.4% m/m / core +0.3%, PPI +0.3% m/m / +6.5% y/y printed. Opens after post-CPI under-PWL. Minutes Wed is next delivery.",
  htfBias:
    "Prior weeks cash broke NQ PWL (Oct 30 session ~28,272–29,180; Nov 2–6 stayed ~26.4k–29.0k under). ES similarly under prior. Do not invent CMH/CML.",
  fed: "Funds 3.75–4.00% after Oct 28 hold (10-2, Cook/Hammack for 25bp). Dec 8–9 is next decision. Post-minutes FedWatch ~90-95% 25bp / ~5-10% 50bp (as of Nov 22). Base case 25bp hike; PCE Wed is the next inflation look.",
  seasonality:
    "November tendency is mixed. Not a setup. Size down into NFP and CPI. Demand A / A+.",
  nq: {
    settle: 29180,
    pwh: 31095,
    pwl: 29904,
    ath: 31095,
    eq: 30500,
    drawUp: "Prior-week 31,095 then next BSL — only if tape is already there. Do not pre-buy.",
    drawDown: "Prior-week low area ~28,272 then next SSL if that goes.",
    note: "PWH/PWL = Oct 26–30 seed. Cash took the low Fri. Live CMH/CML from bars. September and October plans left untouched.",
  },
  es: {
    settle: 7700,
    pwh: 7848.5,
    pwl: 7707.25,
    ath: 7848.5,
    eq: 7778,
    drawUp: "Prior-week 7,848.50",
    drawDown: "Prior-week low area under 7,707",
    note: "PWH/PWL = Oct 26–30 seed. Live CMH/CML from bars. No fake live prints.",
  },
  liqNq: {
    bsl: ["Prior-week 31,095"],
    irl: ["EQ ~30,500", "Fri session high ~29,180"],
    ssl: ["Fri session low ~28,272", "Prior seed PWL 29,904"],
  },
  liqEs: {
    bsl: ["Prior-week 7,848.50"],
    irl: ["Seed settle ~7,700"],
    ssl: ["Prior-week low area"],
  },
  rules: [
    "One book per day. MNQ or ES, not both same bias.",
    "Judas 9:30–9:45 ET every day. No entry 8:15–9:00 on NFP / CPI.",
    "After 10:00 ET, A+ only on event days.",
    "blake_mech longs stay paper / B+ until WR recovers.",
    "Primary: mechanical + SMT/TJR companion.",
    "PATH floor 0.65. Month cap ~9 — after 9, A+ only or stand. 6–9 is the cap not the goal.",
    "Soft-data longs you skipped that paid are still process wins.",
    "A+ size 2% until A+ sample n≥20 and WR≥65%.",
  ],
  ops: [
    "8:20 CDT brief. 8:30–8:44 Judas. 8:45–9:00 pulses. After 10:00 ET on event days, A+ only.",
    "Blackouts ±15m: 11/2 10:00 · 11/3 10:00 · 11/4 8:15/10:00 · 11/5 8:30 · 11/6 8:30 · 11/10 8:30 · 11/12 8:30 · 11/13 8:30 · 11/17 8:30 · 11/18 14:00 · 11/19 8:30 · 11/25 8:30.",
    "Journal skips on NFP Fri, CPI Tue, and minutes Wed as process wins.",
    "Sunday night: restamp this file if levels, odds, or actuals drifted. Do not invent fills.",
  ],
  phases: [
    {
      id: "labor",
      label: "NFP",
      start: "2026-11-02",
      end: "2026-11-06",
      character: "NFP Fri is the raid after ECI in-line and prior PWL break.",
      dailyBias: "Conditional two-way. Lean short only if ISM/ADP/NFP stack hot.",
      pathQuota: "1–2 PATH is a win. Cap is not the job on an NFP week.",
      book: "MNQ primary. ES only if NQ is dead.",
      strategy:
        "Mon ISM Mfg 10:00 stand 9:45–10:15. Tue JOLTS 10:00 stand. Wed ADP 8:15 blackout + ISM Svc 10:00 stand. Thu claims. Fri NFP: no entry 8:15–9:00, second impulse after 9:45, stand if no MSS+IFVG by 10:15.",
      skipIf: "No raid of prior extremes. No displacement after 10:15 on event days.",
      blackouts: "Mon 10:00 · Tue 10:00 · Wed 8:15/10:00 · Thu 8:30 · Fri 8:30",
    },
    {
      id: "holiday_cpi",
      label: "CPI week",
      start: "2026-11-09",
      end: "2026-11-13",
      character: "CPI Tue is the raid after hot NFP. PPI Fri secondary.",
      dailyBias: "A / A+ only into CPI. Do not fade the first 30 min.",
      pathQuota: "A / A+ only. If NFP week already took a hawkish short and CPI is hot, you do not need a second short.",
      book: "One book. MNQ primary.",
      strategy:
        "Mon range-build. Tue CPI 8:30 blackout 8:00–8:45, A+ after 10:00. Wed two-way. Thu claims. Fri PPI 8:30 blackout 8:15–9:00. Hot core → draw prior lows after BSL raid + MSS. In-line → stand unless A+. Soft → squeeze only after SSL in discount.",
      skipIf: "No MSS + IFVG by 10:15 Tue. Do not short the first CPI spike.",
      blackouts: "Tue 8:30 CPI · Thu 8:30 claims · Fri 8:30 PPI",
    },
    {
      id: "digest",
      label: "Minutes",
      start: "2026-11-16",
      end: "2026-11-20",
      character: "Quiet stretch. Minutes Wed 14:00. Mechanical if range clean.",
      dailyBias: "Normal PATH if CPI resolved the range. Two-way if it did not.",
      pathQuota: "Normal PATH. Do not force the month quota.",
      book: "MNQ primary. Use post-CPI CMH/CML.",
      strategy:
        "Retail sales Tue 8:30. Housing Wed. Minutes Wed 14:00 — flatten 13:45. Claims Thu. UMich Fri. If CPI resolved, HTF draw is that extreme.",
      skipIf: "No clean raid. Do not swing into minutes.",
      blackouts: "Tue 8:30 retail · Wed 14:00 minutes",
    },
    {
      id: "pce",
      label: "PCE + GDP",
      start: "2026-11-23",
      end: "2026-11-25",
      character: "Thanksgiving week. PCE and GDP Wed 8:30. Thin.",
      dailyBias: "A+ into the prints. No multi-day into next.",
      pathQuota: "A+ only. Stand on holiday thin.",
      book: "MNQ primary.",
      strategy:
        "Mon flash PMIs 9:45 medium. Tue Consumer Confidence 10:00. Wed GDP 2nd + PCE + Durable Goods + Claims all 8:30 blackout 8:00–8:45, Beige Book 14:00. Thu Thanksgiving closed. Fri early close 13:00. Hot PCE = Dec hike repricing. Thin liquidity.",
      skipIf: "No MSS after print. Do not carry into holiday or thin Friday.",
      blackouts: "Wed 8:30 GDP/PCE/Durable/Claims · Thu closed · Fri early close",
    },
  ],
  outcomes: [
    {
      p: 40,
      name: "Two-way into CPI",
      detail: "NFP hot but CPI in-line. NQ stays under prior PWL. Best PATH: post-CPI second impulse.",
    },
    {
      p: 35,
      name: "Hawkish stack",
      detail: "Hot NFP + hot CPI. Hike odds up. NQ draws lower. SMT short if ES holds.",
    },
    {
      p: 25,
      name: "Squeeze",
      detail: "Soft CPI after hot NFP. Raid lows then squeeze. Long only SSL in discount + MSS.",
    },
  ],
};


/** December 2026 — FOMC + CPI then PCE. Visible from Sun Dec 6. */
export const MONTH_DEC_2026: MonthPlan = {
  id: "2026-12",
  monthLabel: "December 2026",
  monthStart: "2026-12-01",
  monthEnd: "2026-12-31",
  headline:
    "FOMC then CPI then PCE. Not a clean trend. News is liquidity, not a directional call.",
  thesis:
    "Conditional two-way. Nov NFP printed soft (-6k, UR 4.0%). Dec 9 FOMC +25bp to 4.00-4.25% unanimous; CPI Nov -0.1% m/m / core +0.2%; PPI -0.1% / core +0.4%; Retail in-line. Opens after post-FOMC/CPI/PPI under-PWL. PCE Nov +0.1% m/m / core +0.2%; GDP Q3 3rd unrevised +4.3%. Still under-PWL into year-end.",
  htfBias:
    "Prior weeks cash stayed under Oct 26–30 seed PWL (Nov 30–Dec 4 NQ ~26,883–27,737). ES similarly under. Soft NFP does not invalidate under-PWL. Do not invent CMH/CML.",
  fed: "Funds 4.00–4.25% after Dec 9 +25bp unanimous (12-0). SEP end-2027 median 4.6%. Jan 26–27 next decision. CME FedWatch / futures Dec 25-27 ~86% further 25bp. Base case another 25bp. Minutes Wed Dec 30 next look at Dec path.",
  seasonality:
    "December tendency is mixed into year-end. Not a setup. Size down into FOMC and CPI. Demand A / A+.",
  nq: {
    settle: 27200,
    pwh: 31095,
    pwl: 29904,
    ath: 31095,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there. Do not pre-buy.",
    drawDown: "Prior-week lows under ~26,883 then next SSL if that goes.",
    note: "PWH/PWL = Oct 26–30 seed. Live CMH/CML from bars. Prior month plans left untouched.",
  },
  es: {
    settle: 7350,
    pwh: 7848.5,
    pwl: 7707.25,
    ath: 7848.5,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~7,308 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CMH/CML from bars. No fake live prints.",
  },
  liqNq: {
    bsl: ["Prior seed 31,095"],
    irl: ["EQ ~30,500"],
    ssl: ["Prior-week lows ~26,883", "Seed PWL 29,904"],
  },
  liqEs: {
    bsl: ["Prior seed 7,848.50"],
    irl: ["Seed settle ~7,350"],
    ssl: ["Prior-week lows ~7,308"],
  },
  rules: [
    "One book per day. MNQ or ES, not both same bias.",
    "Judas 9:30–9:45 ET every day. No entry 8:15–9:00 on CPI. Flatten before 13:45 on FOMC.",
    "After 10:00 ET, A+ only on event days.",
    "blake_mech longs stay paper / B+ until WR recovers.",
    "Primary: mechanical + SMT/TJR companion.",
    "PATH floor 0.65. Month cap ~9 — after 9, A+ only or stand. 6–9 is the cap not the goal.",
    "Soft-data longs you skipped that paid are still process wins.",
    "A+ size 2% until A+ sample n≥20 and WR≥65%.",
  ],
  ops: [
    "8:20 CDT brief. 8:30–8:44 Judas. 8:45–9:00 pulses. After 10:00 ET on event days, A+ only.",
    "Blackouts ±15m: 12/8 8:30 · 12/9 13:45–15:00 · 12/10 8:30 · 12/15 8:30 · 12/16 8:30 · 12/23 8:30.",
    "Journal skips on FOMC open with no MSS and CPI open with no MSS as process wins.",
    "Sunday night: restamp this file if levels, odds, or actuals drifted. Do not invent fills.",
  ],
  phases: [
    {
      id: "fomc",
      label: "FOMC + CPI",
      start: "2026-12-01",
      end: "2026-12-11",
      character: "Soft NFP already printed. FOMC Wed is the raid; CPI Thu follows.",
      dailyBias: "Stand into the decision. Delivery after presser, then CPI second impulse.",
      pathQuota: "0–1 PATH before 14:00 Wed. After: A+ only.",
      book: "MNQ primary. Flatten before 13:45 Wed.",
      strategy:
        "Mon range-build. Tue trade/productivity 8:30 stand. Wed FOMC 14:00 + SEP + presser 14:30 — flatten 13:45, A+ only after structure. Thu CPI 8:30 blackout 8:15–9:00, A+ after 10:00. Fri digest. Hot CPI after hike = further NQ-lead weakness. Soft CPI = squeeze only after SSL in discount + MSS.",
      skipIf: "Anything open at 13:45 Wed. No MSS + IFVG by 10:15 Thu. No multi-day into CPI.",
      blackouts: "Tue 8:30 · Wed 13:45–15:00 · Thu 8:30",
    },
    {
      id: "digest",
      label: "Digest",
      start: "2026-12-14",
      end: "2026-12-18",
      character: "Post-FOMC/CPI quiet stretch before year-end. Mechanical if range clean.",
      dailyBias: "Normal PATH if FOMC/CPI resolved the range. Two-way if not.",
      pathQuota: "Normal PATH. Do not force the month quota.",
      book: "MNQ primary. Use post-event CMH/CML.",
      strategy:
        "PPI Tue 8:30. Retail sales Wed 8:30. Claims Thu. If FOMC/CPI resolved, HTF draw is that extreme. Else still inside prior box.",
      skipIf: "No clean raid. Do not swing into year-end.",
      blackouts: "Tue 8:30 PPI · Wed 8:30 retail (medium)",
    },
    {
      id: "pce",
      label: "PCE + GDP",
      start: "2026-12-21",
      end: "2026-12-23",
      character: "Year-end inflation look. GDP 3rd + PCE Nov 8:30. Thin.",
      dailyBias: "A+ into the prints. No multi-day into holiday.",
      pathQuota: "A+ only.",
      book: "MNQ primary.",
      strategy:
        "Wed GDP Q3 3rd + PCE Nov 8:30. Same 8:00–8:45 blackout. Mechanical after second impulse only. Flatten into Christmas.",
      skipIf: "No MSS after print. Do not carry into holiday.",
      blackouts: "Wed 8:30 GDP/PCE",
    },
    {
      id: "holiday_cpi",
      label: "Holiday",
      start: "2026-12-24",
      end: "2026-12-31",
      character: "Christmas thin. Early close Eve, closed Day. No HTF.",
      dailyBias: "Stand. Thin Globex not HTF.",
      pathQuota: "0. Stand.",
      book: "None. Flatten.",
      strategy:
        "Thu early close. Fri closed. No PATH. Do not treat Asia/Globex as HTF.",
      skipIf: "Any entry. Thin is not a setup.",
      blackouts: "Thu early close · Fri closed",
    },
  ],
  outcomes: [
    {
      p: 40,
      name: "Hawkish FOMC + hot CPI",
      detail: "Hike delivered. Hot CPI. NQ draws lower under prior PWL. SMT short if ES holds.",
    },
    {
      p: 35,
      name: "In-line hike + in-line CPI",
      detail: "Two-way under prior PWL. Best PATH: post-FOMC second impulse or post-CPI.",
    },
    {
      p: 25,
      name: "Soft CPI after hike",
      detail: "Squeeze. Raid lows then squeeze. Long only SSL in discount + MSS. Do not buy strength.",
    },
  ],
};


/** January 2027 — labor then CPI then FOMC. Visible from Sun Dec 27. */
export const MONTH_JAN_2027: MonthPlan = {
  id: "2027-01",
  monthLabel: "January 2027",
  monthStart: "2027-01-01",
  monthEnd: "2027-01-31",
  headline:
    "Labor then CPI then FOMC. Not a clean trend. News is liquidity, not a directional call.",
  thesis:
    "Conditional two-way. Dec PCE softish +0.1% m/m / core +0.2%, GDP unrevised +4.3%. Under Oct seed PWL into year-end. Jan 8 NFP then Jan 13 CPI then Jan 27 FOMC. Do not invent CMH/CML.",
  htfBias:
    "Prior cash stayed under Oct 26–30 seed PWL. Soft prior prints do not invalidate under-PWL. Do not invent CMH/CML.",
  fed: "Funds 4.00–4.25% after Dec 9 +25bp unanimous (12-0). Jan 26–27 next decision. CME FedWatch / futures Dec 25-27 ~86% further 25bp. Base case another 25bp. NFP/CPI are the next looks.",
  seasonality:
    "January tendency mixed after year-end. Not a setup. Size down into NFP, CPI, FOMC. Demand A / A+.",
  nq: {
    settle: 28270,
    pwh: 31095,
    pwl: 29904,
    ath: 31095,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there. Do not pre-buy.",
    drawDown: "Prior-week lows under ~27,578 then next SSL if that goes.",
    note: "PWH/PWL = Oct 26–30 seed. Live CMH/CML from bars. Prior month plans left untouched.",
  },
  es: {
    settle: 7494,
    pwh: 7848.5,
    pwl: 7707.25,
    ath: 7848.5,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~7,344 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CMH/CML from bars. No fake live prints.",
  },
  liqNq: {
    bsl: ["Prior seed 31,095"],
    irl: ["EQ ~30,500"],
    ssl: ["Prior-week lows ~27,578", "Seed PWL 29,904"],
  },
  liqEs: {
    bsl: ["Prior seed 7,848.50"],
    irl: ["Seed settle ~7,494"],
    ssl: ["Prior-week lows ~7,344"],
  },
  rules: [
    "One book per day. MNQ or ES, not both same bias.",
    "Judas 9:30–9:45 ET every day. No entry 8:15–9:00 on NFP / CPI. Flatten before 13:45 on FOMC.",
    "After 10:00 ET, A+ only on event days.",
    "blake_mech longs stay paper / B+ until WR recovers.",
    "Primary: mechanical + SMT/TJR companion.",
    "PATH floor 0.65. Month cap ~9 — after 9, A+ only or stand. 6–9 is the cap not the goal.",
    "Soft-data longs you skipped that paid are still process wins.",
    "A+ size 2% until A+ sample n≥20 and WR≥65%.",
  ],
  ops: [
    "8:20 CDT brief.",
  ],
  phases: [
    {
      id: "holiday_cpi",
      label: "Holiday open",
      start: "2027-01-01",
      end: "2027-01-02",
      character: "New Year's closed then thin reopen. No HTF.",
      dailyBias: "Stand. Thin Globex not HTF.",
      pathQuota: "0. Stand.",
      book: "None. Flatten.",
      strategy: "Fri closed. Mon thin. No PATH. Do not treat Asia/Globex as HTF.",
      skipIf: "Any entry. Thin is not a setup.",
      blackouts: "Fri closed",
    },
    {
      id: "labor",
      label: "Labor",
      start: "2027-01-04",
      end: "2027-01-08",
      character: "ISM mfg / JOLTS Tue. ADP Wed. ISM svc Thu. NFP Fri. News is liquidity.",
      dailyBias: "A+ into the prints. Selective otherwise.",
      pathQuota: "A+ into NFP. Normal PATH if range clean.",
      book: "MNQ primary. Use live CMH/CML.",
      strategy:
        "Tue ISM Mfg + JOLTS 10:00. Wed ADP 8:15. Thu ISM Svc 10:00. Fri NFP 8:30. Same 8:00–8:45 blackout on NFP. Mechanical after second impulse only.",
      skipIf: "No MSS after print. Do not carry into CPI.",
      blackouts: "Tue 10:00 · Wed 8:15 · Fri 8:30",
    },
    {
      id: "digest",
      label: "Digest",
      start: "2027-01-11",
      end: "2027-01-12",
      character: "Post-NFP quiet before CPI. Mechanical if range clean.",
      dailyBias: "Normal PATH if NFP resolved the range. Two-way if not.",
      pathQuota: "Normal PATH. Do not force the month quota.",
      book: "MNQ primary. Use post-event CMH/CML.",
      strategy: "Quiet. Claims Thu. If NFP resolved, HTF draw is that extreme. Else still inside prior box.",
      skipIf: "No clean raid. Do not swing into CPI.",
      blackouts: "Thu 8:30 claims (medium)",
    },
    {
      id: "holiday_cpi",
      label: "CPI",
      start: "2027-01-13",
      end: "2027-01-15",
      character: "CPI Wed then PPI Thu then Retail Fri. Inflation look.",
      dailyBias: "A+ into the prints. No multi-day into FOMC.",
      pathQuota: "A+ only.",
      book: "MNQ primary.",
      strategy:
        "Wed CPI Dec 8:30. Thu PPI 8:30. Fri Retail 8:30. Same 8:00–8:45 blackout. Mechanical after second impulse only. Flatten into weekend.",
      skipIf: "No MSS after print. Do not carry into FOMC week.",
      blackouts: "Wed 8:30 CPI · Thu 8:30 PPI · Fri 8:30 retail",
    },
    {
      id: "fomc",
      label: "FOMC",
      start: "2027-01-25",
      end: "2027-01-28",
      character: "FOMC decision Wed. GDP/PCE Thu. Thin into decision.",
      dailyBias: "A+ into the decision. Flatten before 13:45 Wed.",
      pathQuota: "A+ only.",
      book: "MNQ primary.",
      strategy:
        "Wed FOMC 14:00 + presser 14:30. Thu GDP Q4 adv + PCE Dec 8:30. Flatten before 13:45 Wed. Mechanical after second impulse only. No multi-day.",
      skipIf: "Anything open at 13:45 Wed. No MSS after print.",
      blackouts: "Wed 13:45–15:00 · Thu 8:30",
    },
  ],
  outcomes: [
    {
      p: 40,
      name: "Hawkish labor + hot CPI",
      detail: "Hike odds up. NQ draws lower under prior PWL. SMT short if ES holds.",
    },
    {
      p: 35,
      name: "In-line stack",
      detail: "Two-way under prior PWL. Best PATH: post-NFP or post-CPI second impulse.",
    },
    {
      p: 25,
      name: "Soft labor + soft CPI",
      detail: "Squeeze. Raid lows then squeeze. Long only SSL in discount + MSS. Do not buy strength.",
    },
  ],
};
const MONTH_PLANS: MonthPlan[] = [MONTH_JAN_2027, MONTH_DEC_2026, MONTH_NOV_2026, MONTH_OCT_2026, MONTH_SEP_2026];

export function resolveMonthAhead(now = new Date()): MonthAheadRead | null {
  const dateKey = etDateKey(now);
  for (const plan of MONTH_PLANS) {
    const prepDay = addDays(plan.monthStart, -1);
    if (dateKey < prepDay || dateKey > plan.monthEnd) continue;
    const phase = plan.phases.find((p) => dateKey >= p.start && dateKey <= p.end) ?? null;
    const nextPhase = plan.phases.find((p) => p.start > dateKey) ?? null;
    const window: MonthAheadRead["window"] =
      dateKey < plan.monthStart ? "prep" : dateKey > plan.monthEnd ? "done" : "live";
    return {
      plan,
      dateKey,
      phase,
      nextPhase,
      window,
      live: false,
      refreshedAt: now.toISOString(),
    };
  }
  return null;
}

/** The month phase whose start–end contains dateKey, or null. */
export function monthPhaseFor(dateKey: string): MonthPhase | null {
  for (const plan of MONTH_PLANS) {
    const hit = plan.phases.find((p) => dateKey >= p.start && dateKey <= p.end);
    if (hit) return hit;
  }
  return null;
}

/** HUD line for the live phase, or the next one, or null. */
export function monthAheadFocusLine(read: MonthAheadRead | null): string | null {
  if (!read) return null;
  const p = read.phase ?? read.nextPhase;
  if (!p) return null;
  const tag = read.phase ? read.plan.monthLabel.slice(0, 3).toUpperCase() : `${read.plan.monthLabel.slice(0, 3).toUpperCase()} NEXT`;
  return `${tag} · ${p.label} · ${p.dailyBias}`;
}

export function currentMonthPlan(now = new Date()): MonthPlan | null {
  const key = etDateKey(now);
  for (const plan of MONTH_PLANS) {
    if (key >= plan.monthStart && key <= plan.monthEnd) return plan;
  }
  return MONTH_PLANS[0] ?? null;
}

export function monthPhase(plan: MonthPlan, dateKey: string): MonthPhase | null {
  for (const ph of plan.phases) {
    if (dateKey >= ph.start && dateKey <= ph.end) return ph;
  }
  return null;
}

export function nextMonthPhase(plan: MonthPlan, dateKey: string): MonthPhase | null {
  for (const ph of plan.phases) {
    if (ph.start > dateKey) return ph;
  }
  return null;
}

function barInMonth(t: number, monthStart: string, monthEnd: string, today: string): boolean {
  const d = etDateKey(new Date(t));
  return d >= monthStart && d <= monthEnd && d <= today;
}

export function monthRangeFromBars(
  bars: OhlcBar[],
  monthStart: string,
  monthEnd: string,
  now = new Date(),
): { high: number; low: number } | null {
  const today = etDateKey(now);
  let high = -Infinity;
  let low = Infinity;
  let n = 0;
  for (const b of bars) {
    if (!barInMonth(b.t, monthStart, monthEnd, today)) continue;
    if (b.h > high) high = b.h;
    if (b.l < low) low = b.l;
    n++;
  }
  return n > 0 ? { high, low } : null;
}

function overlayBook(seed: MonthBookLevels, range: { high: number; low: number } | null): MonthBookLevels {
  if (!range) return seed;
  const cmh = +range.high.toFixed(2);
  const cml = +range.low.toFixed(2);
  const liveEq = +((cmh + cml) / 2).toFixed(2);
  const tookPwh = cmh >= seed.pwh - 0.25;
  const tookPwl = cml <= seed.pwl + 0.25;
  return {
    ...seed,
    cmh,
    cml,
    live: true,
    eq: liveEq,
    drawUp: tookPwh
      ? `CMH ${cmh.toFixed(2)} took PWH ${seed.pwh.toFixed(2)} — next ${seed.drawUp}`
      : `CMH ${cmh.toFixed(2)} then PWH ${seed.pwh.toFixed(2)} · ${seed.drawUp}`,
    drawDown: tookPwl
      ? `CML ${cml.toFixed(2)} took PWL ${seed.pwl.toFixed(2)} — next ${seed.drawDown}`
      : `CML ${cml.toFixed(2)} then PWL ${seed.pwl.toFixed(2)} · ${seed.drawDown}`,
    note: `${seed.note} LIVE CMH ${cmh.toFixed(2)} / CML ${cml.toFixed(2)} from this month’s tape (no lookahead).`,
  };
}

function isNq(symbol: string): boolean {
  return /NQ/i.test(symbol);
}
function isEs(symbol: string): boolean {
  return /ES/i.test(symbol);
}

/** Stamp live monthly range onto the Sunday seed. Prior PWH/PWL stay. */
export function overlayMonthAhead(
  read: MonthAheadRead | null,
  books: { symbol: string; bars: OhlcBar[] }[],
  now = new Date(),
): MonthAheadRead | null {
  if (!read) return null;
  const { plan } = read;
  let nq = plan.nq;
  let es = plan.es;
  for (const b of books) {
    const range = monthRangeFromBars(b.bars, plan.monthStart, plan.monthEnd, now);
    if (isNq(b.symbol)) nq = overlayBook(nq, range);
    if (isEs(b.symbol)) es = overlayBook(es, range);
  }
  return {
    ...read,
    plan: { ...plan, nq, es },
    live: Boolean(nq.live || es.live),
    refreshedAt: now.toISOString(),
  };
}
