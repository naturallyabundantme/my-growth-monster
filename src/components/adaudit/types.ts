export type AdStatus = "KEEP" | "MONITOR" | "KILL" | "CREATE" | "UPDATE";

export interface AdSetAuditItem {
  id: string;
  adSetName: string;
  campaignName: string;
  creativeHook: string;
  spendYesterday: number;
  currentBudget: number;
  // Yesterday
  cpcYesterday: number; // Cost per call
  cplYesterday: number; // Cost per lead
  roasYesterday: number;
  // 3-Day
  cpc3Day: number;
  cpl3Day: number;
  roas3Day: number;
  // 7-Day
  cpc7Day: number;
  cpl7Day: number;
  roas7Day: number;
  // Tracking verification
  trackedCalls: number;
  fbLeads: number;
  // Decision & Notes
  status: AdStatus;
  notes: string;
  actionTaken: string;
}

export interface KpiBenchmarks {
  targetCostPerCall: number;
  targetCostPerLead: number;
  targetRoas: number;
}

export const DEFAULT_KPIS: KpiBenchmarks = {
  targetCostPerCall: 100,
  targetCostPerLead: 20,
  targetRoas: 2.0,
};

export const INITIAL_AD_SETS: AdSetAuditItem[] = [
  {
    id: "ad-1",
    adSetName: "Angle A - Scale (Broad VSL)",
    campaignName: "TOF | Dynamic CBO",
    creativeHook: "Are you still relying on organic referrals?",
    spendYesterday: 180,
    currentBudget: 250,
    cpcYesterday: 72,
    cplYesterday: 14.5,
    roasYesterday: 2.8,
    cpc3Day: 78,
    cpl3Day: 15.2,
    roas3Day: 2.65,
    cpc7Day: 84,
    cpl7Day: 16.8,
    roas7Day: 2.45,
    trackedCalls: 8,
    fbLeads: 42,
    status: "KEEP",
    notes:
      "All metrics beating target KPIs across 3-day and 7-day windows. Profitable volume.",
    actionTaken: "Scaled daily budget by 15% ($200 -> $250).",
  },
  {
    id: "ad-2",
    adSetName: "Angle B - Founder Story (Static)",
    campaignName: "TOF | Dynamic CBO",
    creativeHook: "How we hit $100k/mo with zero cold outreach",
    spendYesterday: 95,
    currentBudget: 100,
    cpcYesterday: 112,
    cplYesterday: 18.2,
    roasYesterday: 1.85,
    cpc3Day: 108,
    cpl3Day: 19.1,
    roas3Day: 1.9,
    cpc7Day: 96,
    cpl7Day: 17.5,
    roas7Day: 2.1,
    trackedCalls: 2,
    fbLeads: 16,
    status: "MONITOR",
    notes:
      "CPL is healthy ($18.20) but CPC dipped above $100 yesterday. Watching 24hr calls before deciding.",
    actionTaken: "Check tomorrow morning. If CPC stays >$110, swap creative.",
  },
  {
    id: "ad-3",
    adSetName: "Angle C - Cold Call Comparison (Shorts)",
    campaignName: "TOF | Dynamic CBO",
    creativeHook: "Cold DMs are dead in 2026",
    spendYesterday: 145,
    currentBudget: 0,
    cpcYesterday: 215,
    cplYesterday: 42.0,
    roasYesterday: 0.6,
    cpc3Day: 198,
    cpl3Day: 39.5,
    roas3Day: 0.72,
    cpc7Day: 185,
    cpl7Day: 38.0,
    roas7Day: 0.81,
    trackedCalls: 0,
    fbLeads: 11,
    status: "KILL",
    notes:
      "Consistent 3-day loss. Zero tracked calls recorded. Spent $400+ without traction.",
    actionTaken: "Turned OFF ad set immediately to prevent budget bleed.",
  },
  {
    id: "ad-4",
    adSetName: "Angle D - New Creative Test (Hook 4)",
    campaignName: "Test Sandbox | ABO",
    creativeHook: "The 3 systems every founder needs before spending $1 on ads",
    spendYesterday: 50,
    currentBudget: 50,
    cpcYesterday: 68,
    cplYesterday: 12.0,
    roasYesterday: 3.1,
    cpc3Day: 70,
    cpl3Day: 13.0,
    roas3Day: 2.9,
    cpc7Day: 0,
    cpl7Day: 0,
    roas7Day: 0,
    trackedCalls: 3,
    fbLeads: 14,
    status: "CREATE",
    notes:
      "Winning angle from sandbox testing. Needs to be graduated into CBO production.",
    actionTaken: "Duplicate into Production CBO with $150 starting spend.",
  },
];
