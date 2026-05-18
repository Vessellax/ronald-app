"use client";
import { useState, use } from "react";
import { getStore, stores } from "@/mocks/stores";
import { alerts } from "@/mocks/alerts";
import { HealthScore } from "@/components/ui/HealthScore";
import { Badge } from "@/components/ui/Badge";
import { ArrowLeft, MapPin, User, Clock } from "lucide-react";
import Link from "next/link";

const TABS = ["Overview", "Financial", "Labor", "Inventory", "Operations", "AI Summary"];

export default function StoreDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [tab, setTab] = useState("Overview");
  const { id } = use(params);
  const store = getStore(id) || stores[0];
  const storeAlerts = alerts.filter(a => a.storeId === store.id || a.storeId === "all");

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      {/* Back link */}
      <Link href="/stores" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-3)", marginBottom: 16, fontWeight: 500 }}>
        <ArrowLeft size={13} /> All Stores
      </Link>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 20, padding: "18px 20px", background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em" }}>{store.name}</h1>
            <Badge variant={store.status === "open" ? "good" : "neutral"}>{store.status}</Badge>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <span style={{ fontSize: 12, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 5 }}><MapPin size={11} />{store.city}, {store.state} · {store.region}</span>
            <span style={{ fontSize: 12, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 5 }}><User size={11} />{store.manager}</span>
            <span style={{ fontSize: 12, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 5 }}><Clock size={11} />Opened {store.openedAt} · Sync {store.lastSync}</span>
          </div>
        </div>
        <HealthScore score={store.healthScore} size={52} />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, marginBottom: 20, background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 8, padding: 4, width: "fit-content" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500, color: tab === t ? "var(--text)" : "var(--text-3)", background: tab === t ? "var(--bg-3)" : "transparent", transition: "all 0.1s" }}>{t}</button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "Overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "Sales Today", value: `$${store.salesToday.toLocaleString()}`, color: "var(--accent)" },
            { label: "Labor %", value: `${store.laborPct}%`, color: store.laborPct > store.laborTarget ? "var(--red)" : "var(--green)", sub: `Target: ${store.laborTarget}%` },
            { label: "Food Cost %", value: `${store.foodCostPct}%`, color: store.foodCostPct > store.foodCostTarget ? "var(--yellow)" : "var(--green)", sub: `Target: ${store.foodCostTarget}%` },
            { label: "Throughput", value: store.throughput, color: "var(--text)" },
            { label: "Drive-Thru Avg", value: `${store.driveThruTime} min`, color: store.driveThruTime > 3 ? "var(--red)" : "var(--green)" },
            { label: "Order Accuracy", value: `${store.orderAccuracy}%`, color: store.orderAccuracy >= 96 ? "var(--green)" : "var(--yellow)" },
          ].map(kpi => (
            <div key={kpi.label} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
              <div style={{ fontSize: 11.5, color: "var(--text-2)", marginBottom: 6 }}>{kpi.label}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: kpi.color as string, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{kpi.value}</div>
              {kpi.sub && <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{kpi.sub}</div>}
            </div>
          ))}
        </div>
      )}

      {tab === "AI Summary" && (
        <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "20px 24px", maxWidth: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--accent)", display: "grid", placeItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#0A0A0A" }}>R</span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Ronald AI Summary — {store.name}</span>
            <span style={{ fontSize: 11, color: "var(--text-3)", marginLeft: "auto" }}>Generated just now</span>
          </div>
          <div style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.7 }}>
            <p style={{ marginBottom: 12 }}><strong style={{ color: "var(--text)" }}>Today's Performance:</strong> {store.name} has generated ${store.salesToday.toLocaleString()} in sales today, {store.salesToday > store.salesYesterday ? "outpacing" : "trailing"} yesterday's ${store.salesYesterday.toLocaleString()}. Throughput is at {store.throughput} orders.</p>
            <p style={{ marginBottom: 12 }}><strong style={{ color: "var(--text)" }}>Labor Status:</strong> Labor is currently at {store.laborPct}% vs the {store.laborTarget}% target. {store.laborPct > store.laborTarget ? `⚠️ This is ${(store.laborPct - store.laborTarget).toFixed(1)}% above target — immediate attention recommended.` : "Within acceptable range."}</p>
            <p style={{ marginBottom: 12 }}><strong style={{ color: "var(--text)" }}>Food Cost:</strong> Food cost is at {store.foodCostPct}% against a {store.foodCostTarget}% target. {store.foodCostPct > store.foodCostTarget ? "Review prep levels and waste logs." : "Performing well."}</p>
            <p style={{ marginBottom: 12 }}><strong style={{ color: "var(--text)" }}>What Needs Attention:</strong> {storeAlerts.length > 0 ? storeAlerts[0].title : "No outstanding alerts. Store is operating normally."}</p>
            <p><strong style={{ color: "var(--text)" }}>Tomorrow's Forecast:</strong> Based on historical patterns, expect similar volume. Weather data suggests no significant demand changes. Recommend ensuring full staffing coverage for opening shift.</p>
          </div>
        </div>
      )}

      {(tab === "Financial" || tab === "Labor" || tab === "Inventory" || tab === "Operations") && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px", minHeight: 120 }}>
              <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{tab} Metric {i}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text)" }}>—</div>
              <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 6 }}>Live data would appear here with real integrations</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
