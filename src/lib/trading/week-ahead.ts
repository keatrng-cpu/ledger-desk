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
    "Tue CPI blackout 8:15–9:00; A+ only after 10:00",
    "Thu stand unless A+",
    "Fri PPI blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot CPI and/or hot PPI", detail: "Hike path reinforced. NQ-lead lower. Short after BSL raid + MSS." },
    { p: 35, name: "In-line slate", detail: "Two-way under-PWL. Stand unless A+." },
    { p: 25, name: "Soft CPI / soft PPI", detail: "Squeeze. Long only SSL in discount + MSS. Still flatten." },
  ],
  days: [
    {
      date: "2026-11-09",
      weekday: "Mon",
      dailyBias: "Neutral / range-build",
      kind: "range_build",
      news: [],
      likelyTape: "No high-impact. Opens under seed PWL after hot NFP. Range-build expected.",
      trade: "Mechanical only on prior-week H/L raid + MSS.",
      skipIf: "No raid of extremes.",
      pathNote: "Post-hot-NFP under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-11-10",
      weekday: "Tue",
      dailyBias: "Event / A+ only",
      kind: "a_plus_only",
      news: [{ timeEt: "08:30", name: "CPI (Oct)", impact: "high", note: "Printed +0.4% m/m / core +0.3%", actual: "+0.4% MoM / core +0.3%", vs: "exp ~0.3%/0.3%" }],
      likelyTape: "Hot CPI +0.4%/core +0.3%. Session stayed under PWL.",
      trade: "Blackout 8:15–9:00. A+ only after 10:00.",
      skipIf: "No entry 8:15–9:00. No multi-day.",
      pathNote: "Hot CPI reinforces hike. Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-11",
      weekday: "Wed",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [],
      likelyTape: "Post-CPI two-way under PWL.",
      trade: "A+ only on clean structure.",
      skipIf: "No clean MSS.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-11-12",
      weekday: "Thu",
      dailyBias: "Two-way / selective",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 200k", actual: "200k", vs: "exp ~196k" }],
      likelyTape: "Claims 200k. Still under PWL.",
      trade: "A+ only after 8:30.",
      skipIf: "No multi-day into Fri.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-13",
      weekday: "Fri",
      dailyBias: "Event / A+ only",
      kind: "a_plus_only",
      news: [{ timeEt: "08:30", name: "PPI (Oct)", impact: "high", note: "Printed +0.3% m/m / +6.5% y/y", actual: "+0.3% MoM / +6.5% YoY", vs: "exp ~0.2%/6.4%" }],
      likelyTape: "PPI +0.3% slight miss MoM. Session under PWL.",
      trade: "Blackout 8:15–9:00. A+ only after 10:00.",
      skipIf: "No entry 8:15–9:00. No multi-day.",
      pathNote: "Under-PWL holds. Hike odds still elevated. Live CWH/CWL from bars. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Nov 16 – Nov 20 2026. Retail Sales → Housing → Minutes → claims → UMich. */
export const WEEK_NOV16_NOV20: WeekPlan = {
  id: "2026-11-16",
  weekLabel: "Nov 16 – Nov 20, 2026",
  weekStart: "2026-11-16",
  weekEnd: "2026-11-20",
  headline:
    "Post-CPI/PPI week. Retail Sales Mon, Housing Tue, FOMC Minutes Wed, claims Thu, UMich Fri. No multi-day into Friday.",
  htfBias:
    "Prior week (Nov 9–13) stayed under Oct 26–30 seed PWL after hot CPI/PPI. Opens inside post-breakdown. Dec hike odds ~100%. Do not invent CWH/CWL.",
  po3: "Mon retail. Tue housing. Wed minutes. Thu claims. Fri UMich.",
  macro:
    "Mon Retail Sales (Oct) printed +0.4% m/m. Tue Housing Starts (Oct) printed 1.35M. Wed FOMC Minutes (Oct meeting) hawkish tone. Thu claims 198k. Fri UMich Nov F 51.5. Live CWH/CWL from bars. This-week NQ ~26.4k–27.8k / ES ~7.2k–7.5k, under seed PWL.",
  asymmetry:
    "A+ into prints. Flatten before Friday. blake_mech longs stay paper.",
  nq: {
    settle: 27000,
    rangeLo: 26400,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week low area ~26,400 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7300,
    rangeLo: 7200,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week low area ~7,200 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: Retail Mon 08:30 · Housing Tue 08:30 · Minutes Wed 14:00 · claims Thu 08:30 · UMich Fri 10:00",
    "No entry 8:00–8:45 Mon/Tue",
    "No multi-day into Fri",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand 9:45–10:15",
    "Tue stand 9:45–10:15",
    "Wed after minutes if structure",
    "Fri A+ only after 10:15",
  ],
  outcomes: [
    { p: 40, name: "Hot retail / hawkish minutes", detail: "Hike path holds. NQ-lead lower. Short after BSL + MSS." },
    { p: 35, name: "In-line slate", detail: "Two-way under-PWL. Stand unless A+." },
    { p: 25, name: "Soft prints", detail: "Squeeze. Long only SSL + MSS. Still flatten." },
  ],
  days: [
    {
      date: "2026-11-16",
      weekday: "Mon",
      dailyBias: "Selective",
      kind: "range_build",
      news: [{ timeEt: "08:30", name: "Retail Sales (Oct)", impact: "high", note: "Printed +0.4%", actual: "+0.4% MoM", vs: "exp ~0.3%" }],
      likelyTape: "Retail +0.4%. Under PWL.",
      trade: "Stand 9:45–10:15. A+ only after.",
      skipIf: "No clean MSS.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-17",
      weekday: "Tue",
      dailyBias: "Two-way",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Housing Starts (Oct)", impact: "high", note: "Printed 1.35M", actual: "1.35M", vs: "exp ~1.32M" }],
      likelyTape: "Housing 1.35M. Under PWL.",
      trade: "Stand unless A+.",
      skipIf: "No structure.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-18",
      weekday: "Wed",
      dailyBias: "Event",
      kind: "event",
      news: [{ timeEt: "14:00", name: "FOMC Minutes (Oct meeting)", impact: "high", note: "Hawkish" }],
      likelyTape: "Minutes reinforce hike path. Under PWL.",
      trade: "A+ only after if structure.",
      skipIf: "No entry into first impulse.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-19",
      weekday: "Thu",
      dailyBias: "Two-way",
      kind: "two_way",
      news: [{ timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 198k", actual: "198k", vs: "exp ~200k" }],
      likelyTape: "Claims 198k. Under PWL.",
      trade: "A+ only after.",
      skipIf: "No multi-day.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-11-20",
      weekday: "Fri",
      dailyBias: "Selective",
      kind: "selective",
      news: [{ timeEt: "10:00", name: "UMich Sentiment (Nov F)", impact: "medium", note: "Printed 51.5", actual: "51.5", vs: "exp ~51.0" }],
      likelyTape: "UMich 51.5. Under PWL.",
      trade: "A+ only after 10:15.",
      skipIf: "No clean structure.",
      pathNote: "Under-PWL holds into weekend. Live CWH/CWL from bars. Flatten.",
      printed: true,
    },
  ],
};

/** Week of Nov 23 – Nov 27 2026. Thanksgiving week. */
export const WEEK_NOV23_NOV27: WeekPlan = {
  id: "2026-11-23",
  weekLabel: "Nov 23 – Nov 27, 2026",
  weekStart: "2026-11-23",
  weekEnd: "2026-11-27",
  headline:
    "Thanksgiving week. Flash PMI Mon, Durable/GDP/PCE Wed, Thanksgiving Thu closed, Advance Trade Fri early close. Thin tape.",
  htfBias:
    "Prior week under seed PWL. Opens inside post-breakdown. Dec hike odds ~98%. Do not invent CWH/CWL.",
  po3: "Mon flash. Wed data cluster. Thu holiday. Fri thin.",
  macro:
    "Mon S&P Flash PMI. Wed Durable + GDP Q3 2nd + PCE Oct + claims. Thu Thanksgiving closed. Fri Advance Goods Trade. Live CWH/CWL from bars. This-week NQ ~25,027–27,137 / ES ~6,982–7,343, under seed PWL.",
  asymmetry:
    "A+ only. Flatten before holiday. blake_mech longs stay paper.",
  nq: {
    settle: 26500,
    rangeLo: 25027,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week low area ~25,027 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7100,
    rangeLo: 6982,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week low area ~6,982 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: Flash Mon 09:45 · Durable/GDP/PCE/claims Wed 08:30 · Advance Fri 08:30",
    "No entry into holiday",
    "Thin tape Thu-Fri",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand",
    "Wed A+ only after cluster",
    "Thu closed",
    "Fri early close, A+ only",
  ],
  outcomes: [
    { p: 40, name: "Hot PCE", detail: "Hike path holds. NQ-lead lower." },
    { p: 35, name: "In-line", detail: "Two-way under-PWL. Stand." },
    { p: 25, name: "Soft", detail: "Squeeze. Long only structure." },
  ],
  days: [
    {
      date: "2026-11-23",
      weekday: "Mon",
      dailyBias: "Selective",
      kind: "range_build",
      news: [{ timeEt: "09:45", name: "S&P Global Flash PMIs (Nov)", impact: "medium", note: "Printed" }],
      likelyTape: "Flash PMI. Under PWL.",
      trade: "Stand unless A+.",
      skipIf: "No structure.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-11-24",
      weekday: "Tue",
      dailyBias: "Two-way",
      kind: "two_way",
      news: [{ timeEt: "10:00", name: "Consumer Confidence (Nov)", impact: "medium", note: "" }],
      likelyTape: "Light. Under PWL.",
      trade: "Stand.",
      skipIf: "No structure.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-11-25",
      weekday: "Wed",
      dailyBias: "Event",
      kind: "event",
      news: [
        { timeEt: "08:30", name: "Durable Goods Orders (Oct P)", impact: "medium", note: "" },
        { timeEt: "08:30", name: "GDP Q3 (2nd est)", impact: "medium", note: "" },
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "" },
        { timeEt: "08:30", name: "PCE / Personal Income (Oct)", impact: "high", note: "" },
        { timeEt: "14:00", name: "Fed Beige Book", impact: "medium", note: "" },
      ],
      likelyTape: "Data cluster. Under PWL.",
      trade: "A+ only after 9:00.",
      skipIf: "No multi-day into holiday.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-11-26",
      weekday: "Thu",
      dailyBias: "Holiday",
      kind: "holiday",
      news: [{ timeEt: "all", name: "Thanksgiving Day (markets closed)", impact: "medium", note: "Closed" }],
      likelyTape: "Closed.",
      trade: "No trade.",
      skipIf: "Closed.",
      pathNote: "Holiday.",
    },
    {
      date: "2026-11-27",
      weekday: "Fri",
      dailyBias: "Selective",
      kind: "selective",
      news: [{ timeEt: "08:30", name: "Advance Goods Trade Balance (Oct)", impact: "medium", note: "Printed -$149.5B", actual: "-$149.5B", vs: "exp -$133B" }],
      likelyTape: "Advance trade. Early close. Under PWL.",
      trade: "A+ only early. Flatten.",
      skipIf: "Thin tape.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars. Flatten.",
      printed: true,
    },
  ],
};

/** Week of Nov 30 – Dec 4 2026. ISM/JOLTS → ADP → claims/ISM Svc → NFP. */
export const WEEK_NOV30_DEC4: WeekPlan = {
  id: "2026-11-30",
  weekLabel: "Nov 30 – Dec 4, 2026",
  weekStart: "2026-11-30",
  weekEnd: "2026-12-04",
  headline:
    "NFP week. ISM Mfg + JOLTS Mon, ADP Tue, claims + ISM Svc Wed, NFP Fri 8:30. No multi-day into Friday. Post-Thanksgiving.",
  htfBias:
    "Prior week under seed PWL. Opens after holiday. Soft NFP -6k. Dec hike odds ~98% pre-NFP, post soft still elevated. Do not invent CWH/CWL.",
  po3: "Mon ISM/JOLTS. Tue ADP. Wed claims/ISM. Thu range. Fri NFP.",
  macro:
    "Mon ISM Manufacturing PMI (Nov) printed 55.4 (exp 55.0) + JOLTS (Oct) 7.739M (exp 7.450M). Tue ADP (Nov) +76k (exp +80k). Wed claims 181k + ISM Services (Nov) 55.8. Fri NFP -6k (exp +150k+), UR 4.0%, AHE +0.2%. Live CWH/CWL from bars. This-week NQ ~26,883–27,737 / ES ~7,308–7,420, under seed PWL.",
  asymmetry:
    "A+ into prints. Flatten before NFP. blake_mech longs stay paper.",
  nq: {
    settle: 27200,
    rangeLo: 26883,
    rangeHi: 31095,
    pwh: 31095,
    pwl: 29904,
    eq: 30500,
    drawUp: "Prior seed 31,095 then next BSL — only if tape is already there",
    drawDown: "Prior-week low area ~26,883 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed (already broken). Live CWH/CWL from bars. Do not hardcode a take into the seed.",
  },
  es: {
    settle: 7350,
    rangeLo: 7308,
    rangeHi: 7849,
    pwh: 7848.5,
    pwl: 7707.25,
    eq: 7778,
    drawUp: "Prior seed 7,848.50",
    drawDown: "Prior-week low area ~7,308 then next SSL",
    note: "PWH/PWL = Oct 26–30 seed. Live CWH/CWL from bars. No fake live prints.",
  },
  filters: [
    "±15 min: ISM/JOLTS Mon 10:00 · ADP Tue 08:15 · claims/ISM Wed · NFP Fri 08:30",
    "No entry 8:00–8:45 Fri",
    "No multi-day into NFP",
    "Judas on. One book. PATH floor 0.65.",
  ],
  ops: [
    "Mon stand 9:45–10:15",
    "Tue ADP blackout 8:00–8:45",
    "Wed stand",
    "Fri NFP blackout 8:15–9:00; A+ only after 10:00",
  ],
  outcomes: [
    { p: 40, name: "Hot NFP", detail: "Further hike. NQ-lead lower. Short after BSL + MSS." },
    { p: 35, name: "In-line", detail: "Two-way under-PWL. Stand." },
    { p: 25, name: "Soft NFP", detail: "Squeeze. Long only SSL + MSS. Still flatten." },
  ],
  days: [
    {
      date: "2026-11-30",
      weekday: "Mon",
      dailyBias: "Selective",
      kind: "range_build",
      news: [
        { timeEt: "10:00", name: "ISM Manufacturing PMI (Nov)", impact: "high", note: "Printed 55.4", actual: "55.4", vs: "exp 55.0" },
        { timeEt: "10:00", name: "JOLTS Job Openings (Oct)", impact: "high", note: "Printed 7.739M", actual: "7.739M", vs: "exp 7.450M" },
      ],
      likelyTape: "ISM 55.4 + JOLTS 7.739M beat. Under PWL.",
      trade: "Stand 9:45–10:15. A+ after.",
      skipIf: "No structure.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-12-01",
      weekday: "Tue",
      dailyBias: "Two-way",
      kind: "two_way",
      news: [{ timeEt: "08:15", name: "ADP Employment (Nov)", impact: "high", note: "Printed +76k", actual: "+76k", vs: "exp +80k" }],
      likelyTape: "ADP +76k near in-line. Under PWL.",
      trade: "ADP blackout 8:00–8:45. A+ after.",
      skipIf: "No clear MSS.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-12-02",
      weekday: "Wed",
      dailyBias: "Two-way",
      kind: "two_way",
      news: [
        { timeEt: "08:30", name: "Initial Jobless Claims", impact: "medium", note: "Printed 181k", actual: "181k", vs: "exp ~190k" },
        { timeEt: "10:00", name: "ISM Services PMI (Nov)", impact: "high", note: "Printed 55.8", actual: "55.8", vs: "exp 55.5" },
      ],
      likelyTape: "Claims 181k soft + ISM Svc 55.8. Under PWL.",
      trade: "A+ only after prints.",
      skipIf: "No multi-day into NFP.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
      printed: true,
    },
    {
      date: "2026-12-03",
      weekday: "Thu",
      dailyBias: "Selective",
      kind: "selective",
      news: [],
      likelyTape: "Range under PWL.",
      trade: "Stand unless A+.",
      skipIf: "No structure.",
      pathNote: "Under-PWL holds. Live CWH/CWL from bars.",
    },
    {
      date: "2026-12-04",
      weekday: "Fri",
      dailyBias: "Event / A+ only",
      kind: "nfp",
      news: [{ timeEt: "08:30", name: "NFP / Employment Situation (Nov)", impact: "high", note: "Printed -6k", actual: "-6k / UR 4.0%", vs: "exp ~+150k / UR 4.1%" }],
      likelyTape: "Soft NFP -6k (exp +150k). Session NQ ~26,883–27,737 / ES ~7,308–7,420. Under seed PWL. Hike odds little changed.",
      trade: "A+ only after 10:00. Do not chase.",
      skipIf: "No entry 8:15–9:00. No multi-day.",
      pathNote: "Soft NFP does not invalidate under-PWL. Live CWH/CWL from bars. Flatten into weekend.",
      printed: true,
    },
  ],
};

/** Week of Dec 7 – Dec 11 2026. FOMC + CPI. */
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
      likelyTape: "Post-CPI digest. Still under seed PWL. Two-way unless A+. Weekly lows expanded further.",
      trade: "A+ only on clean raid + MSS. Stand otherwise.",
      skipIf: "No clean structure. No multi-day swing.",
      pathNote: "Sunday under-PWL story holds into Fri close. Live CWH/CWL from bars. Flatten into weekend.",
    },
  ],
};

const WEEK_PLANS: WeekPlan[] = [
  WEEK_OCT26_OCT30,
  WEEK_NOV2_NOV6,
  WEEK_NOV9_NOV13,
  WEEK_NOV16_NOV20,
  WEEK_NOV23_NOV27,
  WEEK_NOV30_DEC4,
  WEEK_DEC7_DEC11,
];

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
