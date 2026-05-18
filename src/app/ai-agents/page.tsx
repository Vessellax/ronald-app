"use client";
import { useState } from "react";
import { agents, type Agent } from "@/mocks/agents";
import { Badge } from "@/components/ui/Badge";
import { X, Activity, CheckCircle2, Zap } from "lucide-react";

function AgentCard({ agent, onSelect }: { agent: Agent; onSelect: () => void }) {
  const statusColor = agent.status === "active" ? "var(--green)" : agent.status === "idle" ? "var(--text-3)" : "var(--yellow)";
  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "18px", cursor: "pointer" }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-2)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; }}
      onClick={onSelect}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: statusColor, marginTop: 4, boxShadow: agent.status === "active" ? `0 0 8px ${statusColor}` : "none", flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{agent.name}</div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.4 }}>{agent.role}</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[
          { label: "Tasks Today", value: agent.tasksToday },
          { label: "Total Done", value: agent.tasksCompleted.toLocaleString() },
          { label: "Uptime", value: agent.uptime },
          { label: "Confidence", value: `${agent.confidence}%` },
        ].map(m => (
          <div key={m.label} style={{ background: "var(--bg-2)", borderRadius: 6, padding: "8px 10px" }}>
            <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 500, marginBottom: 2 }}>{m.label}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>{m.value}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "var(--bg-2)", borderRadius: 6, padding: "8px 10px", marginBottom: 14 }}>
        <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 500, marginBottom: 2 }}>CURRENT TASK</div>
        <div style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.4 }}>{agent.currentTask}</div>
      </div>
      {agent.pendingApprovals > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Badge variant="moderate">{agent.pendingApprovals} pending approval{agent.pendingApprovals > 1 ? "s" : ""}</Badge>
        </div>
      )}
    </div>
  );
}

function AgentDetail({ agent, onClose }: { agent: Agent; onClose: () => void }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex" }}>
      <div style={{ flex: 1, background: "rgba(0,0,0,0.5)" }} onClick={onClose} />
      <div style={{ width: 480, background: "var(--bg-1)", borderLeft: "1px solid var(--border)", overflow: "auto", animation: "slide-in-right 0.2s ease" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 8px var(--green)" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text)" }}>{agent.name}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{agent.role}</div>
          </div>
          <button onClick={onClose} style={{ color: "var(--text-3)", padding: 4 }}><X size={16} /></button>
        </div>

        <div style={{ padding: "16px 20px" }}>
          <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, marginBottom: 20 }}>{agent.description}</p>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Connected Systems</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {agent.connectedSystems.map(s => (
                <span key={s} style={{ padding: "3px 10px", background: "var(--bg-3)", border: "1px solid var(--border-2)", borderRadius: 5, fontSize: 12, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 5 }}>
                  <CheckCircle2 size={10} color="var(--green)" /> {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Recent Activity</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {agent.recentActivity.map(a => (
                <div key={a.id} style={{ padding: "10px 12px", background: "var(--bg-2)", borderRadius: 6, marginBottom: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text)" }}>{a.action}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{a.timestamp}</div>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>{a.result}</div>
                  {a.store && <div style={{ fontSize: 11, color: "var(--accent)", marginTop: 2 }}>{a.store}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AIAgentsPage() {
  const [selected, setSelected] = useState<Agent | null>(null);
  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>AI Agents</h1>
        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>6 agents active · 21 tasks today · Monitoring all 12 stores</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {agents.map(agent => (
          <AgentCard key={agent.id} agent={agent} onSelect={() => setSelected(agent)} />
        ))}
      </div>

      {selected && <AgentDetail agent={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
