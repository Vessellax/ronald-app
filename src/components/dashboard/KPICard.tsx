"use client";
import { Sparkline } from "@/components/ui/Sparkline";
import { KPI } from "@/mocks/kpis";

export function KPICard({ kpi }: { kpi: KPI }) {
  const isPositive = kpi.deltaDirection === kpi.deltaGoodDirection;
  const deltaColor = isPositive ? "var(--green)" : "var(--red)";
  const arrow = kpi.deltaDirection === "up" ? "↑" : "↓";

  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, paddingTop: 14, paddingLeft: 16, paddingRight: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--text-2)", marginBottom: 6 }}>{kpi.label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", marginBottom: 4 }}>
        {kpi.value}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: deltaColor }}>
          {arrow} {kpi.delta}
        </span>
        <span style={{ fontSize: 11, color: "var(--text-3)" }}>{kpi.vs}</span>
      </div>
      <div style={{ margin: "0 -16px" }}>
        <Sparkline data={kpi.sparklineData} color={kpi.sparklineColor} height={44} />
      </div>
    </div>
  );
}
