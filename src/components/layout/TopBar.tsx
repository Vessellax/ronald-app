"use client";
import { Bell, ChevronDown, Search, Sparkles, MapPin, Store } from "lucide-react";

export function TopBar() {
  return (
    <header style={{
      gridColumn: "2",
      background: "var(--bg-1)",
      borderBottom: "1px solid var(--border)",
      display: "flex",
      alignItems: "center",
      padding: "0 20px",
      gap: 10,
      fontFamily: "var(--font-ui)",
    }}>
      {/* Region selector */}
      <Selector icon={<MapPin size={13} color="var(--text-3)" />} label="All Regions" />

      {/* Store selector */}
      <Selector icon={<Store size={13} color="var(--text-3)" />} label="All Stores (12)" />

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 360, display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-3)" }}>
        <Search size={13} />
        <input placeholder="Search anything..." style={{ flex: 1, border: "none", background: "none", outline: "none", fontSize: 12.5, color: "var(--text)" }} />
        <kbd style={{ fontFamily: "var(--font-mono)", fontSize: 10, background: "var(--bg-3)", border: "1px solid var(--border-2)", padding: "1px 5px", borderRadius: 4, color: "var(--text-2)" }}>⌘K</kbd>
      </div>

      <div style={{ flex: 1 }} />

      {/* Ask Ronald */}
      <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 16px", background: "var(--accent)", borderRadius: 8, color: "#0A0A0A", fontSize: 13, fontWeight: 600, letterSpacing: "-0.01em", boxShadow: "0 0 0 1px rgba(245,166,35,0.3), 0 2px 8px rgba(245,166,35,0.2)" }}
        onMouseEnter={e => (e.currentTarget.style.background = "#f0a020")}
        onMouseLeave={e => (e.currentTarget.style.background = "var(--accent)")}
      >
        <Sparkles size={14} />
        Ask Ronald
      </button>

      {/* Bell */}
      <button style={{ width: 36, height: 36, display: "grid", placeItems: "center", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-2)", position: "relative" }}>
        <Bell size={15} />
        <span style={{ position: "absolute", top: -4, right: -4, background: "var(--red)", color: "#fff", fontFamily: "var(--font-mono)", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 9, border: "2px solid var(--bg-1)", minWidth: 16, textAlign: "center" }}>7</span>
      </button>

      {/* Profile */}
      <button style={{ display: "flex", alignItems: "center", gap: 9, padding: "4px 12px 4px 5px", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), #c07a10)", display: "grid", placeItems: "center", color: "#0A0A0A", fontWeight: 700, fontSize: 11 }}>AJ</div>
        <div style={{ textAlign: "left", lineHeight: 1.25 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>Alex Johnson</div>
          <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>Operations Director</div>
        </div>
        <ChevronDown size={12} color="var(--text-3)" />
      </button>
    </header>
  );
}

function Selector({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 11px", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap" }}>
      {icon}
      <span>{label}</span>
      <ChevronDown size={12} color="var(--text-3)" style={{ marginLeft: 2 }} />
    </button>
  );
}
