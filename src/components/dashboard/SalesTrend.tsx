"use client";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { salesTrend } from "@/mocks/kpis";

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "var(--bg-3)", border: "1px solid var(--border-2)", borderRadius: 6, padding: "8px 12px" }}>
        <div style={{ fontSize: 11, color: "var(--text-2)", marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--accent)", fontVariantNumeric: "tabular-nums" }}>${payload[0].value.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

export function SalesTrend() {
  const data = salesTrend.filter(d => d.value > 0 || d.time === "12 AM");
  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", flex: 1 }}>Sales Trend</span>
        <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>$245,621</div>
        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--green)" }}>↑ 12.4% vs yesterday</span>
        <select style={{ background: "var(--bg-2)", border: "1px solid var(--border)", color: "var(--text)", borderRadius: 6, padding: "4px 8px", fontSize: 12, outline: "none" }}>
          <option>Today</option>
          <option>Yesterday</option>
          <option>This Week</option>
        </select>
      </div>
      <div style={{ padding: "16px 8px 12px" }}>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data} margin={{ top: 5, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F5A623" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-3)" }} tickLine={false} axisLine={false} interval={2} />
            <YAxis tick={{ fontSize: 10, fill: "var(--text-3)" }} tickLine={false} axisLine={false} tickFormatter={v => v === 0 ? "$0" : `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#F5A623" strokeWidth={2} fill="url(#salesGrad)" dot={false} activeDot={{ r: 4, fill: "#F5A623" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
