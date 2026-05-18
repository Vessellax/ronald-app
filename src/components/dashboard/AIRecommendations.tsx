"use client";
import { Users, Package, Cloud, Flag, ClipboardCheck, TrendingUp, ArrowRight, Check, X } from "lucide-react";
import { recommendations, type Recommendation } from "@/mocks/recommendations";
import { Badge } from "@/components/ui/Badge";
import { useState } from "react";
import Link from "next/link";

const CAT_ICONS = {
  labor: Users,
  inventory: Package,
  operations: Cloud,
  compliance: ClipboardCheck,
  finance: TrendingUp,
};

const CAT_COLORS = {
  labor: { bg: "rgba(59,130,246,0.12)", color: "#3B82F6" },
  inventory: { bg: "rgba(249,115,22,0.12)", color: "#F97316" },
  operations: { bg: "rgba(110,200,255,0.1)", color: "#6ED3FF" },
  compliance: { bg: "rgba(168,85,247,0.12)", color: "#A855F7" },
  finance: { bg: "rgba(34,197,94,0.12)", color: "#22C55E" },
};

const PRIORITY_VARIANT: Record<string, "critical" | "high" | "moderate" | "info" | "good" | "accent" | "neutral"> = {
  High: "critical",
  Medium: "moderate",
  Low: "neutral",
};

export function AIRecommendations() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [approved, setApproved] = useState<Set<string>>(new Set());

  const visible = recommendations.filter(r => !dismissed.has(r.id)).slice(0, 5);

  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em", flex: 1 }}>AI Recommendations</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, background: "var(--bg-3)", color: "var(--text-2)", padding: "2px 6px", borderRadius: 4, letterSpacing: "0.1em", fontWeight: 600 }}>BETA</span>
      </div>

      <div style={{ flex: 1 }}>
        {visible.map((rec) => {
          const Icon = CAT_ICONS[rec.category] || Flag;
          const c = CAT_COLORS[rec.category];
          const isApproved = approved.has(rec.id);
          return (
            <div key={rec.id} style={{ display: "grid", gridTemplateColumns: "36px 1fr auto", gap: 12, alignItems: "center", padding: "10px 16px", cursor: "pointer", borderBottom: "1px solid var(--border)", opacity: isApproved ? 0.5 : 1 }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: c.bg, color: c.color, display: "grid", placeItems: "center" }}>
                <Icon size={15} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", lineHeight: 1.35, marginBottom: 2 }}>{rec.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{rec.rationale}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
                <Badge variant={PRIORITY_VARIANT[rec.priority]}>{rec.priority}</Badge>
                {!isApproved && (
                  <div style={{ display: "flex", gap: 4 }}>
                    <button onClick={() => setApproved(s => new Set([...s, rec.id]))} style={{ padding: "2px 8px", background: "rgba(34,197,94,0.12)", color: "var(--green)", borderRadius: 4, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}><Check size={10} /> Approve</button>
                    <button onClick={() => setDismissed(s => new Set([...s, rec.id]))} style={{ padding: "2px 8px", background: "var(--bg-3)", color: "var(--text-2)", borderRadius: 4, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}><X size={10} /></button>
                  </div>
                )}
                {isApproved && <span style={{ fontSize: 11, color: "var(--green)", fontWeight: 600 }}>✓ Approved</span>}
              </div>
            </div>
          );
        })}
      </div>

      <Link href="/ai-agents" style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", textAlign: "center", fontSize: 12, fontWeight: 500, color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
        View all recommendations <ArrowRight size={13} />
      </Link>
    </div>
  );
}
