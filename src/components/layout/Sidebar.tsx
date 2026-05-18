"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Store, Settings2, Users, Package, TrendingUp,
  Bot, GitBranch, MessageSquare, Bell, CheckSquare, BarChart3,
  Plug, BookOpen, Settings, ChevronLeft, Zap
} from "lucide-react";

const NAV = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/stores", label: "Stores", icon: Store },
  { href: "/operations", label: "Operations", icon: Settings2 },
  { href: "/labor", label: "Labor", icon: Users },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/sales", label: "Sales", icon: TrendingUp },
  null,
  { href: "/ai-agents", label: "AI Agents", icon: Bot },
  { href: "/workflows", label: "Workflows", icon: GitBranch },
  { href: "/communications", label: "Communications", icon: MessageSquare },
  null,
  { href: "/alerts", label: "Alerts", icon: Bell, badge: 7, badgeColor: "red" },
  { href: "/tasks", label: "Tasks", icon: CheckSquare, badge: 12, badgeColor: "accent" },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  null,
  { href: "/integrations", label: "Integrations", icon: Plug },
  { href: "/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { href: "/admin", label: "Admin Settings", icon: Settings },
];

export function Sidebar() {
  const path = usePathname();

  return (
    <aside style={{
      gridRow: "1 / 3",
      background: "var(--bg-1)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      fontFamily: "var(--font-ui)",
    }}>
      {/* Logo */}
      <div style={{ padding: "16px 16px 12px", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border)" }}>
        <div style={{
          width: 32, height: 32,
          background: "var(--accent)",
          borderRadius: 8,
          display: "grid", placeItems: "center",
          flexShrink: 0,
        }}>
          <span style={{ fontWeight: 800, fontSize: 16, color: "#0A0A0A", letterSpacing: "-0.05em", fontFamily: "var(--font-ui)" }}>R</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text)", letterSpacing: "-0.02em" }}>RONALD</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "8px 10px" }}>
        {NAV.map((item, i) => {
          if (item === null) return <div key={`sep-${i}`} style={{ height: 1, background: "var(--border)", margin: "6px 2px" }} />;
          const Icon = item.icon;
          const active = path === item.href || (item.href !== "/" && path.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 7, marginBottom: 1, color: active ? "#0A0A0A" : "var(--text-2)", background: active ? "var(--accent)" : "transparent", fontWeight: active ? 600 : 500, fontSize: 13, transition: "background 0.1s, color 0.1s", textDecoration: "none", position: "relative" }}
              onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLAnchorElement).style.background = "var(--bg-3)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text)"; } }}
              onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-2)"; } }}
            >
              <Icon size={15} style={{ flexShrink: 0, opacity: active ? 1 : 0.7 }} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700,
                  background: active ? "rgba(0,0,0,0.2)" : item.badgeColor === "red" ? "var(--red)" : "var(--accent)",
                  color: active ? "#0A0A0A" : item.badgeColor === "red" ? "#fff" : "#0A0A0A",
                  padding: "1px 6px", borderRadius: 9,
                }}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ borderTop: "1px solid var(--border)", padding: "10px" }}>
        <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", color: "var(--text-3)", fontSize: 12, borderRadius: 6, width: "100%", marginBottom: 8 }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-3)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text-3)"; }}
        >
          <ChevronLeft size={13} />
          <span>Collapse</span>
        </button>
        <div style={{ background: "var(--bg-2)", border: "1px solid var(--border-2)", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}>
            <Zap size={14} color="#0A0A0A" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.01em" }}>Ronald AI</div>
            <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--green)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 1 }}>● Always on duty</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
