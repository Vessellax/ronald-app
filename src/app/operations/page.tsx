"use client";
import { stores } from "@/mocks/stores";
import { HealthBadge } from "@/components/ui/HealthScore";
import { ClipboardCheck, Clock, AlertTriangle } from "lucide-react";

export default function OperationsPage() {
  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Operations</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Real-time operational status across all 12 locations</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Avg Drive-Thru Time", value: "2:47", target: "2:30", icon: Clock, color: "var(--yellow)" },
          { label: "Checklist Completion", value: "91%", target: "100%", icon: ClipboardCheck, color: "var(--green)" },
          { label: "Active Alerts", value: "7", target: "0", icon: AlertTriangle, color: "var(--red)" },
        ].map(m => {
          const Icon = m.icon;
          return (
            <div key={m.label} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <Icon size={14} color={m.color} />
                <span style={{ fontSize: 11.5, color: "var(--text-2)" }}>{m.label}</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.03em" }}>{m.value}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>Target: {m.target}</div>
            </div>
          );
        })}
      </div>

      <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Operational Status by Store</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
              {["Store", "Drive-Thru", "Order Accuracy", "Checklist", "Health"].map(h => (
                <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stores.map((store, i) => (
              <tr key={store.id} style={{ borderBottom: i < stores.length - 1 ? "1px solid var(--border)" : "none" }}>
                <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{store.name} — {store.city}</td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.driveThruTime > 3 ? "var(--red)" : store.driveThruTime > 2.5 ? "var(--yellow)" : "var(--green)", fontVariantNumeric: "tabular-nums" }}>{store.driveThruTime} min</td>
                <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: store.orderAccuracy >= 96 ? "var(--green)" : "var(--yellow)", fontVariantNumeric: "tabular-nums" }}>{store.orderAccuracy}%</td>
                <td style={{ padding: "10px 16px" }}><span style={{ fontSize: 12, color: Math.random() > 0.2 ? "var(--green)" : "var(--red)", fontWeight: 600 }}>{Math.random() > 0.2 ? "Complete" : "Incomplete"}</span></td>
                <td style={{ padding: "10px 16px" }}><HealthBadge score={store.healthScore} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
