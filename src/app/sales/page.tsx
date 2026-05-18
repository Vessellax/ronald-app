"use client";
import { stores } from "@/mocks/stores";

export default function SalesPage() {
  const total = stores.reduce((sum, s) => sum + s.salesToday, 0);
  const best = stores.sort((a, b) => b.salesToday - a.salesToday)[0];

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Sales</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Revenue performance across all 12 locations</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Total Revenue Today", value: `$${total.toLocaleString()}`, color: "var(--accent)" },
          { label: "Avg per Store", value: `$${Math.round(total / stores.length).toLocaleString()}`, color: "var(--text)" },
          { label: "Best Store Today", value: best.name, color: "var(--green)" },
          { label: "Network vs Yesterday", value: "+12.4%", color: "var(--green)" },
        ].map(m => (
          <div key={m.label} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
            <div style={{ fontSize: 11.5, color: "var(--text-2)", marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: m.color, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{m.value}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Revenue Ranking — Today</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
              {["Rank", "Store", "Sales Today", "vs Yesterday", "Throughput", "Avg Ticket"].map(h => (
                <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...stores].sort((a, b) => b.salesToday - a.salesToday).map((store, i) => {
              const vsYday = ((store.salesToday - store.salesYesterday) / store.salesYesterday * 100);
              const avgTicket = store.salesToday / store.throughput;
              return (
                <tr key={store.id} style={{ borderBottom: i < stores.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-3)", fontVariantNumeric: "tabular-nums" }}>#{i + 1}</td>
                  <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{store.name} — {store.city}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>${store.salesToday.toLocaleString()}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: vsYday >= 0 ? "var(--green)" : "var(--red)", fontVariantNumeric: "tabular-nums" }}>{vsYday >= 0 ? "+" : ""}{vsYday.toFixed(1)}%</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>{store.throughput}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>${avgTicket.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
