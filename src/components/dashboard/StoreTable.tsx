"use client";
import { stores } from "@/mocks/stores";
import { HealthBadge } from "@/components/ui/HealthScore";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function StoreTable() {
  const top = stores.slice(0, 5);
  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", flex: 1 }}>Store Performance</span>
        <Link href="/stores" style={{ fontSize: 12, fontWeight: 500, color: "var(--accent)", display: "flex", alignItems: "center", gap: 4 }}>
          View all stores <ArrowRight size={12} />
        </Link>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            {["Store", "Sales Today", "Labor %", "Food Cost %", "Throughput", "Health Score"].map(h => (
              <th key={h} style={{ padding: "8px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase", background: "var(--bg-2)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {top.map((store, i) => {
            const dotColor = store.healthScore >= 80 ? "var(--green)" : store.healthScore >= 60 ? "var(--yellow)" : "var(--red)";
            return (
              <tr key={store.id} style={{ borderBottom: i < top.length - 1 ? "1px solid var(--border)" : "none" }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "10px 16px" }}>
                  <Link href={`/stores/${store.id}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: dotColor, flexShrink: 0, display: "block" }} />
                    <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{store.name} — {store.city}, {store.state}</span>
                  </Link>
                </td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>${store.salesToday.toLocaleString()}</td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.laborPct > store.laborTarget ? "var(--red)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.laborPct}%</td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.foodCostPct > store.foodCostTarget ? "var(--yellow)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.foodCostPct}%</td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>{store.throughput}</td>
                <td style={{ padding: "10px 16px" }}><HealthBadge score={store.healthScore} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
