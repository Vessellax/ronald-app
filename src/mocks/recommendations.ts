export type RecommendationPriority = "High" | "Medium" | "Low";

export interface Recommendation {
  id: string;
  title: string;
  rationale: string;
  priority: RecommendationPriority;
  category: "labor" | "inventory" | "operations" | "compliance" | "finance";
  potentialImpact: string;
  store: string;
  storeId: string;
  dismissed: boolean;
  approved: boolean;
  createdAt: string;
}

export const recommendations: Recommendation[] = [
  { id: "r1", title: "Reduce staffing from 4pm–6pm at Store #22", rationale: "Overstaffed by 4 hrs based on demand forecast. Historical data shows 18% lower traffic in this window.", priority: "High", category: "labor", potentialImpact: "Save ~$120 in labor cost", store: "Store #22", storeId: "22", dismissed: false, approved: false, createdAt: "5m ago" },
  { id: "r2", title: "Transfer inventory from Store #18 to #24", rationale: "Preventing stockout — 23 units available at Store #18 that can cover projected demand at Store #23.", priority: "Medium", category: "inventory", potentialImpact: "Prevent revenue loss from stockout", store: "Store #18 → #23", storeId: "18", dismissed: false, approved: false, createdAt: "8m ago" },
  { id: "r3", title: "Increase prep levels due to weather forecast", rationale: "Rain expected Thursday — demand increase 18% based on historical weather correlation.", priority: "Medium", category: "operations", potentialImpact: "Prevent service time spikes", store: "Southeast Region", storeId: "all", dismissed: false, approved: false, createdAt: "12m ago" },
  { id: "r4", title: "Review labor leakage in Miami region", rationale: "Overtime trending above benchmark for 3rd consecutive week. Scheduling patterns suggest systemic issue.", priority: "High", category: "labor", potentialImpact: "Reduce OT exposure by ~$800/week", store: "Southeast Region", storeId: "all", dismissed: false, approved: false, createdAt: "30m ago" },
  { id: "r5", title: "Franchisee compliance score deteriorating", rationale: "3 stores below 80% compliance. Checklist completion rate dropped 12% in past 2 weeks.", priority: "Low", category: "compliance", potentialImpact: "Reduce health inspection risk", store: "Multiple Stores", storeId: "all", dismissed: false, approved: false, createdAt: "1h ago" },
  { id: "r6", title: "Open late-night window at Store #39", rationale: "Competitor closed late-night ops. Revenue opportunity Friday/Saturday 11pm–2am based on local demand signals.", priority: "Medium", category: "finance", potentialImpact: "Potential +$3,200/week revenue", store: "Store #39", storeId: "39", dismissed: false, approved: false, createdAt: "2h ago" },
];
