"use client";
import { stores } from "@/mocks/stores";
import { Badge } from "@/components/ui/Badge";
import { AlertTriangle } from "lucide-react";

const INVENTORY_ITEMS = [
  { id: "i1", item: "Chicken (Fresh)", storeId: "23", store: "Store #23 — Clearwater, FL", qty: 18, unit: "pieces", status: "critical" as const, daysLeft: 0.4, reorderPoint: 50 },
  { id: "i2", item: "Fries (Frozen)", storeId: "31", store: "Store #31 — Dallas, TX", qty: 2, unit: "bags", status: "critical" as const, daysLeft: 0.5, reorderPoint: 10 },
  { id: "i3", item: "Hamburger Buns", storeId: "12", store: "Store #12 — Atlanta, GA", qty: 15, unit: "packages", status: "high" as const, daysLeft: 1.2, reorderPoint: 30 },
  { id: "i4", item: "Fry Oil", storeId: "45", store: "Store #45 — Tampa, FL", qty: 3, unit: "jugs", status: "moderate" as const, daysLeft: 2.1, reorderPoint: 5 },
  { id: "i5", item: "Paper Goods (Bags)", storeId: "45", store: "Store #45 — Tampa, FL", qty: 24, unit: "packs", status: "moderate" as const, daysLeft: 2.8, reorderPoint: 40 },
  { id: "i6", item: "Beef Patties (Fresh)", storeId: "184", store: "Store #184 — Miami, FL", qty: 68, unit: "patties", status: "info" as const, daysLeft: 4.2, reorderPoint: 50 },
];

const BADGE_MAP = { critical: "critical" as const, high: "high" as const, moderate: "moderate" as const, info: "info" as const };

export default function InventoryPage() {
  const criticalCount = INVENTORY_ITEMS.filter(i => i.status === "critical").length;
  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Inventory</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Real-time stock levels and reorder intelligence</div>
      </div>

      {criticalCount > 0 && (
        <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10, padding: "14px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <AlertTriangle size={16} color="var(--red)" />
          <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)" }}>{criticalCount} items at critical stock levels</span>
          <span style={{ fontSize: 12.5, color: "var(--text-2)" }}>— Immediate action required to prevent stockouts</span>
        </div>
      )}

      <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Inventory Alerts</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
              {["Item", "Store", "Current Stock", "Days Remaining", "Reorder Point", "Status", "Action"].map(h => (
                <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVENTORY_ITEMS.map((item, i) => (
              <tr key={item.id} style={{ borderBottom: i < INVENTORY_ITEMS.length - 1 ? "1px solid var(--border)" : "none" }}>
                <td style={{ padding: "11px 16px", fontSize: 13.5, fontWeight: 600, color: "var(--text)" }}>{item.item}</td>
                <td style={{ padding: "11px 16px", fontSize: 12.5, color: "var(--text-2)" }}>{item.store}</td>
                <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: item.status === "critical" ? "var(--red)" : item.status === "high" ? "var(--orange)" : "var(--text)", fontVariantNumeric: "tabular-nums" }}>{item.qty} {item.unit}</td>
                <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: item.daysLeft < 1 ? "var(--red)" : item.daysLeft < 2 ? "var(--yellow)" : "var(--text)", fontVariantNumeric: "tabular-nums" }}>{item.daysLeft < 1 ? `${Math.round(item.daysLeft * 24)}h` : `${item.daysLeft.toFixed(1)}d`}</td>
                <td style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-3)", fontVariantNumeric: "tabular-nums" }}>{item.reorderPoint} {item.unit}</td>
                <td style={{ padding: "11px 16px" }}><Badge variant={BADGE_MAP[item.status]}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Badge></td>
                <td style={{ padding: "11px 16px" }}>
                  <button style={{ padding: "5px 12px", background: "var(--accent)", color: "#0A0A0A", borderRadius: 5, fontSize: 11.5, fontWeight: 600 }}>Request Transfer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
