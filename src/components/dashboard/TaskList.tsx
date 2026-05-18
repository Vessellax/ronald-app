"use client";
import { tasks } from "@/mocks/tasks";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const PRIORITY_VARIANT: Record<string, "critical" | "high" | "moderate" | "info" | "good" | "accent" | "neutral"> = {
  critical: "critical",
  high: "high",
  medium: "moderate",
  low: "neutral",
};

export function TaskList() {
  const pending = tasks.filter(t => t.status === "pending").slice(0, 4);
  return (
    <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", flex: 1 }}>My Tasks</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--text-2)", marginRight: 8 }}>{tasks.filter(t => t.status === "pending").length}</span>
        <Link href="/tasks" style={{ fontSize: 11.5, color: "var(--accent)", display: "flex", alignItems: "center", gap: 3, fontWeight: 500 }}>
          View all <ArrowRight size={11} />
        </Link>
      </div>
      {pending.map((task) => (
        <div key={task.id} style={{ padding: "9px 14px", borderBottom: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: 8 }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-2)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <div style={{ width: 14, height: 14, borderRadius: 3, border: "1.5px solid var(--border-2)", marginTop: 1, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text)", lineHeight: 1.3, marginBottom: 3 }}>{task.title}</div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <Badge variant={PRIORITY_VARIANT[task.priority] || "neutral"}>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority</Badge>
              <span style={{ fontSize: 10.5, color: "var(--text-3)" }}>Due in {task.dueIn}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
