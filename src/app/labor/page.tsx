"use client";
import { stores } from "@/mocks/stores";

export default function LaborPage() {
  const networkAvg = stores.reduce((sum, s) => sum + s.laborPct, 0) / stores.length;
  const overTarget = stores.filter(s => s.laborPct > s.laborTarget);
  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Labor</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Staffing and scheduling intelligence across all stores</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Network Avg Labor %", value: `${networkAvg.toFixed(1)}%`, color: networkAvg > 28.5 ? "var(--yellow)" : "var(--green)" },
          { label: "Stores Above Target", value: overTarget.length, color: overTarget.length > 0 ? "var(--red)" : "var(--green)" },
          { label: "Target Labor %", value: "28.5%", color: "var(--text)" },
          { label: "OT Risk Employees", value: "4", color: "var(--yellow)" },
        ].map(m => (
          <div key={m.label} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
            <div style={{ fontSize: 11.5, color: "var(--text-2)", marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: m.color, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{m.value}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Labor by Store</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
              {["Store", "Manager", "Current Labor %", "Target", "Variance", "Status"].map(h => (
                <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stores.sort((a, b) => (b.laborPct - b.laborTarget) - (a.laborPct - a.laborTarget)).map((store, i) => {
              const variance = store.laborPct - store.laborTarget;
              const isOver = variance > 0;
              return (
                <tr key={store.id} style={{ borderBottom: i < stores.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{store.name} — {store.city}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12.5, color: "var(--text-2)" }}>{store.manager}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: isOver ? "var(--red)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.laborPct}%</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-3)", fontVariantNumeric: "tabular-nums" }}>{store.laborTarget}%</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: isOver ? "var(--red)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{isOver ? "+" : ""}{variance.toFixed(1)}%</td>
                  <td style={{ padding: "10px 16px" }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: isOver ? "var(--red)" : "var(--green)" }}>{isOver ? "⚠ Over Target" : "✓ On Target"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
