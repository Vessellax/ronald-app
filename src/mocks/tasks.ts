export type TaskPriority = "critical" | "high" | "medium" | "low";
export type TaskType = "approval" | "review" | "action" | "follow-up";
export type TaskStatus = "pending" | "in-progress" | "completed" | "delegated";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  type: TaskType;
  status: TaskStatus;
  store: string;
  storeId: string;
  dueIn: string;
  dueAt: string;
  assignedTo: string;
  generatedBy: string;
  actions: ("approve" | "reject" | "delegate" | "resolve" | "snooze")[];
  createdAt: string;
}

export const tasks: Task[] = [
  { id: "t1", title: "Approve inventory transfer — Store #18 to #24", description: "23 units of chicken available at Store #18. Transfer recommended to prevent stockout at Store #23.", priority: "high", type: "approval", status: "pending", store: "Store #18 → #23", storeId: "18", dueIn: "2h", dueAt: "3:00 PM", assignedTo: "Alex Johnson", generatedBy: "Inventory Agent", actions: ["approve", "reject", "delegate"], createdAt: "30m ago" },
  { id: "t2", title: "Review labor anomaly — Store #184", description: "Labor running 39.6% vs 28.5% target. Manager has been notified. Review and confirm action plan.", priority: "high", type: "review", status: "pending", store: "Store #184 — Miami, FL", storeId: "184", dueIn: "3h", dueAt: "4:00 PM", assignedTo: "Alex Johnson", generatedBy: "Labor Agent", actions: ["resolve", "delegate", "snooze"], createdAt: "2m ago" },
  { id: "t3", title: "Manager follow-up — Missed checklist", description: "James Kim at Store #12 missed opening checklist. Second occurrence this month. Follow-up call required.", priority: "medium", type: "follow-up", status: "pending", store: "Store #12 — Atlanta, GA", storeId: "12", dueIn: "5h", dueAt: "6:00 PM", assignedTo: "Alex Johnson", generatedBy: "Operations Agent", actions: ["resolve", "delegate", "snooze"], createdAt: "15m ago" },
  { id: "t4", title: "Vendor issue — Delivery delay acknowledgment", description: "Performance Food Group delayed Store #45 delivery. Confirm backup plan with store manager before 1 PM.", priority: "low", type: "action", status: "pending", store: "Store #45 — Tampa, FL", storeId: "45", dueIn: "24h", dueAt: "Tomorrow", assignedTo: "Alex Johnson", generatedBy: "Communications Agent", actions: ["resolve", "delegate"], createdAt: "25m ago" },
  { id: "t5", title: "Approve Friday staffing changes — Store #22", description: "Labor Agent recommends opening 4 additional shifts for Friday 5–9 PM. Approve to push to scheduling app.", priority: "high", type: "approval", status: "pending", store: "Store #22 — Orlando, FL", storeId: "22", dueIn: "4h", dueAt: "5:00 PM", assignedTo: "Alex Johnson", generatedBy: "Labor Agent", actions: ["approve", "reject", "delegate"], createdAt: "4h ago" },
  { id: "t6", title: "Review Google reviews — Store #45", description: "3 new 1-star reviews posted. Reputation Agent has drafted responses. Approve before publishing.", priority: "medium", type: "approval", status: "pending", store: "Store #45 — Tampa, FL", storeId: "45", dueIn: "6h", dueAt: "7:00 PM", assignedTo: "Alex Johnson", generatedBy: "Reputation Agent", actions: ["approve", "reject", "delegate"], createdAt: "1h ago" },
  { id: "t7", title: "Pre-inspection checklist — Store #17", description: "Health inspection scheduled for Thursday. Pre-inspection checklist needs to be completed and confirmed.", priority: "medium", type: "action", status: "pending", store: "Store #17 — Jacksonville, FL", storeId: "17", dueIn: "2d", dueAt: "Thursday", assignedTo: "Kevin Brown", generatedBy: "Compliance System", actions: ["resolve", "delegate"], createdAt: "3h ago" },
  { id: "t8", title: "Fryer repair confirmation — Store #31", description: "Technician appointment at 11 AM. Confirm arrival and estimated repair time. Equipment down since 5 AM.", priority: "high", type: "follow-up", status: "in-progress", store: "Store #31 — Dallas, TX", storeId: "31", dueIn: "45m", dueAt: "11:00 AM", assignedTo: "Roberto Garcia", generatedBy: "Operations Agent", actions: ["resolve"], createdAt: "50m ago" },
  { id: "t9", title: "Onboarding schedule — 3 new hires at Store #67", description: "New employees start Monday. Assign training schedules and training buddies by end of day Friday.", priority: "low", type: "action", status: "pending", store: "Store #67 — Houston, TX", storeId: "67", dueIn: "3d", dueAt: "Friday", assignedTo: "Amanda Chen", generatedBy: "Labor Agent", actions: ["resolve", "delegate"], createdAt: "2h ago" },
  { id: "t10", title: "Monthly food cost review — Southeast region", description: "5 of 7 Southeast stores trending above food cost target. Regional review meeting needs to be scheduled.", priority: "medium", type: "review", status: "pending", store: "Southeast Region", storeId: "all", dueIn: "1w", dueAt: "Next week", assignedTo: "Alex Johnson", generatedBy: "Finance Agent", actions: ["resolve", "delegate", "snooze"], createdAt: "2h ago" },
];
