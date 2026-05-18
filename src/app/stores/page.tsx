"use client";
import { useState } from "react";
import { stores } from "@/mocks/stores";
import { HealthBadge } from "@/components/ui/HealthScore";
import { Search } from "lucide-react";
import Link from "next/link";

export default function StoresPage() {
  const [search, setSearch] = useState("");
  const filtered = stores.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.city.toLowerCase().includes(search.toLowerCase()) ||
    s.manager.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22, gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Stores</h1>
          <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>12 locations across Southeast, Southwest & Mountain regions</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 8 }}>
          <Search size={13} color="var(--text-3)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search stores..." style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: "var(--text)", width: 220 }} />
        </div>
      </div>

      <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
              {["Store", "Region", "Manager", "Sales Today", "Labor %", "Food Cost %", "Drive-Thru", "Accuracy", "Health"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((store, i) => {
              const dotColor = store.healthScore >= 80 ? "var(--green)" : store.healthScore >= 60 ? "var(--yellow)" : "var(--red)";
              return (
                <tr key={store.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "11px 16px" }}>
                    <Link href={`/stores/${store.id}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: dotColor, flexShrink: 0, display: "block" }} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{store.name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-3)" }}>{store.city}, {store.state}</div>
                      </div>
                    </Link>
                  </td>
                  <td style={{ padding: "11px 16px", fontSize: 12, color: "var(--text-2)" }}>{store.region}</td>
                  <td style={{ padding: "11px 16px", fontSize: 12, color: "var(--text-2)" }}>{store.manager}</td>
                  <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>${store.salesToday.toLocaleString()}</td>
                  <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.laborPct > store.laborTarget ? "var(--red)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.laborPct}%</td>
                  <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.foodCostPct > store.foodCostTarget ? "var(--yellow)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.foodCostPct}%</td>
                  <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.driveThruTime > 3 ? "var(--red)" : "var(--text)", fontVariantNumeric: "tabular-nums" }}>{store.driveThruTime.toFixed(1)} min</td>
                  <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.orderAccuracy >= 96 ? "var(--green)" : "var(--yellow)", fontVariantNumeric: "tabular-nums" }}>{store.orderAccuracy}%</td>
                  <td style={{ padding: "11px 16px" }}><HealthBadge score={store.healthScore} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
