"use client";
import { useState } from "react";
import { MessageSquare, Mail, Phone, Building2, AlertTriangle, Send, Sparkles } from "lucide-react";

const CHANNELS = [
  { id: "sms", label: "SMS", icon: Phone, threads: [
    { id: "s1", name: "Carlos Mendez", store: "#184", preview: "Labor is at 39.6% — please send home...", time: "2m", unread: true },
    { id: "s2", name: "Tanya Davis", store: "#12", preview: "I understand, checklist will be completed...", time: "18m", unread: false },
    { id: "s3", name: "James Williams", store: "#45", preview: "Vendor confirmed 2:30 PM delivery ETA", time: "1h", unread: false },
  ]},
  { id: "email", label: "Email", icon: Mail, threads: [
    { id: "e1", name: "Weekly P&L Report", store: "System", preview: "Week ending May 17 — Net margin 18.4%", time: "3h", unread: true },
    { id: "e2", name: "Performance Food Group", store: "Vendor", preview: "RE: Delivery delay — Store #45 rescheduled", time: "4h", unread: false },
  ]},
  { id: "internal", label: "Internal", icon: MessageSquare, threads: [
    { id: "i1", name: "District Manager Team", store: "All Regions", preview: "Monthly ops review — agenda attached", time: "Yesterday", unread: true },
    { id: "i2", name: "Southeast Region", store: "Regional", preview: "Food cost spike at Store #184 — follow up", time: "2d", unread: false },
  ]},
  { id: "vendor", label: "Vendor", icon: Building2, threads: [
    { id: "v1", name: "Performance Food Group", store: "Primary Supplier", preview: "Delivery delay confirmed — Store #45", time: "25m", unread: true },
    { id: "v2", name: "US Foods", store: "Secondary Supplier", preview: "Invoice #INV-4521 available for review", time: "2d", unread: false },
  ]},
  { id: "escalations", label: "Escalations", icon: AlertTriangle, threads: [
    { id: "x1", name: "Fryer #2 Repair — Store #31", store: "Escalated", preview: "Tech dispatched. ETA 11:00 AM", time: "50m", unread: true },
  ]},
];

const MESSAGES: Record<string, { role: "in" | "out"; text: string; time: string }[]> = {
  s1: [
    { role: "out", text: "Carlos — labor is running 39.6% against 28.5% target. You need to send home 2 crew members from the current shift immediately.", time: "2m ago" },
    { role: "in", text: "Understood. I'll review the floor and send home 2 crew. Should I prioritize morning or afternoon shift?", time: "1m ago" },
    { role: "out", text: "Send home morning crew — they've been clocked in the longest. Keep afternoon team for the dinner rush.", time: "just now" },
  ],
  e1: [
    { role: "in", text: "Weekly P&L report is ready for review. Week ending May 17: Net margin 18.4% vs 19.1% target. Southeast region down 0.7%, Southwest up 0.4%. Full breakdown attached.", time: "3h ago" },
  ],
};

