"use client";
import { useState } from "react";
import { alerts, type Severity } from "@/mocks/alerts";
import { Badge } from "@/components/ui/Badge";
import { AlertTriangle, AlertCircle, Info, ChevronDown, ChevronRight } from "lucide-react";

const SEVERITY_COLORS: Record<Severity, { bg: string; color: string; label: string }> = {
  critical: { bg: "rgba(239,68,68,0.12)", color: "#EF4444", label: "Critical" },
  high: { bg: "rgba(249,115,22,0.12)", color: "#F97316", label: "High" },
  moderate: { bg: "rgba(245,158,11,0.12)", color: "#F59E0B", label: "Moderate" },
  info: { bg: "rgba(59,130,246,0.12)", color: "#3B82F6", label: "Info" },
};

const BADGE_MAP: Record<Severity, "critical" | "high" | "moderate" | "info"> = {
  critical: "critical",
  high: "high",
  moderate: "moderate",
  info: "info",
};

export default function AlertsPage() {
  const [filter, setFilter] = useState<"all" | Severity>("all");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = filter === "all" ? alerts : alerts.filter(a => a.severity === filter);

  function toggle(id: string) {
    setExpanded(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  const counts = { critical: alerts.filter(a => a.severity === "critical").length, high: alerts.filter(a => a.severity === "high").length, moderate: alerts.filter(a => a.severity === "moderate").length, info: alerts.filter(a => a.severity === "info").length };

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22, gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Alerts</h1>
          <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{alerts.length} active alerts across all stores</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {(["all", "critical", "high", "moderate", "info"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500, background: filter === f ? "var(--accent)" : "var(--bg-1)", color: filter === f ? "#0A0A0A" : "var(--text-2)", border: `1px solid ${filter === f ? "var(--accent)" : "var(--border)"}` }}>
              {f.charAt(0).toUpperCase() + f.slice(1)} {f !== "all" && `(${counts[f as Severity]})`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {filtered.map(alert => {
          const c = SEVERITY_COLORS[alert.severity];
          const isExpanded = expanded.has(alert.id);
          return (
            <div key={alert.id} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", marginBottom: 4 }}>
              <div style={{ display: "grid", gridTemplateColumns: "4px 40px 1fr auto", gap: 12, alignItems: "center", padding: "12px 16px", cursor: "pointer" }}
                onClick={() => toggle(alert.id)}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{ background: c.color, borderRadius: 2, height: "100%", minHeight: 36 }} />
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: c.bg, color: c.color, display: "grid", placeItems: "center" }}>
                  {alert.severity === "info" ? <Info size={15} /> : <AlertTriangle size={15} />}
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{alert.title}</div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <Badge variant={BADGE_MAP[alert.severity]}>{c.label}</Badge>
                    <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>{alert.store}</span>
                    <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>{alert.age}</span>
                  </div>
                </div>
                <div style={{ color: "var(--text-3)" }}>
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </div>
              </div>
              {isExpanded && (
                <div style={{ padding: "0 16px 14px 72px", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, margin: "12px 0 10px" }}>{alert.detail}</p>
                  {alert.recommendedAction && (
                    <div style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.2)", borderRadius: 6, padding: "10px 14px" }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--accent)", marginBottom: 4, letterSpacing: "0.05em" }}>RECOMMENDED ACTION</div>
                      <div style={{ fontSize: 13, color: "var(--text-2)" }}>{alert.recommendedAction}</div>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button style={{ padding: "6px 14px", background: "var(--green-soft)", color: "var(--green)", borderRadius: 6, fontSize: 12, fontWeight: 600, border: "1px solid rgba(34,197,94,0.2)" }}>Mark Resolved</button>
                    <button style={{ padding: "6px 14px", background: "var(--bg-3)", color: "var(--text-2)", borderRadius: 6, fontSize: 12, fontWeight: 600, border: "1px solid var(--border-2)" }}>Delegate</button>
                    <button style={{ padding: "6px 14px", background: "var(--bg-3)", color: "var(--text-2)", borderRadius: 6, fontSize: 12, fontWeight: 600, border: "1px solid var(--border-2)" }}>Snooze 1h</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
