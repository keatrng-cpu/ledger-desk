/**
 * Week-ahead plan the desk, session brief, brain, and HUD all read.
 * Sunday seed is static. Live CWH/CWL overlay from bars (no lookahead).
 * Official prints land in src/data/week-prints.json when Grok restamps them.
 * A restamp patches this file. scripts/plan-file-guard.mjs refuses a stub token
 * or a write that shrinks it by more than half.
 */

import rawPrints from "@/data/week-prints.json";
import type { OhlcBar } from "@/lib/market/types";
import { etWallParts } from "./sessions";

export type WeekDayKind =
  | "range_build"
  | "two_way"
  | "a_plus_only"
  | "selective"
  | "nfp"
  | "holiday"
  | "event";

export interface WeekBookLevels {
  settle: number;
  rangeLo: number;
  rangeHi: number;
  pwh: number;
  pwl: number;
  eq: number;
  drawUp: string;
  drawDown: string;
  note: string;
  cwh?: number | null;
  cwl?: number | null;
  live?: boolean;
}

export interface WeekDayPlan {
  date: string;
  weekday: string;
  dailyBias: string;
  kind: WeekDayKind;
  news: {
    timeEt: string;
    name: string;
    impact: "high" | "medium";
    note: string;
    actual?: string;
    vs?: string;
  }[];
  likelyTape: string;
  trade: string;
  skipIf: string;
  pathNote: string;
  printed?: boolean;
}

export interface WeekPlan {
  id: string;
  weekLabel: string;
  weekStart: string;
  weekEnd: string;
  headline: string;
  htfBias: string;
  po3: string;
  macro: string;
  asymmetry: string;
  nq: WeekBookLevels;
  es: WeekBookLevels;
  filters: string[];
  ops: string[];
  outcomes: { p: number; name: string; detail: string }[];
  days: WeekDayPlan[];
}

export interface WeekAheadRead {
  plan: WeekPlan;
  dateKey: string;
  today: WeekDayPlan | null;
  next: WeekDayPlan | null;
  phase: "prep" | "live" | "done";
  focus: WeekDayPlan | null;
  live: boolean;
  refreshedAt: string;
}

export interface WeekPrint {
  date: string;
  name: string;
  actual?: string;
  vs?: string;
  note?: string;
}

const PRINTS: WeekPrint[] = (Array.isArray(rawPrints) ? rawPrints : []) as WeekPrint[];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function etDateKey(now = new Date()): string {
  const p = etWallParts(now.getTime());
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
}

