"use client";
import { kpis } from "@/mocks/kpis";
import { KPICard } from "@/components/dashboard/KPICard";
import { LiveFeed } from "@/components/dashboard/LiveFeed";
import { AIRecommendations } from "@/components/dashboard/AIRecommendations";
import { CriticalAlerts } from "@/components/dashboard/CriticalAlerts";
import { TaskList } from "@/components/dashboard/TaskList";
import { AskRonald } from "@/components/dashboard/AskRonald";
import { StoreTable } from "@/components/dashboard/StoreTable";
import { SalesTrend } from "@/components/dashboard/SalesTrend";
import { HealthScore } from "@/components/ui/HealthScore";
import { CheckCircle2 } from "lucide-react";

export default function OverviewPage() {
  return (
    <div style={{ padding: "22px 24px 40px", minHeight: "100%" }}>
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22, gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: 4 }}>Overview</h1>
          <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Real-time operational command center</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text)", textAlign: "right" }}>
            May 18, 2026
            <div style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 500 }}>Sunday</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--green-soft)", display: "grid", placeItems: "center" }}>
            <CheckCircle2 size={13} color="var(--green)" />
          </div>
          <div>
            <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>System Status</div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--green)" }}>All Systems Operational</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10 }}>
          <HealthScore score={89} size={44} />
          <div>
            <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>Health Score</div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text)" }}>Good</div>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginBottom: 20 }}>
        {kpis.map(kpi => <KPICard key={kpi.id} kpi={kpi} />)}
      </div>

      {/* Main body grid: 2 cols + right rail */}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) 320px", gap: 14, marginBottom: 14 }}>
        <LiveFeed />
        <AIRecommendations />
        {/* Right rail spans 2 rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <CriticalAlerts />
          <TaskList />
          <AskRonald />
        </div>
      </div>

      {/* Bottom: store table + sales trend */}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 14 }}>
        <StoreTable />
        <SalesTrend />
      </div>
    </div>
  );
}
