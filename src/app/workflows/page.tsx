"use client";
import { useState, useCallback } from "react";
import { ReactFlow, Node, Edge, addEdge, Connection, useNodesState, useEdgesState, Background, Controls, MiniMap, BackgroundVariant } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { GitBranch, Plus, Play, Zap, ArrowRight, BarChart2, MessageSquare } from "lucide-react";

const TEMPLATES = [
  { id: "inventory", label: "Inventory Shortage Response", icon: BarChart2 },
  { id: "labor", label: "Labor Overage Alert", icon: Zap },
  { id: "checklist", label: "Missed Checklist Escalation", icon: GitBranch },
  { id: "review", label: "Negative Review Response", icon: MessageSquare },
];

const initialNodes: Node[] = [
  { id: "1", type: "default", position: { x: 100, y: 200 }, data: { label: "🔴 Trigger: Inventory shortage detected" }, style: { background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 220 } },
  { id: "2", type: "default", position: { x: 380, y: 120 }, data: { label: "🔔 Action: Notify store manager" }, style: { background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
  { id: "3", type: "default", position: { x: 380, y: 260 }, data: { label: "📦 Action: Check nearby stores" }, style: { background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
  { id: "4", type: "default", position: { x: 640, y: 120 }, data: { label: "✅ Condition: Transfer available?" }, style: { background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
  { id: "5", type: "default", position: { x: 900, y: 60 }, data: { label: "📋 Action: Create approval task" }, style: { background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
  { id: "6", type: "default", position: { x: 900, y: 200 }, data: { label: "📨 Action: Message supplier" }, style: { background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
  { id: "7", type: "default", position: { x: 1160, y: 130 }, data: { label: "📊 Update: Dashboard alert" }, style: { background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", color: "#F0F0F0", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 600, width: 200 } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true, style: { stroke: "#F5A623", strokeWidth: 1.5 } },
  { id: "e1-3", source: "1", target: "3", animated: true, style: { stroke: "#F5A623", strokeWidth: 1.5 } },
  { id: "e2-4", source: "2", target: "4", style: { stroke: "#555", strokeWidth: 1.5 } },
  { id: "e4-5", source: "4", target: "5", label: "Yes", style: { stroke: "#22C55E", strokeWidth: 1.5 } },
  { id: "e4-6", source: "4", target: "6", label: "No", style: { stroke: "#EF4444", strokeWidth: 1.5 } },
  { id: "e5-7", source: "5", target: "7", style: { stroke: "#555", strokeWidth: 1.5 } },
  { id: "e6-7", source: "6", target: "7", style: { stroke: "#555", strokeWidth: 1.5 } },
];

export default function WorkflowsPage() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [activeTemplate, setActiveTemplate] = useState("inventory");

  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  return (
    <div style={{ height: "calc(100vh - 56px)", display: "grid", gridTemplateColumns: "220px 1fr", overflow: "hidden" }}>
      {/* Template panel */}
      <div style={{ background: "var(--bg-1)", borderRight: "1px solid var(--border)", padding: "16px 0", overflow: "auto" }}>
        <div style={{ padding: "0 14px 12px", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Templates</div>
        {TEMPLATES.map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setActiveTemplate(t.id)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 14px", width: "100%", color: activeTemplate === t.id ? "var(--accent)" : "var(--text-2)", background: activeTemplate === t.id ? "var(--accent-dim)" : "transparent", fontWeight: activeTemplate === t.id ? 600 : 400, fontSize: 12.5, textAlign: "left" }}>
              <Icon size={14} />
              {t.label}
            </button>
          );
        })}
        <div style={{ height: 1, background: "var(--border)", margin: "12px 14px" }} />
        <div style={{ padding: "0 14px 12px", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Add Node</div>
        {[{ label: "Trigger", color: "var(--red)" }, { label: "Action", color: "var(--blue)" }, { label: "Condition", color: "var(--yellow)" }].map(n => (
          <button key={n.label} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 14px", width: "100%", fontSize: 12, color: "var(--text-2)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: n.color }} />
            {n.label} Node
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div style={{ position: "relative", background: "#0A0A0A" }}>
        <div style={{ position: "absolute", top: 12, left: 12, zIndex: 10, display: "flex", gap: 8 }}>
          <button style={{ padding: "7px 14px", background: "var(--accent)", color: "#0A0A0A", borderRadius: 7, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
            <Play size={12} /> Run Workflow
          </button>
          <button style={{ padding: "7px 12px", background: "var(--bg-2)", border: "1px solid var(--border)", color: "var(--text-2)", borderRadius: 7, fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 5 }}>
            <Plus size={12} /> Add Node
          </button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          style={{ background: "#0A0A0A" }}
        >
          <Background color="#1E1E1E" gap={20} variant={BackgroundVariant.Dots} />
          <Controls style={{ background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8 }} />
          <MiniMap style={{ background: "var(--bg-2)", border: "1px solid var(--border)" }} nodeColor="#333" maskColor="rgba(0,0,0,0.8)" />
        </ReactFlow>
      </div>
    </div>
  );
}