/** Week of Oct 26 – Oct 30 2026. Durable → FOMC → GDP/PCE/claims → ECI. */
export const WEEK_OCT26_OCT30: WeekPlan = {
  id: "2026-09-28",
  weekLabel: "Oct 26 – Oct 30, 2026",
  weekStart: "2026-10-26",
  weekEnd: "2026-10-30",
  headline:
    "FOMC/GDP week. Durable Tue, FOMC Wed, GDP+PCE+claims Thu, ECI Fri 8:30. No multi-day swing into Friday.",
  htfBias:
    "Prior week already ran NQ to 31,095 / ES to 7,848.50. This week opens inside that box. Core PCE already printed soft. Hot NFP = October hike repricing, NQ-lead weakness. Soft NFP = squeeze. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue JOLTS manipulates. Wed PCE distributes. Thu ISM/claims. Fri NFP is the week’s event.",
  macro:
    "Tue Durable Goods Sep +1.8% (exp ~1.4%). Wed FOMC hold 3.75-4.00% (10-2, Cook/Hammack for 25bp hike). Thu GDP Q3 +3.4% (exp ~3.1-3.2%), claims 194k (exp ~198k), PCE Sep +0.5% m/m / +3.6% y/y, core +0.3%/3.1%. Fri ECI Q3 pending 8:30 (cons 0.8% q/q). Week tape so far: NQ ~29,024–30,178, ES ~7,652–7,820. Dec hike odds ~71-86% post-prints (Benzinga 71.4%, earlier 85+).",
  asymmetry:
    "A+ into the prints. Flatten before NFP unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 30889,
    rangeLo: 29904,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior-week 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week 29,904 then next SSL",
    note: "PWH/PWL = Oct 19–23 week (NQ ~30,113 / ~28,987). Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7804,
    rangeLo: 7707,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior-week 7,848.50",
    drawDown: "Prior-week 7,707.25",
    note: "PWH/PWL = Oct 19–23 ES week (~7,812 / ~7,648). Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: Durable Tue 8:30 · FOMC Wed 14:00 · GDP/PCE/claims Thu 8:30 · ECI Fri 8:30",
    "No entry 8:00–8:45 Wed or Fri",
    "No multi-day swing into Fri NFP",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Tue stand 9:45–10:15",
    "Wed second impulse only after 9:45",
    "Thu ISM 9:45–10:15 stand",
    "Fri ECI blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot PCE and/or hot NFP", detail: "October hike repricing. NQ-lead lower. Short after BSL raid + MSS. Do not fade strength into Friday." },
    { p: 35, name: "In-line slate", detail: "Two-way inside last week’s box. Stand unless A+. Oct hike odds already cooled after PCE; NFP is the swing, not a fresh tick." },
    { p: 25, name: "Soft PCE / soft NFP", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into the next print." },
  ],
  days: [
    {
      date: "2026-10-26",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "Opened inside prior-week box. No high-impact. Range-build expected.",
      trade: "Mechanical only on prior-week H/L raid + MSS.",
      skipIf: "No raid of PWH/PWL.",
      pathNote: "Sunday inside-week holds into Mon close.",
    },
    {
      date: "2026-10-27",
      weekday: "Tue",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Durable Goods Orders (Sep P)", impact: "medium", note: "Printed +1.8%" }],
      likelyTape: "Durable +1.8% (exp ~1.4%). Still inside prior-week.",
      trade: "Stand unless A+ after 9:45.",
      skipIf: "No clear MSS after the print.",
      pathNote: "Inside-week story intact.",
    },
    {
      date: "2026-10-28",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "14:00", name: "FOMC Rate Decision", impact: "high", note: "Hold 3.75-4.00% 10-2" },
        { timeEt: "14:30", name: "FOMC Press Conference", impact: "high", note: "" }
      ],
      likelyTape: "FOMC hold as expected. Tape stayed inside box post-decision.",
      trade: "Second impulse only after 9:45. Flatten into the print.",
      skipIf: "No entry 8:00-8:45.",
      pathNote: "Inside-week holds. Dec hike odds elevated.",
    },
    {
      date: "2026-10-29",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "GDP Q3 (advance)", impact: "high", note: "+3.4%" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "194k" },
        { timeEt: "08:30", name: "PCE / Personal Income (Sep)", impact: "high", note: "core +0.3%/3.1%" }
      ],
      likelyTape: "Hot GDP +3.4%, claims 194k, PCE hot headline. Still no PWH/PWL take.",
      trade: "A+ only after the 8:30 cluster. Stand 9:45-10:15.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Inside-week story holds into Thu close.",
    },
    {
      date: "2026-10-30",
      weekday: "Fri",
      dailyBias: "Bearish / breakdown",
      kind: "a_plus_only",
      news: [{ timeEt: "08:30", name: "Employment Cost Index (Q3)", impact: "high", note: "+0.8% in-line", actual: "+0.8% q/q", vs: "exp 0.8% / prev 0.9%" }],
      likelyTape: "ECI +0.8% in-line (not hot). Cash broke PWL hard: NQ session ~28,272–29,180 vs PWL 29,904 / PWH 31,095; ES similarly under 7,707. Inside-week invalidated on downside. Month-end tech sell.",
      trade: "A+ only after 10:00. Short only on BSL raid + MSS if offered; do not chase the flush.",
      skipIf: "No entry 8:15–9:00. No multi-day swing. No fade of the breakdown without structure.",
      pathNote: "Sunday inside-week story broken by the PWL take. Live CWH/CWL from bars. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Nov 2 – Nov 6 2026. ISM Mfg → JOLTS → ADP/ISM Svc → claims → NFP. */
export const WEEK_NOV2_NOV6: WeekPlan = {
  id: "2026-11-02",
  weekLabel: "Nov 2 – Nov 6, 2026",
  weekStart: "2026-11-02",
  weekEnd: "2026-11-06",
  headline:
    "NFP week. ISM Mfg Mon 10:00, JOLTS Tue 10:00, ADP+ISM Svc Wed, claims Thu, NFP Fri 8:30. No multi-day swing into Friday.",
  htfBias:
    "Prior week (Oct 26–30) seed PWH/PWL NQ 31,095 / 29,904; cash broke PWL hard Fri (session ~28,272–29,180). Opens after downside invalidation of inside-week. Dec hike odds ~68-73% post-ECI. Hot NFP = further hike repricing. Soft = squeeze. Do not invent CWH/CWL.",
  po3: "Mon ISM range-build. Tue JOLTS manipulates. Wed ADP/ISM distributes. Thu claims. Fri NFP is the week’s event.",
  macro:
    "Mon ISM Manufacturing PMI (Oct) 10:00 printed 55.5 (exp ~54.5-54.7 / prev 54.5). Tue JOLTS Job Openings (Sep) 10:00 printed 7.523M (exp ~7.16M / prev 7.079M rev 7.190M). Wed ADP Employment (Oct) 08:15 printed 86K (exp ~67-69K) + ISM Services PMI (Oct) 10:00 printed 54.5 (exp 54.8 / prev 54.9). Thu Initial Jobless Claims 08:30 printed 189k (exp ~196-197k / prev 195k rev). Fri NFP +165k (exp ~59-65k), UR 4.1%, AHE +0.4%/3.1%; UMich 51.0 (exp ~48). Dec hike odds ~78-80% post-NFP. Live CWH/CWL from bars.",
  asymmetry:
    "A+ into the prints. Flatten before NFP unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 29180,
    rangeLo: 28272,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior-week 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week low area ~28,272 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (NQ 31,095 / 29,904). Cash took the low Fri. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7700,
    rangeLo: 7650,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior-week 7,848.50",
    drawDown: "Prior-week low area under 7,707",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: ISM Mfg Mon 10:00 · JOLTS Tue 10:00 · ADP Wed 08:15 · ISM Svc Wed 10:00 · claims Thu 08:30 · NFP Fri 08:30",
    "No entry 8:00–8:45 Fri",
    "No multi-day swing into Fri NFP",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand 9:45–10:15",
    "Tue stand 9:45–10:15",
    "Wed ADP blackout 8:00–8:45; ISM 9:45–10:15 stand",
    "Fri NFP blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot NFP and/or hot ISM", detail: "December hike repricing. NQ-lead lower. Short after BSL raid + MSS. Do not fade strength into Friday." },
    { p: 35, name: "In-line slate", detail: "Two-way after prior-week breakdown. Stand unless A+. Dec hike odds already cooled after ECI; NFP is the swing." },
    { p: 25, name: "Soft NFP / soft ISM", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into the next print." },
  ],
  days: [
    {
      date: "2026-11-02",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [{ timeEt: "10:00", name: "ISM Manufacturing PMI (Oct)", impact: "high", note: "Printed 55.5", actual: "55.5", vs: "exp ~54.5-54.7 / prev 54.5" }],
      likelyTape: "Opens after prior-week PWL break. ISM 55.5 beat. Session stayed under PWL (NQ ~28.1k-28.9k, ES ~7.58k-7.69k).",
      trade: "Stand 9:45–10:15. Mechanical only on prior-week H/L raid + MSS after.",
      skipIf: "No raid of prior-week extremes. No clear MSS after the print.",
      pathNote: "Prior-week downside break is the context. Live CWH/CWL from bars. Sunday post-PWL story holds.",
      printed: true,
    },
    {
      date: "2026-11-03",
      weekday: "Tue",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [{ timeEt: "10:00", name: "JOLTS Job Openings (Sep)", impact: "high", note: "Printed 7.523M", actual: "7.523M", vs: "exp ~7.16M / prev 7.079M (rev 7.190M)" }],
      likelyTape: "JOLTS 7.523M beat. Session stayed well under PWL (NQ ~28.0k-28.4k). Post-breakdown two-way holds.",
      trade: "Stand 9:45–10:15 unless A+ after 10:15.",
      skipIf: "No clear MSS after the print.",
      pathNote: "Prior-week downside break context intact. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-04",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "08:15", name: "ADP Employment (Oct)", impact: "high", note: "Printed 86K", actual: "86K", vs: "exp ~67-69K / prev 86K rev" },
        { timeEt: "10:00", name: "ISM Services PMI (Oct)", impact: "high", note: "Printed 54.5", actual: "54.5", vs: "exp 54.8 / prev 54.9" }
      ],
      likelyTape: "ADP 86K beat + ISM Svc 54.5 slight miss. Session stayed well under PWL (NQ ~27.6k-29.0k). Post-breakdown selective holds; no PWH/PWL take.",
      trade: "ADP blackout 8:00–8:45. ISM stand 9:45–10:15. A+ only after second impulse.",
      skipIf: "No entry 8:00-8:45. No clear MSS after either print. No multi-day into Fri.",
      pathNote: "Prior-week downside break context intact. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-05",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 189k", actual: "189k", vs: "exp ~196-197k / prev 195k rev" }],
      likelyTape: "Claims 189k soft (exp ~196k). Session stayed well under PWL (NQ ~26.7k-28.7k). Post-breakdown selective holds; no PWH/PWL take.",
      trade: "A+ only after 8:30. Stand unless clear structure.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Prior-week downside break context intact. Live CWH/CWL from bars. No HTF trend invented. Do not swing into NFP.",
      printed: true,
    },
    {
      date: "2026-11-06",
      weekday: "Fri",
      dailyBias: "Event / A+ only",
      kind: "nfp",
      news: [
        { timeEt: "08:30", name: "NFP / Employment Situation (Oct)", impact: "high", note: "Printed +165k", actual: "+165k / UR 4.1%", vs: "exp ~59-65k / UR 4.2%" },
        { timeEt: "10:00", name: "UMich Sentiment (Nov P)", impact: "medium", note: "Printed 51.0", actual: "51.0", vs: "exp ~48 / prev 48" }
      ],
      likelyTape: "Hot NFP +165k (exp ~65k), UR 4.1%. Session stayed well under PWL (NQ ~26.4k-27.4k, ES ~7.35k-7.47k). Post-breakdown selective holds; no PWH/PWL take. Hike odds up.",
      trade: "A+ only after 10:00. Short only on BSL raid + MSS if offered; do not chase.",
      skipIf: "No entry 8:15–9:00. No multi-day swing. No fade of the first impulse without structure.",
      pathNote: "Prior-week downside break context intact. Live CWH/CWL from bars. No HTF trend invented. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Nov 9 – Nov 13 2026. CPI Tue → claims Thu → PPI Fri. */
export const WEEK_NOV9_NOV13: WeekPlan = {
  id: "2026-11-09",
  weekLabel: "Nov 9 – Nov 13, 2026",
  weekStart: "2026-11-09",
  weekEnd: "2026-11-13",
  headline:
    "CPI week. CPI Oct Tue 8:30, claims Thu 8:30, PPI Oct Fri 8:30. No multi-day swing into Friday. Post-hot-NFP context.",
  htfBias:
    "Prior week (Nov 2–6) tape stayed well under Oct 26–30 PWL after hot NFP +165k. Opens inside the post-breakdown range. CPI Oct printed +0.4% m/m / core +0.3% m/m (BLS). Thu claims printed 200k (DOL, week ending Nov 7). Dec hike odds ~100% post-CPI/PPI (CME FedWatch; ~90% 25bp / ~10% 50bp after slight PPI miss). Sunday post-breakdown under-PWL story holds. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue CPI manipulates. Wed two-way. Thu claims. Fri PPI is the week’s secondary event.",
  macro:
    "Mon no high-impact. Tue CPI (Oct) printed +0.4% m/m / core +0.3% m/m (BLS USDL-26-1685). No 12-month change: October 2025 was not collected. Thu Initial Jobless Claims printed 200k (DOL, week ending Nov 7; prior rev 191k from 189k; 4-wk avg 195,250). Fri PPI (Oct) printed +0.3% m/m / +6.5% y/y (BLS USDL 26-1687). Slight miss MoM. No NFP. Dec hike odds still ~100% (CME FedWatch ~90% 25bp / ~10% 50bp post-PPI). Live CWH/CWL from bars. This-week range NQ ~26.75k–28.70k / ES ~7.36k–7.67k, still under seed PWL.",
  asymmetry:
    "A+ into the prints. Flatten before CPI unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 27400,
    rangeLo: 26400,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week low area ~26,400 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Nov 2–6) stayed under. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7400,
    rangeLo: 7350,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week low area ~7,350 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: CPI Tue 08:30 · claims Thu 08:30 · PPI Fri 08:30",
    "No entry 8:00–8:45 Tue or Fri",
    "No multi-day swing into Fri PPI",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand unless clean raid",
    "Tue CPI blackout 8:00–8:45; A+ only after 10:00",
    "Thu claims stand after 8:30",
    "Fri PPI blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot CPI and/or hot PPI", detail: "December hike repricing. NQ-lead lower. Short after BSL raid + MSS. Do not fade strength into Friday." },
    { p: 35, name: "In-line slate", detail: "Two-way after prior-week breakdown. Stand unless A+. Dec hike odds already firm after CPI; PPI is secondary." },
    { p: 25, name: "Soft CPI / soft PPI", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into the next print." },
  ],
  days: [
    {
      date: "2026-11-09",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "Opens inside post-breakdown range under PWL. No high-impact. Range-build expected.",
      trade: "Stand unless clean raid of prior extremes + MSS.",
      skipIf: "No raid. No clear structure.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-11-10",
      weekday: "Tue",
      dailyBias: "Event / selective",
      kind: "event",
      news: [{ timeEt: "08:30", name: "CPI (Oct)", impact: "high", note: "Printed +0.4% m/m / core +0.3%", actual: "+0.4% m/m / core +0.3% m/m", vs: "exp 0.3%/0.2% / prev 0.6%/0.3%" }],
      likelyTape: "CPI +0.4% m/m hot vs 0.3%. Session stayed under PWL (NQ ~27.5k-28.1k). Post-breakdown selective holds; no PWH/PWL take. Hike odds firm.",
      trade: "CPI blackout 8:00–8:45. A+ only after 10:00. Stand unless clear MSS.",
      skipIf: "No entry 8:00-8:45. No clear MSS after print. No multi-day into Fri.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-11",
      weekday: "Wed",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [],
      likelyTape: "No high-impact. Session stayed under PWL. Post-breakdown two-way holds.",
      trade: "Stand unless A+ after clear structure.",
      skipIf: "No clear MSS.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-11-12",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 200k", actual: "200k", vs: "prev 189k rev 191k" }],
      likelyTape: "Claims 200k. Session stayed under PWL. Post-breakdown selective holds; no PWH/PWL take.",
      trade: "A+ only after 8:30. Stand unless clear structure.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-13",
      weekday: "Fri",
      dailyBias: "Event / A+ only",
      kind: "a_plus_only",
      news: [{ timeEt: "08:30", name: "PPI (Oct)", impact: "high", note: "Printed +0.3% m/m / +6.5% y/y", actual: "+0.3% m/m / +6.5% y/y", vs: "exp ~0.4%/6.6%" }],
      likelyTape: "PPI +0.3% slight miss. Session stayed under PWL (NQ ~26.75k-28.70k). Post-breakdown selective holds; no PWH/PWL take. Hike odds still firm.",
      trade: "A+ only after 10:00. Stand unless clear structure.",
      skipIf: "No entry 8:15–9:00. No multi-day swing. No fade without structure.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Nov 16 – Nov 20 2026. Retail Sales Tue → Housing/Minutes Wed → claims Thu → UMich Fri. */
export const WEEK_NOV16_NOV20: WeekPlan = {
  id: "2026-11-16",
  weekLabel: "Nov 16 – Nov 20, 2026",
  weekStart: "2026-11-16",
  weekEnd: "2026-11-20",
  headline:
    "Post-CPI week. Retail Sales Tue 8:30, Housing Starts + FOMC Minutes Wed, claims Thu 8:30, UMich Fri 10:00. No multi-day swing. Under-PWL context.",
  htfBias:
    "Prior week (Nov 9–13) tape stayed under Oct 26–30 seed PWL after CPI/PPI. Opens inside the post-breakdown range. Dec hike odds ~90%+ 25bp (50bp erased). Sunday post-breakdown under-PWL story holds. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue retail manipulates. Wed minutes. Thu claims. Fri UMich secondary.",
  macro:
    "Mon no high-impact. Tue Retail Sales (Oct) printed +0.4% (exp ~0.3%). Wed Housing Starts (Oct) 1.189M soft + FOMC Minutes (Oct) nearly all expect Dec hike. Thu claims printed 203k. Fri UMich (Nov F) 51.5 in-line. Dec hike odds ~90-95% 25bp. Live CWH/CWL from bars. This-week range NQ ~25.24k–27.83k / ES ~6.94k–7.22k, still under seed PWL.",
  asymmetry:
    "A+ into the prints. Flatten before weekend. blake_mech longs stay paper.",
  nq: {
    settle: 28118,
    rangeLo: 25200,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "This-week lows under ~25,200 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week stayed under. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7100,
    rangeLo: 6930,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "This-week lows under ~6,930 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: Retail Tue 08:30 · Housing/Minutes Wed 08:30/14:00 · claims Thu 08:30 · UMich Fri 10:00",
    "No entry 8:00–8:45 Tue or Thu",
    "No multi-day swing into Fri",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand unless clean raid",
    "Tue retail stand after 8:30",
    "Wed minutes secondary",
    "Thu claims stand after 8:30",
    "Fri UMich stand after 10:00",
  ],
  outcomes: [
    { p: 45, name: "Two-way under PWL", detail: "Tape stays under seed PWL. Best PATH: post-print second impulse." },
    { p: 35, name: "Hot retail extension", detail: "Hot retail. Hike odds firm. Draw prior lows. Stand unless A+." },
    { p: 20, name: "Soft retail squeeze", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into next print." },
  ],
  days: [
    {
      date: "2026-11-16",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "Opens inside post-breakdown range under PWL. No high-impact. Range-build expected.",
      trade: "Stand unless clean raid of prior extremes + MSS.",
      skipIf: "No raid. No clear structure.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-11-17",
      weekday: "Tue",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Retail Sales (Oct)", impact: "high", note: "Printed +0.4%", actual: "+0.4% MoM / +5.8% YoY", vs: "exp ~0.3% / prev +0.8%" }],
      likelyTape: "Retail +0.4% in-line to soft. Session stayed under PWL. Post-breakdown selective holds; no PWH/PWL take.",
      trade: "A+ only after 8:30. Stand unless clear structure.",
      skipIf: "No clear MSS after print.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-18",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "08:30", name: "Housing Starts (Oct)", impact: "high", note: "Printed 1.189M", actual: "1.189M SAAR / -2.6%", vs: "exp ~1.25M / prev 1.221M" },
        { timeEt: "14:00", name: "FOMC Minutes (Oct meeting)", impact: "high", note: "Nearly all expect Dec hike" }
      ],
      likelyTape: "Housing soft + minutes hawkish. Session stayed under PWL. Post-breakdown selective holds; no PWH/PWL take. Hike odds firm.",
      trade: "A+ only after clear structure. Minutes secondary.",
      skipIf: "No clear MSS. No multi-day into Fri.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-19",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 203k", actual: "203k", vs: "exp ~197k / prev 200k rev 202k" }],
      likelyTape: "Claims 203k slight miss. Session stayed under PWL (NQ ~26.46k-27.83k). Post-breakdown selective holds; no PWH/PWL take.",
      trade: "A+ only after 8:30. Stand unless clear structure.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-11-20",
      weekday: "Fri",
      dailyBias: "Selective",
      kind: "selective",
      news: [{ timeEt: "10:00", name: "UMich Sentiment (Nov F)", impact: "medium", note: "Printed 51.5", actual: "51.5", vs: "exp ~51.5 / prev 48.0" }],
      likelyTape: "UMich 51.5 in-line. Session stayed under PWL (NQ high ~26,603.50 / low ~25,241.50). Post-breakdown selective holds; no PWH/PWL take.",
      trade: "A+ only if structure. Flatten into weekend.",
      skipIf: "No multi-day. Thin into weekend.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Nov 23 – Nov 27 2026. Thanksgiving week. Flash PMIs Mon → Confidence Tue → PCE/GDP/Durable/Claims Wed → closed Thu → early close Fri. */
export const WEEK_NOV23_NOV27: WeekPlan = {
  id: "2026-11-23",
  weekLabel: "Nov 23 – Nov 27, 2026",
  weekStart: "2026-11-23",
  weekEnd: "2026-11-27",
  headline:
    "Thanksgiving week. Flash PMIs Mon 9:45, Consumer Confidence Tue 10:00, PCE + GDP + Durable + Claims Wed 8:30 + Beige Book 14:00. Markets closed Thu, early close Fri 13:00. Thin. No multi-day swing. Post-CPI/PPI/minutes under-PWL context.",
  htfBias:
    "Prior week (Nov 16–20) tape extended under Oct 26–30 seed PWL (NQ session Fri high ~26,603.50 / low ~25,241.50; ES high ~7,216.75 / low ~6,938). Opens inside the post-breakdown range. Dec hike odds ~98% 25bp (CME FedWatch as of Nov 25-26). Sunday post-breakdown under-PWL story holds. Do not invent CWH/CWL.",
  po3: "Mon range-build on flash PMIs. Tue confidence. Wed PCE/GDP distribute. Thu closed. Fri half-session.",
  macro:
    "Mon S&P Global Flash PMIs (Nov) 9:45 medium. Tue Consumer Confidence (Nov) 10:00 medium. Wed PCE / Personal Income (Oct) 8:30 high + GDP Q3 (2nd est) 8:30 + Durable Goods (Oct P) 8:30 + Initial Jobless Claims 8:30 + Beige Book 14:00. Thu Thanksgiving closed. Fri Advance Goods Trade (Oct) 8:30 medium, early close 13:00. No NFP/CPI. Dec hike odds ~98% 25bp (CME FedWatch as of Nov 25-26). Live CWH/CWL from bars. This-week so far NQ ~25,027–27,137 / ES ~6,982–7,343, still under seed PWL.",
  asymmetry:
    "A+ into the Wed prints. Flatten before holiday. blake_mech longs stay paper. Thin liquidity after Wed.",
  nq: {
    settle: 25600,
    rangeLo: 25200,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "This-week lows under ~25,200 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Nov 16–20) extended under. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7000,
    rangeLo: 6930,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "This-week lows under ~6,930 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: PMIs Mon 09:45 · Confidence Tue 10:00 · PCE/GDP/Durable/Claims Wed 08:30 · Beige Book Wed 14:00",
    "No entry 8:00–8:45 Wed morning",
    "Flatten before holiday Thu",
    "No multi-day swing into thin Fri",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand unless clean raid after PMIs",
    "Tue confidence; A+ only after clear structure",
    "Wed blackout 8:00–8:45 into PCE/GDP/Durable/Claims; A+ only after 10:00; Beige Book 14:00 secondary",
    "Thu closed — no cash",
    "Fri early close 13:00; stand unless A+",
  ],
  outcomes: [
    { p: 45, name: "Two-way under PWL", detail: "PCE in-line. Tape stays under seed PWL. Best PATH: post-print second impulse Wed." },
    { p: 35, name: "Hot PCE extension", detail: "Hot core PCE. Hike odds firm. Draw prior lows. Stand unless A+." },
    { p: 20, name: "Soft PCE squeeze", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into holiday." },
  ],
  days: [
    {
      date: "2026-11-23",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [{ timeEt: "09:45", name: "S&P Global Flash PMIs (Nov)", impact: "medium", note: "Composite 54.6 softened" }],
      likelyTape: "Flash PMIs softened but expansion. Session bounced inside post-breakdown (NQ ~25.4k-27.1k). Under seed PWL holds.",
      trade: "Stand unless clean raid after PMIs.",
      skipIf: "No raid of prior extremes.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-11-24",
      weekday: "Tue",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [{ timeEt: "10:00", name: "Consumer Confidence (Nov)", impact: "medium", note: "103.3 hot beat" }],
      likelyTape: "Confidence 103.3 surge. Session faded after Mon bounce, still under seed PWL (NQ ~26.0k-27.0k). Post-breakdown two-way holds.",
      trade: "A+ only after clear structure.",
      skipIf: "No clear MSS.",
      pathNote: "Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-11-25",
      weekday: "Wed",
      dailyBias: "A+ only into prints",
      kind: "a_plus_only",
      news: [
        { timeEt: "08:30", name: "PCE / Personal Income (Oct)", impact: "high", note: "Printed: income +0.7%, PCE +0.3%/3.8%, core +0.3%/3.3%", actual: "income +0.7%; PCE +0.3% m/m +3.8% y/y; core +0.3%/3.3%", vs: "income exp ~0.4%; core y/y ~3.2%" },
        { timeEt: "08:30", name: "GDP Q3 (2nd est)", impact: "medium", note: "Printed +4.3%", actual: "+4.3%", vs: "advance +3.4% / exp ~3.5%" },
        { timeEt: "08:30", name: "Durable Goods Orders (Oct P)", impact: "medium", note: "Printed +0.2%", actual: "+0.2%", vs: "exp ~0.4-0.7% / prev +2.0%" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 189k", actual: "189k", vs: "exp ~200k / prev 202k rev" },
        { timeEt: "14:00", name: "Fed Beige Book", impact: "medium", note: "Last before Dec FOMC" },
      ],
      likelyTape: "PCE core y/y 3.3% (hotter), GDP revised to +4.3%, claims 189k soft, durables +0.2% soft. Session took the week low (NQ ~25,027–26,351). Post-breakdown under-PWL holds. Dec hike odds ~98% 25bp.",
      trade: "Blackout 8:00–8:45. A+ only after 10:00. Flatten before holiday.",
      skipIf: "Anything open into holiday. No MSS after print.",
      pathNote: "Prints stamped. Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented. Flatten into Thanksgiving.",
      printed: true,
    },
    {
      date: "2026-11-26",
      weekday: "Thu",
      dailyBias: "Holiday closed",
      kind: "holiday",
      news: [{ timeEt: "all", name: "Thanksgiving Day", impact: "medium", note: "Markets closed" }],
      likelyTape: "Cash closed. Futures early halt. No plan.",
      trade: "Closed. No trade.",
      skipIf: "Holiday.",
      pathNote: "Thanksgiving. Sunday under-PWL story holds. No cash session.",
    },
    {
      date: "2026-11-27",
      weekday: "Fri",
      dailyBias: "Selective / early close",
      kind: "selective",
      news: [{ timeEt: "08:30", name: "Advance Goods Trade Balance (Oct)", impact: "medium", note: "Early close 13:00" }],
      likelyTape: "Half session. Thin. Stand unless clear A+. Flatten into close.",
      trade: "A+ only if structure. Flatten by 12:45.",
      skipIf: "No multi-day. Thin liquidity. Early close.",
      pathNote: "Early close. Sunday post-breakdown under-PWL holds. Live CWH/CWL from bars. No HTF trend invented.",
    },
  ],
};

/** Week of Nov 30 – Dec 4 2026. ISM/JOLTS Tue → ADP Wed → claims + ISM Services Thu → NFP Fri. */
export const WEEK_NOV30_DEC4: WeekPlan = {
  id: "2026-11-30",
  weekLabel: "Nov 30 – Dec 4, 2026",
  weekStart: "2026-11-30",
  weekEnd: "2026-12-04",
  headline:
    "NFP week. ISM Mfg Tue 10:00, JOLTS Tue 10:00, ADP Wed 8:15, claims Thu 8:30, ISM Services Thu 10:00, NFP Fri 8:30. No multi-day swing into Friday.",
  htfBias:
    "Prior week (Nov 23–27) tape stayed under Oct 26–30 seed PWL (NQ ~25,027–27,137 / ES ~6,982–7,343). This week so far NQ ~26,768–27,613, still well under seed PWL 29,904. Opens inside the post-breakdown range. Dec hike odds last ~96% 25bp (CME FedWatch ~Nov 30; some later reads lower but still pricing hike). Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue ISM/JOLTS. Wed ADP. Thu claims + ISM Services. Fri NFP is the week’s event.",
  macro:
    "Mon no high-impact. Tue ISM Manufacturing PMI (Nov) 10:00 high printed 55.4 + JOLTS Job Openings (Oct) 10:00 high printed 7.739M. Wed ADP Employment (Nov) 08:15 printed +76k (exp +80k / Oct rev +67k). Thu Initial Jobless Claims 08:30 medium + ISM Services PMI (Nov) 10:00 high. Fri NFP / Employment Situation (Nov) 08:30 high. Dec hike odds ~91% 25bp (CME FedWatch post-ADP). Live CWH/CWL from bars. This-week NQ so far ~26,768–27,613 / prior week ES ~6,982–7,343, still under seed PWL.",
  asymmetry:
    "A+ into the prints. Flatten before NFP unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 25600,
    rangeLo: 25027,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week lows under ~25,027 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Nov 23–27) NQ ~25,027–27,137. This week so far ~26,768–27,613, still well under seed PWL 29,904. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7000,
    rangeLo: 6982,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~6,982 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Prior week (Nov 23–27) ES ~6,982–7,343. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: ISM Mfg Tue 10:00 · JOLTS Tue 10:00 · ADP Wed 08:15 · claims Thu 08:30 · ISM Svc Thu 10:00 · NFP Fri 08:30",
    "No entry 8:00–8:45 Fri",
    "No multi-day swing into Fri NFP",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand unless clean raid of prior extremes",
    "Tue stand 9:45–10:15",
    "Wed ADP blackout 8:00–8:45",
    "Thu claims; ISM Services stand 9:45–10:15; no multi-day into Fri",
    "Fri NFP blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot NFP and/or hot ISM", detail: "December hike repricing. NQ-lead lower. Short after BSL raid + MSS. Do not fade strength into Friday." },
    { p: 35, name: "In-line slate", detail: "Two-way after prior-week under-PWL range. Stand unless A+. NFP is the swing." },
    { p: 25, name: "Soft NFP / soft ISM", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into the next print." },
  ],
  days: [
    {
      date: "2026-11-30",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "Opens inside post-breakdown range under PWL. No high-impact. Range-build expected.",
      trade: "Stand unless clean raid of prior extremes + MSS.",
      skipIf: "No raid. No clear structure.",
      pathNote: "Prior week stayed under seed PWL. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-12-01",
      weekday: "Tue",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "10:00", name: "ISM Manufacturing PMI (Nov)", impact: "high", note: "Printed 55.4", actual: "55.4", vs: "exp 55.0 (Reuters) / prev 55.5" },
        { timeEt: "10:00", name: "JOLTS Job Openings (Oct)", impact: "high", note: "Printed 7.739M", actual: "7.739M", vs: "exp ~7.45M / prev 7.525M rev" },
      ],
      likelyTape: "ISM 55.4 (near 4yr high, beat). JOLTS 7.739M beat. Session NQ ~27.0k-27.6k, still well under seed PWL. Post-breakdown selective held.",
      trade: "Stand 9:45–10:15. Mechanical only on prior-week H/L raid + MSS after.",
      skipIf: "No raid of prior-week extremes. No clear MSS after the prints.",
      pathNote: "Prior week stayed under seed PWL. This-week so far higher (NQ ~26.8k-27.6k) but still under. Live CWH/CWL from bars. No HTF trend invented.",
      printed: true,
    },
    {
      date: "2026-12-02",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [{ timeEt: "08:15", name: "ADP Employment (Nov)", impact: "high", note: "Printed +76k", actual: "+76k", vs: "exp +80k / Oct first-print +86k, Oct rev +67k" }],
      likelyTape: "ADP +76k mild miss (exp +80k). Session NQ ~27.2k-27.6k, still well under seed PWL 29,904. Post-breakdown selective held; no PWH/PWL take.",
      trade: "ADP blackout 8:00–8:45. A+ only after second impulse.",
      skipIf: "No entry 8:00-8:45. No clear MSS after the print. No multi-day into Fri.",
      pathNote: "Prior week stayed under seed PWL. Live CWH/CWL from bars. No HTF trend invented. Mild ADP miss does not invalidate Sunday under-PWL story.",
      printed: true,
    },
    {
      date: "2026-12-03",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 181k", actual: "181k", vs: "exp ~195k / prev 191k rev" },
        { timeEt: "10:00", name: "ISM Services PMI (Nov)", impact: "high", note: "Printed 55.8", actual: "55.8", vs: "exp 54.5 / prev 54.5" },
      ],
      likelyTape: "Claims 181k soft (lowest since 1969, holiday-exaggerated) + ISM Svc 55.8 beat. Session NQ ~27,012–27,793 / ES ~7,315–7,425, still well under seed PWL (NQ 29,904 / ES 7,707.25). Post-breakdown selective held; no PWH/PWL take.",
      trade: "A+ only after 8:30. ISM Services stand 9:45–10:15. Stand unless clear structure.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Prior week stayed under seed PWL. Live CWH/CWL from bars. No HTF trend invented. Soft claims + hot ISM do not invalidate Sunday under-PWL story. Do not swing into NFP.",
      printed: true,
    },
    {
      date: "2026-12-04",
      weekday: "Fri",
      dailyBias: "Event / A+ only",
      kind: "nfp",
      news: [{ timeEt: "08:30", name: "NFP / Employment Situation (Nov)", impact: "high", note: "Printed -6k", actual: "-6k", vs: "exp +90k (Reuters) / prev +144k rev" }],
      likelyTape: "NFP -6k soft (exp +90k). Session NQ ~26,883–27,737 / ES ~7,308–7,420, still well under seed PWL (NQ 29,904 / ES 7,707.25). Post-breakdown selective held; no PWH/PWL take. Blackout 8:15–9:00 observed.",
      trade: "A+ only after 10:00. Short only on BSL raid + MSS if offered; do not chase. Flatten into weekend.",
      skipIf: "No entry 8:15–9:00. No multi-day swing. No fade of the first impulse without structure.",
      pathNote: "Prior week stayed under seed PWL. Live CWH/CWL from bars. No HTF trend invented. Soft NFP does not invalidate Sunday under-PWL story. Flatten into weekend.",
      printed: true,
    },
  ],
};


/** Week of Dec 7 – Dec 11 2026. FOMC Wed + CPI Thu. Post-soft-NFP. */
export const WEEK_DEC7_DEC11: WeekPlan = {
  id: "2026-12-07",
  weekLabel: "Dec 7 – Dec 11, 2026",
  weekStart: "2026-12-07",
  weekEnd: "2026-12-11",
  headline:
    "FOMC + CPI week. FOMC printed +25bp to 4.00-4.25% unanimous Wed. CPI Nov + claims Thu 8:30. No multi-day into CPI. Post-soft-NFP (-6k).",
  htfBias:
    "Prior week (Nov 30–Dec 4) tape stayed well under Oct 26–30 seed PWL after soft NFP -6k (NQ ~26,883–27,737 / ES ~7,308–7,420). Opens inside the post-breakdown range. FOMC +25bp to 4.00-4.25% unanimous; SEP end-2027 median 4.6%. Jan hike odds ~70-76% further (CME). Soft NFP does not invalidate under-PWL. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue trade/productivity. Wed FOMC is the event. Thu CPI is the secondary. Fri digest.",
  macro:
    "Mon no high-impact. Tue International Trade (Oct) + Nonfarm Productivity/ULC (Q3) 08:30 medium printed Prod +4.9%/ULC -2.0%, Trade -$120.3B. Wed FOMC Rate Decision +25bps to 4.00–4.25% unanimous 12-0 + SEP (end-2027 median 4.6%) + Press Conference. Thu CPI (Nov) printed -0.1% m/m / +3.7% y/y, core +0.2%/2.9% (in-line energy-led soft) + claims 193k. Fri light. Jan hike odds ~80% (CME post-CPI). Live CWH/CWL from bars. This-week so far NQ ~25,638–27,120 / ES ~6,990–7,331, expanded under prior-week lows, still well under seed PWL 29,904 / 7,707.25.",
  asymmetry:
    "A+ into the prints. Flatten before FOMC and before CPI unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 27200,
    rangeLo: 26883,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week lows under ~26,883 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Nov 30–Dec 4) NQ ~26,883–27,737. This week so far ~25,638–27,120. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7350,
    rangeLo: 7308,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~7,308 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Prior week ES ~7,308–7,420. This week so far ~6,990–7,331. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: Trade/productivity Tue 08:30 · FOMC Wed 14:00 · CPI Thu 08:30 · claims Thu 08:30",
    "No entry 8:00–8:45 Thu",
    "Flatten before 13:45 Wed",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand unless clean raid",
    "Tue stand 9:45–10:15 after 8:30 cluster",
    "Wed flatten 13:45; A+ only after presser if structure",
    "Thu CPI blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hawkish FOMC + hot CPI", detail: "Hike delivered + hot CPI. NQ-lead lower. Short after BSL raid + MSS. Do not fade strength into Thursday." },
    { p: 35, name: "In-line hike + in-line CPI", detail: "Two-way after prior-week under-PWL. Stand unless A+. Soft NFP already priced; CPI is the swing." },
    { p: 25, name: "Soft CPI after hike", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into the next print." },
  ],
  days: [
    {
      date: "2026-12-07",
      weekday: "Mon",
      dailyBias: "Selective / expansion-lower",
      kind: "range_build",
      news: [],
      likelyTape: "No high-impact. Session NQ ~26,374–27,120 / ES ~7,210–7,331 expanded under prior-week lows (NQ ~26,883 / ES ~7,308) but still well under seed PWL (NQ 29,904 / ES 7,707.25). Range-build failed; under-PWL holds.",
      trade: "Mechanical only on prior-week H/L or session extreme raid + MSS. Do not chase the lower expansion.",
      skipIf: "No clean MSS. No invent HTF trend from the lower break.",
      pathNote: "Sunday post-soft-NFP under-PWL holds. Lower expansion does not invalidate. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-12-08",
      weekday: "Tue",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "International Trade (Oct)", impact: "medium", note: "" },
        { timeEt: "08:30", name: "Nonfarm Productivity / ULC (Q3)", impact: "medium", note: "" },
      ],
      likelyTape: "Prod 4.9% beat / ULC -2.0%, Trade -$120.3B. Still under seed PWL.",
      trade: "Stand 9:45–10:15 unless A+ after the cluster.",
      skipIf: "No clear MSS after the prints.",
      pathNote: "Post-soft-NFP under-PWL context intact. Live CWH/CWL from bars. No HTF trend invented.",
    },
    {
      date: "2026-12-09",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "14:00", name: "FOMC Rate Decision + SEP", impact: "high", note: "Printed +25bps to 4.00-4.25% unanimous", actual: "+25bps to 4.00–4.25%", vs: "exp +25bps" },
        { timeEt: "14:30", name: "FOMC Press Conference", impact: "high", note: "Warsh: inflation too high" },
      ],
      likelyTape: "FOMC +25bps to 4.00–4.25% unanimous, SEP end-2027 4.6%. Tape under seed PWL (NQ ~26.3k-27.0k). Delivery after presser.",
      trade: "Flatten before 13:45. A+ only after second impulse post-presser if structure.",
      skipIf: "Anything open at 13:45. No entry into the first impulse without MSS.",
      pathNote: "Post-FOMC under-PWL holds. Live CWH/CWL from bars. No HTF trend invented. Hawkish SEP.",
      printed: true,
    },
    {
      date: "2026-12-10",
      weekday: "Thu",
      dailyBias: "Event / A+ only",
      kind: "a_plus_only",
      news: [
        { timeEt: "08:30", name: "CPI (Nov)", impact: "high", note: "Printed -0.1% m/m / +3.7% y/y; core +0.2%/2.9%", actual: "-0.1% MoM / +3.7% YoY; core +0.2% / +2.9%", vs: "exp ~0.0-0.1% / ~3.7-3.8%; core ~0.2%/2.9%" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 193k", actual: "193k", vs: "exp ~192-194k / prev 181k" },
      ],
      likelyTape: "CPI -0.1% m/m (energy-led) / core +0.2% in-line; claims 193k. Session sold: NQ ~26,050–27,058 / ES ~7,065–7,302, still well under seed PWL (29,904 / 7,707.25). Under-PWL context holds; no PWH/PWL take.",
      trade: "Blackout 8:15–9:00 already past. A+ only after 10:00. Stand unless clear structure.",
      skipIf: "No entry 8:15–9:00. No multi-day. No fade of first impulse without MSS.",
      pathNote: "Post-FOMC under-PWL holds. Live CWH/CWL from bars. Soft NFP does not invalidate. Flatten into weekend if no structure.",
      printed: true,
    },
    {
      date: "2026-12-11",
      weekday: "Fri",
      dailyBias: "Selective / digest",
      kind: "selective",
      news: [],
      likelyTape: "No high-impact. Session NQ ~25,638–26,520 / ES ~6,990–7,128, still well under seed PWL (NQ 29,904 / ES 7,707.25). Under-PWL context holds; no PWH/PWL take. Digest after soft CPI.",
      trade: "A+ only on clean raid + MSS. Stand otherwise.",
      skipIf: "No clean structure. No multi-day swing.",
      pathNote: "Sunday under-PWL story holds into Fri close. Live CWH/CWL from bars. No HTF trend invented. Flatten into weekend.",
      printed: true,
    },
  ],
};


