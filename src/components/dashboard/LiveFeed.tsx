"use client";
import { AlertTriangle, AlertCircle, Info, ArrowRight } from "lucide-react";
import { alerts } from "@/mocks/alerts";
import type { Severity } from "@/mocks/alerts";
import Link from "next/link";

const ICONS = {
  critical: AlertTriangle,
  high: AlertTriangle,
  moderate: AlertCircle,
  info: Info,
};

const COLORS: Record<Severity, { bg: string; color: string }> = {
  critical: { bg: "rgba(239,68,68,0.12)", color: "#EF4444" },
  high: { bg: "rgba(249,115,22,0.12)", color: "#F97316" },
  moderate: { bg: "rgba(245,158,11,0.12)", color: "#F59E0B" },
  info: { bg: "rgba(59,130,246,0.12)", color: "#3B82F6" },
};

export function LiveFeed() {
  const feed = alerts.slice(0, 6);

  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em", flex: 1 }}>Live Operational Feed</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--green)", fontWeight: 600, letterSpacing: "0.02em" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 6px rgba(34,197,94,0.6)", animation: "pulse-dot 2s infinite", display: "block" }} />
          LIVE
        </div>
      </div>

      {/* Feed */}
      <div style={{ flex: 1 }}>
        {feed.map((item) => {
          const Icon = ICONS[item.severity];
          const c = COLORS[item.severity];
          return (
            <div key={item.id} style={{ display: "grid", gridTemplateColumns: "36px 1fr auto", gap: 12, alignItems: "center", padding: "10px 16px", cursor: "pointer", borderBottom: "1px solid var(--border)" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: c.bg, color: c.color, display: "grid", placeItems: "center" }}>
                <Icon size={15} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", lineHeight: 1.35, marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{item.store}</div>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 500, whiteSpace: "nowrap" }}>{item.age}</div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <Link href="/alerts" style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", textAlign: "center", fontSize: 12, fontWeight: 500, color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
        View all alerts <ArrowRight size={13} />
      </Link>
    </div>
  );
}
