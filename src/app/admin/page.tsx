"use client";
import { useState } from "react";
import { Users, Store, Bot, Bell, Shield } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const SECTIONS = ["Users & Permissions", "Store Configuration", "AI Agent Settings", "Notification Rules", "Security"];

const USERS = [
  { name: "Alex Johnson", email: "alex@ronaldops.com", role: "Operations Director", access: "All Stores", status: "active" },
  { name: "Rachael Kim", email: "rachael@ronaldops.com", role: "District Manager", access: "Southeast Region", status: "active" },
  { name: "Carlos Mendez", email: "carlos@store184.com", role: "Store Manager", access: "Store #184", status: "active" },
  { name: "Maria Santos", email: "maria@store22.com", role: "Store Manager", access: "Store #22", status: "active" },
  { name: "Robert Davis", email: "robert@ronaldops.com", role: "Finance Team", access: "Read-only", status: "inactive" },
];

const SECTION_ICONS = { "Users & Permissions": Users, "Store Configuration": Store, "AI Agent Settings": Bot, "Notification Rules": Bell, "Security": Shield };

export default function AdminPage() {
  const [section, setSection] = useState("Users & Permissions");

  return (
    <div style={{ padding: "22px 24px 40px", display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
      {/* Sidebar nav */}
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: 16 }}>Admin</h1>
        <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
          {SECTIONS.map(s => {
            const Icon = SECTION_ICONS[s as keyof typeof SECTION_ICONS];
            return (
              <button key={s} onClick={() => setSection(s)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 14px", width: "100%", color: section === s ? "var(--accent)" : "var(--text-2)", background: section === s ? "var(--accent-dim)" : "transparent", fontWeight: section === s ? 600 : 400, fontSize: 13, borderBottom: "1px solid var(--border)", textAlign: "left" }}>
                <Icon size={14} />
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div>
        {section === "Users & Permissions" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>Users & Permissions</h2>
                <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{USERS.length} team members</div>
              </div>
              <button style={{ padding: "8px 16px", background: "var(--accent)", color: "#0A0A0A", borderRadius: 7, fontSize: 13, fontWeight: 600 }}>+ Invite User</button>
            </div>
            <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
                    {["Name", "Role", "Access", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "9px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {USERS.map((user, i) => (
                    <tr key={user.email} style={{ borderBottom: i < USERS.length - 1 ? "1px solid var(--border)" : "none" }}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{user.name}</div>
                        <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{user.email}</div>
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-2)" }}>{user.role}</td>
                      <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-2)" }}>{user.access}</td>
                      <td style={{ padding: "12px 16px" }}><Badge variant={user.status === "active" ? "good" : "neutral"}>{user.status}</Badge></td>
                      <td style={{ padding: "12px 16px" }}>
                        <button style={{ padding: "4px 10px", background: "var(--bg-3)", border: "1px solid var(--border-2)", borderRadius: 5, fontSize: 12, color: "var(--text-2)" }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {section !== "Users & Permissions" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>{section}</h2>
            <div style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "24px", color: "var(--text-3)", fontSize: 13 }}>
              {section} configuration panel — connect your live data sources to unlock full settings management.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