/** Week of Dec 14 – Dec 18 2026. PPI Tue → Retail Wed → Housing/claims Thu → UMich Fri. */
export const WEEK_DEC14_DEC18: WeekPlan = {
  id: "2026-12-14",
  weekLabel: "Dec 14 – Dec 18, 2026",
  weekStart: "2026-12-14",
  weekEnd: "2026-12-18",
  headline:
    "Post-FOMC/CPI digest. PPI Tue 8:30, Retail Sales Wed 8:30, Housing+claims Thu 8:30, UMich Fri 10:00. No multi-day into year-end.",
  htfBias:
    "Prior week (Dec 7–11) tape expanded under Oct 26–30 seed PWL after soft NFP -6k and FOMC +25bp to 4.00-4.25% unanimous + soft CPI -0.1% m/m / core +0.2%. Opens after under-PWL (NQ session ~25,638–27,120 / ES ~6,990–7,331). This-week so far NQ ~25,550–27,724 / ES ~6,862–7,277 after Thu rally, still well under seed PWL 29,904 / 7,707. Jan hike odds ~86-92% 25bp (CME FedWatch / futures Dec 18). Soft CPI + in-line Retail do not invalidate under-PWL. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue PPI manipulates. Wed Retail distributes. Thu Housing/claims. Fri UMich digest.",
  macro:
    "Mon no high-impact. Tue Empire State 15.9 (exp ~10) + PPI (Nov) -0.1% MoM / core +0.4% (printed). Wed Retail Sales (Nov) virtually unchanged MoM / +6.2% YoY (printed, in-line) + Industrial Production 09:15 + Flash PMI 09:45. Thu claims 181k (exp 194k) soft + Housing starts 1.191M soft + Philly Fed 2.3 miss. Fri UMich (Dec F) 10:00. Jan hike odds ~86-92% 25bp (CME FedWatch / futures Dec 18). Live CWH/CWL from bars. This-week so far NQ ~25,550–27,724 / ES ~6,862–7,277 after Thu rally, under seed PWL 29,904 / 7,707.25.",
  asymmetry:
    "A+ into the prints. Flatten before PPI/Retail unless already BE. blake_mech longs stay paper.",
  nq: {
    settle: 26000,
    rangeLo: 25638,
    rangeHi: 27120,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week lows under ~25,638 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Dec 7–11) NQ ~25,638–27,120. This-week so far ~25,550–27,724 after Thu rally. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7100,
    rangeLo: 6990,
    rangeHi: 7331,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~6,990 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Prior week ES ~6,990–7,331. This-week so far ~6,862–7,277 after Thu rally. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: PPI Tue 08:30 · Retail Wed 08:30 · Housing/claims Thu 08:30",
    "No entry 8:00–8:45 Tue/Wed/Thu",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Tue stand 9:45–10:15",
    "Wed stand 9:45–10:15",
    "Thu stand 9:45–10:15",
    "Fri A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot PPI and/or hot Retail", detail: "Further hike repricing. NQ-lead lower under prior PWL. Short after BSL raid + MSS." },
    { p: 35, name: "In-line slate", detail: "Two-way under prior PWL. Stand unless A+. Jan odds already elevated." },
    { p: 25, name: "Soft PPI / soft Retail", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten into next print." },
  ],
  days: [
    {
      date: "2026-12-14",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "No high-impact. Opens after prior-week under-PWL expansion. Range-build expected.",
      trade: "Mechanical only on prior-week H/L raid + MSS.",
      skipIf: "No raid of prior-week extremes.",
      pathNote: "Sunday under-PWL story holds into Mon close. Live CWH/CWL from bars.",
    },
    {
      date: "2026-12-15",
      weekday: "Tue",
      dailyBias: "Neutral / two-way",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "PPI (Nov)", impact: "high", note: "" },
        { timeEt: "08:30", name: "Empire State Manufacturing (Dec)", impact: "medium", note: "" },
      ],
      likelyTape: "PPI -0.1% MoM / core +0.4% (headline less soft than exp, core hot) + Empire 15.9 (hot). Still under seed PWL.",
      trade: "Stand 9:45–10:15 unless A+ after the print.",
      skipIf: "No clear MSS after the print. No entry 8:00-8:45.",
      pathNote: "Under-PWL context intact post-prints. Live CWH/CWL from bars.",
    },
    {
      date: "2026-12-16",
      weekday: "Wed",
      dailyBias: "Event / selective",
      kind: "event",
      news: [
        { timeEt: "08:30", name: "Retail Sales (Nov)", impact: "high", note: "" },
        { timeEt: "09:15", name: "Industrial Production (Nov)", impact: "medium", note: "" },
      ],
      likelyTape: "Retail virtually unchanged MoM / +6.2% YoY (in-line). Post-PPI under-PWL selective.",
      trade: "Blackout 8:00–8:45. A+ only after second impulse.",
      skipIf: "No entry 8:00-8:45. No clear MSS. No multi-day into Thu.",
      pathNote: "Under-PWL holds post-Retail. Live CWH/CWL from bars.",
    },
    {
      date: "2026-12-17",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "Housing Starts & Permits (Nov)", impact: "medium", note: "Printed 1.191M soft", actual: "1.191M", vs: "exp ~1.25M" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 181k soft", actual: "181k", vs: "exp 194k / prev 193k" },
      ],
      likelyTape: "Claims 181k soft (exp 194k). Housing starts 1.191M soft, Philly Fed 2.3 miss. Session NQ ~26,500–27,724 / ES ~7,029–7,277 still well under seed PWL. Under-PWL selective holds; no PWL take.",
      trade: "Stand 9:45–10:15 unless A+ after the cluster. Do not chase the rally without structure.",
      skipIf: "No clear MSS. No multi-day into Fri. No invent HTF trend from the squeeze.",
      pathNote: "Sunday under-PWL story holds. Live CWH/CWL from bars. Soft claims does not invalidate under-PWL.",
      printed: true,
    },
    {
      date: "2026-12-18",
      weekday: "Fri",
      dailyBias: "Selective / digest",
      kind: "selective",
      news: [{ timeEt: "10:00", name: "UMich Sentiment (Dec F)", impact: "medium", note: "" }],
      likelyTape: "UMich medium. Digest into weekend.",
      trade: "A+ only on clean raid + MSS. Stand otherwise.",
      skipIf: "No clean structure. No multi-day swing.",
      pathNote: "Sunday under-PWL story holds into Fri close. Live CWH/CWL from bars. Flatten into weekend.",
    },
  ],
};

