"use client";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, AlertCircle, Clock, Circle, Settings, Link as LinkIcon } from "lucide-react";

interface Integration {
  name: string;
  category: string;
  status: "connected" | "error" | "pending" | "disconnected";
  lastSync?: string;
  stores?: number;
  uptime?: string;
  description: string;
}

const integrations: Integration[] = [
  { name: "Toast POS", category: "POS", status: "connected", lastSync: "2m ago", stores: 12, uptime: "99.8%", description: "Real-time sales, orders, and menu data" },
  { name: "Square POS", category: "POS", status: "disconnected", description: "Alternative POS integration" },
  { name: "7shifts", category: "Scheduling", status: "connected", lastSync: "5m ago", stores: 12, uptime: "99.5%", description: "Staff scheduling, time tracking, labor management" },
  { name: "ADP Workforce", category: "Payroll", status: "connected", lastSync: "1h ago", stores: 12, uptime: "99.9%", description: "Payroll processing, HR records, compliance" },
  { name: "Performance Food Group", category: "Inventory", status: "error", description: "Primary food distributor — delivery scheduling" },
  { name: "Restaurant365", category: "Inventory", status: "connected", lastSync: "15m ago", stores: 12, uptime: "98.2%", description: "Inventory management, waste tracking, food cost" },
  { name: "QuickBooks Online", category: "Accounting", status: "connected", lastSync: "1h ago", stores: 12, uptime: "99.7%", description: "P&L, accounts payable, financial reporting" },
  { name: "DoorDash", category: "Delivery", status: "connected", lastSync: "3m ago", stores: 8, uptime: "99.1%", description: "Delivery orders, ratings, and payout reconciliation" },
  { name: "Uber Eats", category: "Delivery", status: "connected", lastSync: "4m ago", stores: 8, uptime: "98.8%", description: "Delivery platform, menu sync, and payout data" },
  { name: "Grubhub", category: "Delivery", status: "pending", description: "Pending setup — API credentials required" },
  { name: "Google Business", category: "Reputation", status: "connected", lastSync: "10m ago", stores: 12, uptime: "100%", description: "Reviews, ratings, business profile management" },
  { name: "Yelp", category: "Reputation", status: "connected", lastSync: "20m ago", stores: 12, uptime: "99.6%", description: "Review monitoring and response management" },
  { name: "Zenput", category: "Operations", status: "connected", lastSync: "8m ago", stores: 12, uptime: "98.9%", description: "Digital checklists, food safety, compliance audits" },
  { name: "Twilio", category: "Communication", status: "connected", lastSync: "1m ago", stores: 12, uptime: "100%", description: "SMS notifications and alerts to managers" },
  { name: "Slack", category: "Communication", status: "connected", lastSync: "2m ago", stores: 12, uptime: "100%", description: "Team messaging and escalation routing" },
];

const STATUS_CONFIG = {
  connected: { icon: CheckCircle2, color: "var(--green)", label: "Connected", variant: "good" as const },
  error: { icon: AlertCircle, color: "var(--red)", label: "Error", variant: "critical" as const },
  pending: { icon: Clock, color: "var(--yellow)", label: "Pending", variant: "moderate" as const },
  disconnected: { icon: Circle, color: "var(--text-3)", label: "Not Connected", variant: "neutral" as const },
};

const categories = [...new Set(integrations.map(i => i.category))];

export default function IntegrationsPage() {
  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Integrations</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{integrations.filter(i => i.status === "connected").length} of {integrations.length} integrations connected</div>
      </div>

      {categories.map(cat => (
        <div key={cat} style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {integrations.filter(i => i.category === cat).map(integration => {
              const s = STATUS_CONFIG[integration.status];
              const Icon = s.icon;
              return (
                <div key={integration.name} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg-3)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <LinkIcon size={16} color="var(--text-3)" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{integration.name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Icon size={11} color={s.color} />
                        <span style={{ fontSize: 11.5, color: s.color, fontWeight: 500 }}>{s.label}</span>
                        {integration.lastSync && <span style={{ fontSize: 11, color: "var(--text-3)" }}>· {integration.lastSync}</span>}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.5, marginBottom: 12 }}>{integration.description}</p>
                  {integration.stores && (
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 12 }}>
                      {integration.stores} stores · {integration.uptime} uptime
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 6 }}>
                    {integration.status === "connected" && (
                      <button style={{ padding: "5px 12px", background: "var(--bg-3)", color: "var(--text-2)", borderRadius: 5, fontSize: 11.5, fontWeight: 500, border: "1px solid var(--border-2)", display: "flex", alignItems: "center", gap: 4 }}>
                        <Settings size={11} /> Configure
                      </button>
                    )}
                    {integration.status === "disconnected" || integration.status === "pending" ? (
                      <button style={{ padding: "5px 12px", background: "var(--accent)", color: "#0A0A0A", borderRadius: 5, fontSize: 11.5, fontWeight: 600 }}>Connect</button>
                    ) : null}
                    {integration.status === "error" && (
                      <button style={{ padding: "5px 12px", background: "rgba(239,68,68,0.12)", color: "var(--red)", borderRadius: 5, fontSize: 11.5, fontWeight: 600, border: "1px solid rgba(239,68,68,0.2)" }}>Reconnect</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