export default function CommunicationsPage() {
  const [activeChannel, setActiveChannel] = useState("sms");
  const [activeThread, setActiveThread] = useState("s1");
  const [input, setInput] = useState("");

  const channel = CHANNELS.find(c => c.id === activeChannel)!;
  const msgs = MESSAGES[activeThread] || [{ role: "in" as const, text: "No messages yet.", time: "—" }];

  return (
    <div style={{ height: "calc(100vh - 56px)", display: "grid", gridTemplateColumns: "180px 260px 1fr 240px", overflow: "hidden" }}>
      {/* Channel list */}
      <div style={{ background: "var(--bg-1)", borderRight: "1px solid var(--border)", padding: "16px 0" }}>
        <div style={{ padding: "0 14px 12px", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Channels</div>
        {CHANNELS.map(ch => {
          const Icon = ch.icon;
          const unread = ch.threads.some(t => t.unread);
          return (
            <button key={ch.id} onClick={() => { setActiveChannel(ch.id); setActiveThread(ch.threads[0]?.id); }} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 14px", width: "100%", color: activeChannel === ch.id ? "var(--accent)" : "var(--text-2)", background: activeChannel === ch.id ? "var(--accent-dim)" : "transparent", fontWeight: activeChannel === ch.id ? 600 : 400, fontSize: 13 }}>
              <Icon size={14} />
              <span style={{ flex: 1, textAlign: "left" }}>{ch.label}</span>
              {unread && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--red)", flexShrink: 0 }} />}
            </button>
          );
        })}
      </div>

      {/* Thread list */}
      <div style={{ background: "var(--bg-2)", borderRight: "1px solid var(--border)", overflow: "auto" }}>
        <div style={{ padding: "14px 14px 10px", fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{channel.label}</div>
        {channel.threads.map(thread => (
          <div key={thread.id} onClick={() => setActiveThread(thread.id)} style={{ padding: "10px 14px", cursor: "pointer", background: activeThread === thread.id ? "var(--bg-3)" : "transparent", borderBottom: "1px solid var(--border)" }}
            onMouseEnter={e => { if (activeThread !== thread.id) (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)"; }}
            onMouseLeave={e => { if (activeThread !== thread.id) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
              <span style={{ fontSize: 13, fontWeight: thread.unread ? 700 : 500, color: "var(--text)" }}>{thread.name}</span>
              <span style={{ fontSize: 10.5, color: "var(--text-3)" }}>{thread.time}</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--accent)", marginBottom: 2 }}>{thread.store}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{thread.preview}</div>
          </div>
        ))}
      </div>

      {/* Message area */}
      <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", background: "var(--bg-1)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{channel.threads.find(t => t.id === activeThread)?.name}</div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{channel.threads.find(t => t.id === activeThread)?.store}</div>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {msgs.map((msg, i) => (
            <div key={i} style={{ display: "flex", justifyContent: msg.role === "out" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "70%", padding: "10px 14px", borderRadius: msg.role === "out" ? "10px 10px 2px 10px" : "10px 10px 10px 2px", background: msg.role === "out" ? "var(--accent)" : "var(--bg-2)", color: msg.role === "out" ? "#0A0A0A" : "var(--text)", fontSize: 13, lineHeight: 1.5 }}>
                {msg.text}
                <div style={{ fontSize: 10.5, color: msg.role === "out" ? "rgba(10,10,10,0.5)" : "var(--text-3)", marginTop: 4 }}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", background: "var(--bg-1)", display: "flex", gap: 8 }}>
          <button style={{ padding: "7px 12px", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 7, fontSize: 12, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 5 }}>
            <Sparkles size={12} color="var(--accent)" /> Draft with AI
          </button>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." style={{ flex: 1, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 7, padding: "7px 12px", fontSize: 13, color: "var(--text)", outline: "none" }} />
          <button style={{ width: 36, height: 36, borderRadius: 7, background: "var(--accent)", display: "grid", placeItems: "center" }}>
            <Send size={14} color="#0A0A0A" />
          </button>
        </div>
      </div>

      {/* Context panel */}
      <div style={{ background: "var(--bg-1)", borderLeft: "1px solid var(--border)", padding: "16px", overflow: "auto" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>Context</div>
        <div style={{ background: "var(--bg-2)", borderRadius: 8, padding: "12px", marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 6 }}>Related Store</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>Store #184 — Miami, FL</div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>Labor: 39.6% · Health: 62</div>
        </div>
        <div style={{ background: "var(--bg-2)", borderRadius: 8, padding: "12px" }}>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 6 }}>Related Alert</div>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text)", lineHeight: 1.4 }}>Labor running 11% above target</div>
          <div style={{ fontSize: 11, color: "var(--red)", marginTop: 4 }}>Critical · 2m ago</div>
        </div>
      </div>
    </div>
  );
}