export const WEEK_DEC21_DEC25: WeekPlan = {
  id: "2026-12-21",
  weekLabel: "Dec 21 – Dec 25, 2026",
  weekStart: "2026-12-21",
  weekEnd: "2026-12-25",
  headline:
    "PCE/GDP Wed then Christmas. Consumer Confidence Tue. Thin year-end. No multi-day into holiday.",
  htfBias:
    "Prior week (Dec 14–18) rallied hard into Quad Witching after soft NFP -6k, FOMC +25bp to 4.00-4.25% unanimous, soft CPI -0.1% m/m / core +0.2%, PPI -0.1% / core +0.4%, in-line Retail, soft claims. Prior week NQ ~25,550–28,153 / ES ~6,922–7,384, still well under Oct 26–30 seed PWL. This-week (Mon–Thu early close) NQ ~27,578–28,389 / ES ~7,344–7,500 (above prior-week high). Jan hike odds ~85% 25bp (CME FedWatch / futures Dec 23-24). Soft prior prints do not invalidate under-PWL. Do not invent CWH/CWL.",
  po3: "Mon range-build. Tue Confidence manipulates. Wed PCE/GDP/claims distributes. Thu early close. Fri holiday closed.",
  macro:
    "Mon no high-impact. Tue CB Consumer Confidence (Dec) 10:00 + Richmond Fed 10:00. Wed PCE/Personal Income (Nov) 08:30 + GDP Q3 3rd 08:30 + Durable Goods 08:30 + claims (early) 08:30 + New Home Sales 10:00. Thu early close (claims already printed). Fri Christmas closed. Jan hike odds ~85% 25bp (CME FedWatch / futures Dec 23-24). Live CWH/CWL from bars. This-week range so far NQ ~27,578–28,389 / ES ~7,344–7,500 (above prior-week high); prior week NQ ~25,550–28,153 / ES ~6,922–7,384 under seed PWL 29,904 / 7,707.25.",
  asymmetry:
    "A+ into the Wed prints. Flatten before PCE/GDP unless already BE. No carry into Christmas. blake_mech longs stay paper.",
  nq: {
    settle: 26600,
    rangeLo: 25550,
    rangeHi: 28153,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week lows under ~25,550 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Dec 14–18) NQ ~25,550–28,153. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7372,
    rangeLo: 6922,
    rangeHi: 7384,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~6,922 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Prior week ES ~6,922–7,384. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: PCE/GDP Wed 08:30 · Confidence Tue 10:00",
    "No entry 8:00–8:45 on Wed. Flatten before 8:15 on Wed.",
    "Early close Thu. Closed Fri. No multi-day into holiday.",
  ],
  ops: [
    "A+ only into Wed prints. Stand otherwise.",
    "Flatten into Christmas. Thin is not HTF.",
  ],
  outcomes: [
    { p: 45, name: "Soft PCE after under-PWL", detail: "Two-way under seed. Best PATH post-second impulse." },
    { p: 35, name: "Hot PCE", detail: "Draw lower. SMT short if ES holds relative." },
    { p: 20, name: "Thin holiday squeeze", detail: "Raid then fade. No chase into closed Friday." },
  ],
  days: [
    {
      date: "2026-12-21",
      weekday: "Mon",
      dailyBias: "Range-build / selective",
      kind: "range_build",
      news: [],
      likelyTape: "No high-impact. Opens under seed PWL after prior week under-PWL tape. Range-build likely.",
      trade: "Stand unless clean A+ raid + MSS. No multi-day.",
      skipIf: "No structure. Thin Globex not HTF.",
      pathNote: "Sunday under-PWL story holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-12-22",
      weekday: "Tue",
      dailyBias: "Selective / Confidence soft",
      kind: "selective",
      news: [
        { timeEt: "10:00", name: "Conference Board Consumer Confidence (Dec)", impact: "medium", note: "Printed 92.2", actual: "92.2", vs: "exp ~101.5-102 / prev 102.4 rev" },
        { timeEt: "10:00", name: "Richmond Fed Manufacturing (Dec)", impact: "medium", note: "Printed 4", actual: "4", vs: "exp 4 / prev 3" },
      ],
      likelyTape: "Confidence 92.2 soft miss. Session NQ ~27,578–28,278 / ES ~7,344–7,431, still well under seed PWL (NQ 29,904 / ES 7,707.25). Under-PWL selective holds; no PWH/PWL take.",
      trade: "A+ only after 10:15 if clean. Stand otherwise.",
      skipIf: "No MSS. Do not chase. No invent HTF trend from the soft Confidence.",
      pathNote: "Sunday under-PWL holds. Live CWH/CWL from bars. Soft Confidence does not invalidate under-PWL. Flatten into Wed prints.",
      printed: true,
    },
    {
      date: "2026-12-23",
      weekday: "Wed",
      dailyBias: "A+ into PCE/GDP",
      kind: "a_plus_only",
      news: [
        { timeEt: "08:30", name: "PCE / Personal Income & Outlays (Nov)", impact: "high", note: "Printed PCE +0.1% m/m / +3.8% y/y; core +0.2% / +3.4%", actual: "PCE +0.1% m/m / +3.8% y/y; core +0.2% m/m / +3.4% y/y; income +0.3%; spending +0.4%", vs: "exp ~0.1% / 3.7% headline, 0.2% / 3.4% core" },
        { timeEt: "08:30", name: "GDP (Q3 third estimate)", impact: "high", note: "Printed +4.3%", actual: "+4.3% SAAR", vs: "exp +4.3% / prev +4.3%" },
        { timeEt: "08:30", name: "Durable Goods Orders (Nov)", impact: "medium", note: "Printed -1.6%", actual: "-1.6%; ex-transportation -0.2%", vs: "exp ~-0.5% to -0.6% / prev +0.2%" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 181k (early)", actual: "181k", vs: "exp ~190k / prev 181k" },
        { timeEt: "10:00", name: "New Home Sales (Nov)", impact: "medium", note: "Printed 562k", actual: "562k SAAR", vs: "exp ~650k / prev 632k rev" },
      ],
      likelyTape: "PCE in-line/softish, GDP unrevised 4.3%, Durable miss, claims 181k soft. Under-PWL. Flatten into holiday after.",
      trade: "A+ only on clean post-print second impulse + MSS. Flatten by 10:30 unless BE.",
      skipIf: "No MSS after print. Do not carry into Thu/Fri.",
      pathNote: "Sunday under-PWL holds into the print. Live CWH/CWL from bars. No multi-day. Claims released early.",
      printed: true,
    },
    {
      date: "2026-12-24",
      weekday: "Thu",
      dailyBias: "Early close / stand",
      kind: "holiday",
      news: [],
      likelyTape: "Early close. Thin. Claims already printed Wed 181k.",
      trade: "Stand. Flatten any open. No new entries after 10:00.",
      skipIf: "Any new risk. Thin is not a setup.",
      pathNote: "Holiday thin. Live CWH/CWL from bars. Flatten into weekend/closed Friday. Claims printed early Wed.",
    },
    {
      date: "2026-12-25",
      weekday: "Fri",
      dailyBias: "Closed / holiday",
      kind: "holiday",
      news: [],
      likelyTape: "Christmas. Markets closed.",
      trade: "Stand. No PATH.",
      skipIf: "Any entry. Closed.",
      pathNote: "Holiday closed. Flatten was required into Thu.",
    },
  ],
};


