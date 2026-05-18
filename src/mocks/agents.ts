export interface AgentActivity {
  id: string;
  timestamp: string;
  action: string;
  result: string;
  store?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: "active" | "idle" | "paused" | "error";
  uptime: string;
  tasksCompleted: number;
  tasksToday: number;
  confidence: number;
  currentTask: string;
  connectedSystems: string[];
  pendingApprovals: number;
  color: string;
  description: string;
  recentActivity: AgentActivity[];
}

export const agents: Agent[] = [
  {
    id: "operations",
    name: "Operations Agent",
    role: "SOP Enforcement & Workflow Coordination",
    status: "active",
    uptime: "99.8%",
    tasksCompleted: 1284,
    tasksToday: 47,
    confidence: 94,
    currentTask: "Monitoring 12 stores for operational deviations",
    connectedSystems: ["Toast POS", "Zenput Checklists", "Operations Dashboard"],
    pendingApprovals: 3,
    color: "#F5A623",
    description: "Ensures SOPs are followed across all locations. Monitors checklists, escalates deviations, and coordinates workflows between managers.",
    recentActivity: [
      { id: "o1", timestamp: "2m ago", action: "Escalated opening checklist miss", result: "Manager notified via SMS", store: "Store #12" },
      { id: "o2", timestamp: "8m ago", action: "Reviewed drive-thru performance", result: "Alert generated — 22% above target", store: "Store #45" },
      { id: "o3", timestamp: "15m ago", action: "Verified midday temperature logs", result: "All 11 stores compliant", store: "All Stores" },
      { id: "o4", timestamp: "22m ago", action: "Triggered vendor delay workflow", result: "Manager alerted, backup inventory checked", store: "Store #45" },
      { id: "o5", timestamp: "41m ago", action: "Generated morning operations briefing", result: "Sent to 4 district managers", store: "All Stores" },
    ],
  },
  {
    id: "labor",
    name: "Labor Agent",
    role: "Staffing Optimization & Scheduling",
    status: "active",
    uptime: "99.5%",
    tasksCompleted: 892,
    tasksToday: 31,
    confidence: 91,
    currentTask: "Analyzing labor drift at Store #184 — preparing recommendation",
    connectedSystems: ["7shifts Scheduling", "ADP Payroll", "Clock-in System"],
    pendingApprovals: 5,
    color: "#3B82F6",
    description: "Optimizes labor scheduling, detects overtime risk, identifies staffing gaps, and recommends adjustments based on demand forecasting.",
    recentActivity: [
      { id: "l1", timestamp: "1m ago", action: "Detected labor overage at Store #184", result: "Critical alert generated", store: "Store #184" },
      { id: "l2", timestamp: "12m ago", action: "Forecast Friday peak demand", result: "Staffing recommendation prepared — 4 FTE needed", store: "Store #22" },
      { id: "l3", timestamp: "28m ago", action: "Reviewed overtime exposure", result: "2 employees approaching OT threshold", store: "Store #67" },
      { id: "l4", timestamp: "55m ago", action: "Optimized afternoon schedule", result: "Saved estimated $240 in labor cost", store: "Store #31" },
    ],
  },
  {
    id: "inventory",
    name: "Inventory Agent",
    role: "Stock Monitoring & Reorder Management",
    status: "active",
    uptime: "99.2%",
    tasksCompleted: 756,
    tasksToday: 28,
    confidence: 89,
    currentTask: "Projecting stockout risk for 12 stores based on current velocity",
    connectedSystems: ["Performance Food Group API", "Restaurant365 Inventory", "IoT Sensors"],
    pendingApprovals: 2,
    color: "#22C55E",
    description: "Monitors inventory levels in real-time, predicts stockouts, recommends transfers between stores, and manages vendor reorder timing.",
    recentActivity: [
      { id: "i1", timestamp: "5m ago", action: "Projected chicken stockout", result: "High alert triggered — transfer recommended", store: "Store #23" },
      { id: "i2", timestamp: "20m ago", action: "Analyzed food cost variance", result: "Overproduction detected in burger station", store: "Store #184" },
      { id: "i3", timestamp: "45m ago", action: "Processed vendor delivery confirmation", result: "Inventory updated — 3 stores reconciled", store: "Multiple" },
    ],
  },
  {
    id: "finance",
    name: "Finance Agent",
    role: "P&L Monitoring & Anomaly Detection",
    status: "active",
    uptime: "99.9%",
    tasksCompleted: 543,
    tasksToday: 19,
    confidence: 96,
    currentTask: "Generating weekly P&L variance report across 12 stores",
    connectedSystems: ["QuickBooks Online", "Toast Reporting", "Restaurant365"],
    pendingApprovals: 1,
    color: "#A855F7",
    description: "Monitors financial performance, detects anomalies in revenue and costs, generates reports, and benchmarks stores against targets.",
    recentActivity: [
      { id: "f1", timestamp: "2h ago", action: "Uploaded weekly P&L data", result: "Report available — net margin 18.4% vs 19.1% target", store: "All Stores" },
      { id: "f2", timestamp: "4h ago", action: "Detected food cost anomaly", result: "Store #184 trending 2.1% above target", store: "Store #184" },
      { id: "f3", timestamp: "8h ago", action: "Generated revenue benchmarking", result: "Store #39 outperforming region avg by 18%", store: "Multiple" },
    ],
  },
  {
    id: "communications",
    name: "Communications Agent",
    role: "Notifications, Escalations & Vendor Outreach",
    status: "active",
    uptime: "100%",
    tasksCompleted: 2147,
    tasksToday: 64,
    confidence: 98,
    currentTask: "Drafting vendor delay response for Store #45",
    connectedSystems: ["Twilio SMS", "SendGrid Email", "Slack", "Vendor Portal"],
    pendingApprovals: 0,
    color: "#F97316",
    description: "Routes all operational communications — manager alerts, vendor messages, escalations, and customer response drafts.",
    recentActivity: [
      { id: "c1", timestamp: "2m ago", action: "Sent labor alert SMS", result: "Delivered to Carlos Mendez", store: "Store #184" },
      { id: "c2", timestamp: "6m ago", action: "Notified manager of checklist miss", result: "SMS + app push sent to Tanya Davis", store: "Store #12" },
      { id: "c3", timestamp: "15m ago", action: "Contacted Performance Food Group", result: "Vendor confirmed 2:30 PM delivery", store: "Store #45" },
      { id: "c4", timestamp: "32m ago", action: "Escalated fryer repair to district manager", result: "DM Rachael Kim notified", store: "Store #31" },
    ],
  },
  {
    id: "reputation",
    name: "Reputation Agent",
    role: "Review Monitoring & Sentiment Analysis",
    status: "active",
    uptime: "98.7%",
    tasksCompleted: 389,
    tasksToday: 14,
    confidence: 87,
    currentTask: "Analyzing 3 new negative reviews at Store #45",
    connectedSystems: ["Google Business API", "Yelp API", "DoorDash Ratings"],
    pendingApprovals: 3,
    color: "#EF4444",
    description: "Monitors all online reviews and ratings, analyzes sentiment trends, drafts responses, and escalates reputation crises.",
    recentActivity: [
      { id: "r1", timestamp: "1h ago", action: "Detected 3 negative Google reviews", result: "Alert generated — response drafts prepared", store: "Store #45" },
      { id: "r2", timestamp: "3h ago", action: "Analyzed weekly sentiment report", result: "Network avg: 4.2 stars (+0.1 from last week)", store: "All Stores" },
      { id: "r3", timestamp: "6h ago", action: "Submitted response to DoorDash complaint", result: "Response approved and published", store: "Store #12" },
    ],
  },
];
