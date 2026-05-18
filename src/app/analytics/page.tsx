"use client";
import { useState } from "react";
import { stores } from "@/mocks/stores";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const TABS = ["Executive", "Labor", "Inventory", "Financial", "Operational", "Forecasting"];

const weeklyRevenue = [
  { day: "Mon", value: 198400 }, { day: "Tue", value: 212800 }, { day: "Wed", value: 224600 },
  { day: "Thu", value: 238200 }, { day: "Fri", value: 298600 }, { day: "Sat", value: 312400 }, { day: "Sun", value: 245621 },
];

const laborTrend = [
  { week: "W1", target: 28.5, actual: 30.2 }, { week: "W2", target: 28.5, actual: 29.8 },
  { week: "W3", target: 28.5, actual: 28.9 }, { week: "W4", target: 28.5, actual: 30.6 },
  { week: "W5", target: 28.5, actual: 29.1 }, { week: "W6", target: 28.5, actual: 28.6 },
];

const darkTooltipStyle = { background: "var(--bg-3)", border: "1px solid var(--border-2)", borderRadius: 6, color: "var(--text)", fontSize: 12 };

export default function AnalyticsPage() {
  const [tab, setTab] = useState("Executive");

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Analytics</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Performance intelligence across all stores and regions</div>
      </div>

      {/* Sub-nav */}
      <div style={{ display: "flex", gap: 2, marginBottom: 24, background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 8, padding: 4, width: "fit-content" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500, color: tab === t ? "var(--text)" : "var(--text-3)", background: tab === t ? "var(--bg-3)" : "transparent" }}>{t}</button>
        ))}
      </div>

      {tab === "Executive" && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
          <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 16 }}>Weekly Revenue — All Stores</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyRevenue}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F5A623" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--text-3)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-3)" }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip contentStyle={darkTooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, "Revenue"]} />
                <Area type="monotone" dataKey="value" stroke="#F5A623" strokeWidth={2} fill="url(#revGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 16 }}>Store Rankings</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {stores.sort((a, b) => b.salesToday - a.salesToday).slice(0, 6).map((store, i) => (
                <div key={store.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-3)", width: 16 }}>#{i + 1}</span>
                  <span style={{ fontSize: 12.5, flex: 1, color: "var(--text)" }}>{store.name} — {store.city}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)", fontVariantNumeric: "tabular-nums" }}>${store.salesToday.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "Labor" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 16 }}>Labor % vs Target — 6 Weeks</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={laborTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--text-3)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-3)" }} tickLine={false} axisLine={false} domain={[26, 33]} />
                <Tooltip contentStyle={darkTooltipStyle} formatter={(v) => [`${v}%`]} />
                <Line type="monotone" dataKey="actual" stroke="#EF4444" strokeWidth={2} dot={{ r: 3, fill: "#EF4444" }} name="Actual" />
                <Line type="monotone" dataKey="target" stroke="#22C55E" strokeWidth={1.5} strokeDasharray="4 2" dot={false} name="Target" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 16 }}>Labor % by Store — Today</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stores.slice(0, 8).map(s => ({ name: s.name.replace("Store ", "#"), value: s.laborPct, target: s.laborTarget }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--text-3)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-3)" }} tickLine={false} axisLine={false} domain={[20, 45]} />
                <Tooltip contentStyle={darkTooltipStyle} formatter={(v) => [`${v}%`]} />
                <Bar dataKey="value" fill="#3B82F6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {(tab === "Inventory" || tab === "Financial" || tab === "Operational" || tab === "Forecasting") && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px", minHeight: 240 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 8 }}>{tab} Chart {i}</div>
              <div style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.6 }}>
                Live {tab.toLowerCase()} analytics will appear here once connected to {tab === "Inventory" ? "inventory systems" : tab === "Financial" ? "QuickBooks / Toast Reporting" : tab === "Operational" ? "POS + camera integrations" : "AI forecasting engine"}.
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