export const WEEK_DEC28_JAN1: WeekPlan = {
  id: "2026-12-28",
  weekLabel: "Dec 28 – Jan 1, 2027",
  weekStart: "2026-12-28",
  weekEnd: "2027-01-01",
  headline:
    "Thin year-end. FOMC Minutes Wed. Claims Thu. Closed Fri New Year's. No HTF.",
  htfBias:
    "Prior week (Dec 21–25) NQ ~27,578–28,389 / ES ~7,344–7,500 after soft PCE +0.1% m/m / core +0.2%, GDP unrevised +4.3%, Durable -1.6%, claims 181k. Still well under Oct 26–30 seed PWL (NQ 29,904 / ES 7,707.25). Jan hike odds ~86% 25bp (CME FedWatch / futures Dec 25-27). Soft prior prints do not invalidate under-PWL. Do not invent CWH/CWL.",
  po3: "Mon range-build on advance trade. Tue quiet. Wed Minutes manipulate. Thu claims distribute. Fri closed.",
  macro:
    "Mon Advance Goods Trade Balance (Nov) 08:30 + Dallas Fed Manufacturing 10:30. Tue Case-Shiller / FHFA 09:00 (medium). Wed FOMC Minutes (Dec 8-9) 14:00. Thu Initial Jobless Claims 08:30. Fri New Year's Day closed. Jan hike odds ~86% 25bp (CME FedWatch / futures Dec 25-27). Live CWH/CWL from bars. Prior-week range NQ ~27,578–28,389 / ES ~7,344–7,500 under seed PWL.",
  asymmetry:
    "A+ only into Minutes or clean post-claims. Flatten into year-end. No multi-day. blake_mech longs stay paper.",
  nq: {
    settle: 28270,
    rangeLo: 27578,
    rangeHi: 28389,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week lows under ~27,578 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Prior week (Dec 21–25) NQ ~27,578–28,389. Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7494,
    rangeLo: 7344,
    rangeHi: 7500,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week lows under ~7,344 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Prior week ES ~7,344–7,500. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: FOMC Minutes Wed 14:00 · Claims Thu 08:30",
    "No entry 13:45–14:15 on Wed. Flatten before 13:45 on Wed.",
    "Thin year-end. Closed Fri. No HTF from Globex.",
    "PATH floor 0.65. A+ only or stand.",
  ],
  ops: [
    "Mon/Tue stand unless clean raid + MSS. Thin is not a setup.",
    "Wed flatten before 13:45; A+ only on clean post-14:00 second impulse + MSS.",
    "Thu claims; selective post-claims if clean. Flatten by 12:00.",
    "Fri closed. Flatten into year-end. No multi-day.",
  ],
  outcomes: [
    { p: 45, name: "Two-way under PWL into Minutes", detail: "Thin year-end. Tape stays under seed PWL. Best PATH post-14:00 second impulse." },
    { p: 35, name: "Hawkish Minutes reprice", detail: "Minutes reprice the Jan path. Draw lower. Stand unless A+." },
    { p: 20, name: "Thin year-end squeeze", detail: "Raid then fade. No chase into closed Friday." },
  ],
  days: [
    {
      date: "2026-12-28",
      weekday: "Mon",
      dailyBias: "Range-build / selective",
      kind: "range_build",
      news: [
        { timeEt: "08:30", name: "Advance Goods Trade Balance (Nov)", impact: "medium", note: "Early look" },
        { timeEt: "10:30", name: "Dallas Fed Manufacturing (Dec)", impact: "medium", note: "Regional" },
      ],
      likelyTape: "Thin. Advance trade may set early range. Under-PWL selective.",
      trade: "Selective after 10:00 if clean raid + MSS. Stand otherwise.",
      skipIf: "No MSS. Do not chase thin.",
      pathNote: "Sunday under-PWL holds. Live CWH/CWL from bars. Thin is not a setup.",
    },
    {
      date: "2026-12-29",
      weekday: "Tue",
      dailyBias: "Quiet / selective",
      kind: "selective",
      news: [
        { timeEt: "09:00", name: "Case-Shiller / FHFA House Prices", impact: "medium", note: "Housing" },
      ],
      likelyTape: "Quiet year-end. Two-way under prior range.",
      trade: "A+ only on clean structure. Stand otherwise.",
      skipIf: "No clean raid. Thin not HTF.",
      pathNote: "Live CWH/CWL from bars. Under-PWL holds.",
    },
    {
      date: "2026-12-30",
      weekday: "Wed",
      dailyBias: "A+ into Minutes / selective",
      kind: "a_plus_only",
      news: [
        { timeEt: "14:00", name: "FOMC Minutes (Dec 8-9)", impact: "high", note: "Printed: almost all further hikes appropriate", actual: "Almost all: further hikes likely appropriate", vs: "Dec +25bp 12-0; Jan odds ~85% unchanged" },
      ],
      likelyTape: "Minutes hawkish (almost all more hikes) but Jan odds unchanged ~85%. Session NQ ~27.8k-28.2k under seed PWL 29,904. Under-PWL holds. Thin year-end.",
      trade: "A+ only on clean post-14:00 second impulse + MSS. Flatten by 15:00 unless BE.",
      skipIf: "No MSS after minutes. Do not carry into Thu/Fri. No HTF trend.",
      pathNote: "Sunday under-PWL holds. Live CWH/CWL from bars. No multi-day. Tape did not invalidate.",
      printed: true,
    },
    {
      date: "2026-12-31",
      weekday: "Thu",
      dailyBias: "Claims / stand",
      kind: "selective",
      news: [
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 188k", actual: "188k", vs: "exp ~185-188k / prev 182k rev" },
      ],
      likelyTape: "Claims 188k in-line to mild miss (exp ~185-188k, prev 182k rev). Session stayed well under seed PWL (NQ 29,904 / ES 7,707.25). Thin year-end. Under-PWL holds; no PWH/PWL take.",
      trade: "Selective post-claims if clean. Flatten by 12:00. No new after 11:00.",
      skipIf: "Any new risk after 12:00. Thin is not a setup.",
      pathNote: "Sunday under-PWL holds. Live CWH/CWL from bars. Claims mild; tape did not invalidate. Flatten into closed Friday.",
      printed: true,
    },
    {
      date: "2027-01-01",
      weekday: "Fri",
      dailyBias: "Closed / holiday",
      kind: "holiday",
      news: [],
      likelyTape: "New Year's Day. Markets closed.",
      trade: "Stand. No PATH.",
      skipIf: "Any entry. Closed.",
      pathNote: "Holiday closed. Flatten was required into Thu.",
    },
  ],
};
const WEEK_PLANS: WeekPlan[] = [WEEK_DEC28_JAN1, WEEK_DEC21_DEC25, WEEK_DEC14_DEC18, WEEK_DEC7_DEC11, WEEK_NOV30_DEC4, WEEK_NOV23_NOV27, WEEK_NOV16_NOV20, WEEK_NOV9_NOV13, WEEK_NOV2_NOV6, WEEK_OCT26_OCT30];

