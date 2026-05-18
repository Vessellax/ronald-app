export type Severity = "critical" | "high" | "moderate" | "info";

export interface Alert {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  store: string;
  storeId: string;
  category: "labor" | "inventory" | "operations" | "compliance" | "equipment" | "reputation";
  timestamp: string;
  age: string;
  resolved: boolean;
  recommendedAction?: string;
}

export const alerts: Alert[] = [
  { id: "a1", severity: "critical", title: "Store #184 labor running 11% above target", detail: "Labor is currently 39.6% vs target 28.5%. Overstaffed by estimated 3.2 FTE. Trending worse over last 2 hours.", store: "Store #184 — Miami, FL", storeId: "184", category: "labor", timestamp: "2026-05-18T20:58:00Z", age: "2m ago", resolved: false, recommendedAction: "Reduce staffing at Store #184 immediately. Send home 2 crew members from current shift." },
  { id: "a2", severity: "high", title: "Chicken inventory projected stockout in 9 hours", detail: "18 pieces remaining, consumption rate indicates depletion by 3:30 PM. Vendor delivery not scheduled until tomorrow.", store: "Store #23 — Clearwater, FL", storeId: "23", category: "inventory", timestamp: "2026-05-18T20:55:00Z", age: "5m ago", resolved: false, recommendedAction: "Initiate emergency transfer from Store #22 (Orlando). They have 60+ pieces available." },
  { id: "a3", severity: "high", title: "Manager missed opening checklist", detail: "Opening checklist was due at 6:00 AM. As of 6:15 AM only 2 of 12 tasks completed. Temperature logs missing.", store: "Store #12 — Atlanta, GA", storeId: "12", category: "compliance", timestamp: "2026-05-18T20:45:00Z", age: "15m ago", resolved: false, recommendedAction: "Contact Tanya Davis immediately. Escalate to district manager if no response within 10 minutes." },
  { id: "a4", severity: "high", title: "Drive-thru times elevated 22%", detail: "Average service time: 3:15 vs target 2:30. 18 cars in queue at peak. Bottleneck identified at order station.", store: "Store #45 — Tampa, FL", storeId: "45", category: "operations", timestamp: "2026-05-18T20:42:00Z", age: "18m ago", resolved: false, recommendedAction: "Deploy floater to order station. Consider opening second drive-thru lane if staffing allows." },
  { id: "a5", severity: "moderate", title: "Vendor delivery delayed — Performance Food Group", detail: "Scheduled 11:00 AM delivery pushed to 2:30 PM. Affects fry oil and paper goods. Low stock buffer on hand.", store: "Store #45 — Tampa, FL", storeId: "45", category: "inventory", timestamp: "2026-05-18T20:35:00Z", age: "25m ago", resolved: false, recommendedAction: "Monitor fry oil levels. Alert manager if below 2-day buffer before 2:30 PM delivery." },
  { id: "a6", severity: "critical", title: "Fryer #2 equipment failure", detail: "Fryer #2 offline since 5:12 AM. Capacity reduced by 40%. Repair ticket submitted. Technician ETA: 11:00 AM.", store: "Store #31 — Dallas, TX", storeId: "31", category: "equipment", timestamp: "2026-05-18T20:10:00Z", age: "50m ago", resolved: false, recommendedAction: "Reduce menu items requiring fryer capacity. Notify customers of limited menu. Confirm tech appointment." },
  { id: "a7", severity: "moderate", title: "3 negative Google reviews detected", detail: "3 reviews in 2 hours, avg 1.8 stars. Themes: slow service, incorrect orders. Sentiment score dropped 12 points.", store: "Store #45 — Tampa, FL", storeId: "45", category: "reputation", timestamp: "2026-05-18T19:58:00Z", age: "1h ago", resolved: false, recommendedAction: "Draft response to each review. Investigate order accuracy process. Consider calling review team." },
  { id: "a8", severity: "moderate", title: "Food cost trending 2.1% above target", detail: "Current food cost: 31.2% vs 29.0% target. Waste log shows elevated burger waste — possible overproduction.", store: "Store #184 — Miami, FL", storeId: "184", category: "operations", timestamp: "2026-05-18T19:30:00Z", age: "1.5h ago", resolved: false, recommendedAction: "Review par levels for current daypart. Reduce burger production to match current demand forecast." },
  { id: "a9", severity: "high", title: "Health inspection due in 2 days", detail: "Scheduled health inspection on 2026-05-20. Last inspection score: 87. Three items flagged from previous inspection.", store: "Store #17 — Jacksonville, FL", storeId: "17", category: "compliance", timestamp: "2026-05-18T08:00:00Z", age: "1h ago", resolved: false, recommendedAction: "Complete pre-inspection checklist. Verify all previous violations are corrected. Schedule deep clean tonight." },
  { id: "a10", severity: "info", title: "New employee onboarding reminder", detail: "3 new hires start Monday. Training schedules not yet assigned. Digital onboarding packets sent.", store: "Store #67 — Houston, TX", storeId: "67", category: "labor", timestamp: "2026-05-18T07:00:00Z", age: "2h ago", resolved: false, recommendedAction: "Assign training buddies and create shift schedules for onboarding week." },
  { id: "a11", severity: "info", title: "Weekly P&L report available", detail: "Week ending 2026-05-17 P&L data uploaded from QuickBooks. Net margin: 18.4% vs 19.1% target.", store: "All Stores — System", storeId: "all", category: "operations", timestamp: "2026-05-18T06:00:00Z", age: "3h ago", resolved: false },
  { id: "a12", severity: "moderate", title: "Understaffing projected for Friday dinner", detail: "Demand forecast shows 23% spike. Current schedule 4 FTE short. Historical data confirms peak period 5–8 PM.", store: "Store #22 — Orlando, FL", storeId: "22", category: "labor", timestamp: "2026-05-18T05:00:00Z", age: "4h ago", resolved: false, recommendedAction: "Open 4 additional shifts for Friday 5–9 PM. Push to scheduling app immediately." },
];
