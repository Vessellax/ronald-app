"use client";
import { alerts } from "@/mocks/alerts";
import { AlertTriangle, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CriticalAlerts() {
  const critical = alerts.filter(a => a.severity === "critical" || a.severity === "high").slice(0, 3);

  const icons = { critical: AlertTriangle, high: AlertTriangle };
  const colors = { critical: "var(--red)", high: "var(--orange)" };

  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", flex: 1 }}>Critical Alerts</span>
        <Link href="/alerts" style={{ fontSize: 11.5, color: "var(--accent)", display: "flex", alignItems: "center", gap: 3, fontWeight: 500 }}>
          View all <ArrowRight size={11} />
        </Link>
      </div>
      {critical.map((alert) => {
        const color = (colors as Record<string, string>)[alert.severity] || "var(--yellow)";
        return (
          <div key={alert.id} style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", cursor: "pointer" }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
              <AlertTriangle size={13} color={color} style={{ marginTop: 1, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text)", lineHeight: 1.3, marginBottom: 2 }}>{alert.title}</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>{alert.store}</div>
              </div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)", whiteSpace: "nowrap", flexShrink: 0 }}>{alert.age}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