function addDays(dateKey: string, n: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = Date.UTC(y!, m! - 1, d! + n);
  const dt = new Date(utc);
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

export function resolveWeekAhead(now = new Date()): WeekAheadRead {
  const dateKey = etDateKey(now);
  const plan = WEEK_PLANS.find(w => dateKey >= w.weekStart && dateKey <= w.weekEnd) ?? WEEK_PLANS[0]!;
  const today = plan.days.find(d => d.date === dateKey) ?? null;
  const next = plan.days.find(d => d.date > dateKey) ?? null;
  const phase: WeekAheadRead["phase"] = today ? "live" : dateKey < plan.weekStart ? "prep" : "done";
  return {
    plan,
    dateKey,
    today,
    next,
    phase,
    focus: today ?? next ?? plan.days[plan.days.length - 1] ?? null,
    live: phase === "live",
    refreshedAt: new Date().toISOString(),
  };
}

const PLANS = WEEK_PLANS;

export function weekDayFor(dateKey: string): WeekDayPlan | null {
  for (const plan of PLANS) {
    const hit = plan.days.find((d) => d.date === dateKey);
    if (hit) return hit;
  }
  return null;
}

export function weekAheadFocusLine(read: WeekAheadRead | null): string | null {
  if (!read || !read.focus) return null;
  const tag = read.today ? "TODAY" : "NEXT";
  return `${tag} · ${read.focus.weekday} · ${read.focus.dailyBias}`;
}

export function currentWeekPlan(now = new Date()): WeekPlan | null {
  const key = etDateKey(now);
  for (const p of WEEK_PLANS) {
    if (key >= p.weekStart && key <= p.weekEnd) return p;
  }
  return WEEK_PLANS[0] ?? null;
}

function barInWeek(t: number, weekStart: string, weekEnd: string, today: string): boolean {
  const d = etDateKey(new Date(t));
  return d >= weekStart && d <= weekEnd && d <= today;
}

export function weekRangeFromBars(
  bars: OhlcBar[],
  weekStart: string,
  weekEnd: string,
  now = new Date(),
): { high: number; low: number } | null {
  const today = etDateKey(now);
  let high = -Infinity;
  let low = Infinity;
  let n = 0;
  for (const b of bars) {
    if (!barInWeek(b.t, weekStart, weekEnd, today)) continue;
    if (b.h > high) high = b.h;
    if (b.l < low) low = b.l;
    n++;
  }
  return n > 0 ? { high, low } : null;
}

function overlayBook(seed: WeekBookLevels, range: { high: number; low: number } | null): WeekBookLevels {
  if (!range) return seed;
  const cwh = +range.high.toFixed(2);
  const cwl = +range.low.toFixed(2);
  const liveEq = +((cwh + cwl) / 2).toFixed(2);
  const tookPwh = cwh >= seed.pwh - 0.25;
  const tookPwl = cwl <= seed.pwl + 0.25;
  return {
    ...seed,
    cwh,
    cwl,
    live: true,
    eq: liveEq,
    drawUp: tookPwh
      ? `CWH ${cwh.toFixed(2)} took PWH ${seed.pwh.toFixed(2)} — next ${seed.drawUp}`
      : `CWH ${cwh.toFixed(2)} then PWH ${seed.pwh.toFixed(2)} · ${seed.drawUp}`,
    drawDown: tookPwl
      ? `CWL ${cwl.toFixed(2)} took PWL ${seed.pwl.toFixed(2)} — next ${seed.drawDown}`
      : `CWL ${cwl.toFixed(2)} then PWL ${seed.pwl.toFixed(2)} · ${seed.drawDown}`,
    note: `${seed.note} LIVE CWH ${cwh.toFixed(2)} / CWL ${cwl.toFixed(2)} from this week’s tape (no lookahead).`,
  };
}

function isNq(symbol: string): boolean {
  return /NQ/i.test(symbol);
}
function isEs(symbol: string): boolean {
  return /ES/i.test(symbol);
}

/** Stamp live weekly range onto the Sunday seed. Prior PWH/PWL stay. */
export function overlayWeekAhead(
  read: WeekAheadRead | null,
  books: { symbol: string; bars: OhlcBar[] }[],
  now = new Date(),
): WeekAheadRead | null {
  if (!read) return null;
  const { plan } = read;
  let nq = plan.nq;
  let es = plan.es;
  for (const b of books) {
    const range = weekRangeFromBars(b.bars, plan.weekStart, plan.weekEnd, now);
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


