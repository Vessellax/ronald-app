"use client";
interface BadgeProps {
  children: React.ReactNode;
  variant?: "critical" | "high" | "moderate" | "info" | "good" | "accent" | "neutral";
  size?: "sm" | "md";
}

const VARIANTS = {
  critical: { bg: "rgba(239,68,68,0.15)", color: "#EF4444", border: "rgba(239,68,68,0.25)" },
  high: { bg: "rgba(249,115,22,0.15)", color: "#F97316", border: "rgba(249,115,22,0.25)" },
  moderate: { bg: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "rgba(245,158,11,0.25)" },
  info: { bg: "rgba(59,130,246,0.15)", color: "#3B82F6", border: "rgba(59,130,246,0.25)" },
  good: { bg: "rgba(34,197,94,0.15)", color: "#22C55E", border: "rgba(34,197,94,0.25)" },
  accent: { bg: "rgba(245,166,35,0.15)", color: "#F5A623", border: "rgba(245,166,35,0.25)" },
  neutral: { bg: "rgba(255,255,255,0.06)", color: "#888", border: "rgba(255,255,255,0.1)" },
};

export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  const v = VARIANTS[variant];
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      padding: size === "sm" ? "2px 7px" : "3px 10px",
      borderRadius: 4,
      background: v.bg,
      color: v.color,
      border: `1px solid ${v.border}`,
      fontFamily: "var(--font-ui)",
      fontSize: size === "sm" ? 11 : 12,
      fontWeight: 600,
      letterSpacing: "0.01em",
      whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

export function SeverityDot({ severity }: { severity: "critical" | "high" | "moderate" | "info" | "good" }) {
  const colors = { critical: "#EF4444", high: "#F97316", moderate: "#F59E0B", info: "#3B82F6", good: "#22C55E" };
  return (
    <span style={{ width: 7, height: 7, borderRadius: "50%", background: colors[severity], flexShrink: 0, display: "inline-block" }} />
  );
}
