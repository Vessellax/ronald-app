"use client";
import { useState } from "react";
import { Search, FileText, Book, Shield, Wrench, ChevronRight } from "lucide-react";

const DOCS = [
  { id: "1", title: "Opening Procedures — Standard", category: "Operations", icon: FileText, lastUpdated: "2 weeks ago", description: "Complete opening checklist procedure for all store managers. Covers temperature logs, equipment checks, and compliance items." },
  { id: "2", title: "Drive-Thru Speed Optimization Guide", category: "Operations", icon: Wrench, lastUpdated: "1 month ago", description: "Techniques to reduce average service times. Includes positioning guides, communication scripts, and headset protocols." },
  { id: "3", title: "Employee Handbook 2026", category: "HR", icon: Book, lastUpdated: "3 months ago", description: "Full employee handbook covering conduct, benefits, disciplinary procedures, and expectations." },
  { id: "4", title: "Food Safety & Compliance Manual", category: "Compliance", icon: Shield, lastUpdated: "1 month ago", description: "Health code compliance procedures, HACCP protocols, temperature logging requirements, and inspection preparation." },
  { id: "5", title: "Inventory Transfer Procedure", category: "Operations", icon: FileText, lastUpdated: "3 weeks ago", description: "Step-by-step process for initiating and confirming inventory transfers between store locations." },
  { id: "6", title: "Vendor Contact Directory", category: "Vendor", icon: Book, lastUpdated: "1 week ago", description: "Emergency contacts, account numbers, and escalation paths for all primary vendors." },
  { id: "7", title: "Labor Scheduling Best Practices", category: "Labor", icon: FileText, lastUpdated: "2 months ago", description: "Guidelines for scheduling to minimize overtime, ensure coverage during peaks, and comply with labor laws." },
  { id: "8", title: "Equipment Maintenance Schedule", category: "Operations", icon: Wrench, lastUpdated: "1 month ago", description: "Preventive maintenance schedules for all major equipment including fryers, grills, ice machines, and HVAC." },
];

const CATEGORIES = ["All", ...new Set(DOCS.map(d => d.category))];

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = DOCS.filter(d =>
    (cat === "All" || d.category === cat) &&
    (search === "" || d.title.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ padding: "22px 24px 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22, gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.025em", marginBottom: 4 }}>Knowledge Base</h1>
          <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>SOPs, training guides, vendor agreements, and compliance procedures</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 8 }}>
          <Search size={13} color="var(--text-3)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search knowledge base..." style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: "var(--text)", width: 240 }} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500, background: cat === c ? "var(--accent)" : "var(--bg-1)", color: cat === c ? "#0A0A0A" : "var(--text-2)", border: `1px solid ${cat === c ? "var(--accent)" : "var(--border)"}` }}>{c}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {filtered.map(doc => {
          const Icon = doc.icon;
          return (
            <div key={doc.id} style={{ background: "var(--bg-1)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px", cursor: "pointer", display: "flex", gap: 14 }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--bg-3)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                <Icon size={18} color="var(--text-3)" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{doc.title}</div>
                  <ChevronRight size={13} color="var(--text-3)" />
                </div>
                <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 500, marginBottom: 6 }}>{doc.category}</div>
                <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.5, marginBottom: 6 }}>{doc.description}</p>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>Updated {doc.lastUpdated}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
