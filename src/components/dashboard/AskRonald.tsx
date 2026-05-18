"use client";
import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

const RESPONSES: Record<string, string> = {
  default: "I'm analyzing your operational data. Could you be more specific? Try asking about a store, metric, or issue.",
  stockout: "Stores at risk of stockouts in the next 24 hours:\n\n• Store #23 — Chicken (18 pieces left)\n• Store #31 — Fries (2 bags left)\n• Store #12 — Buns (15 packages left)\n\nI recommend initiating transfers now.",
  labor: "Labor summary for today:\n\n• Store #184 is 11% above target (critical)\n• Store #45 is trending 2.8% above target\n• 8 of 12 stores are within target range\n\nEstimated labor cost overage: ~$840 today.",
  sales: "Sales performance today:\n\n• Total: $245,621 (+12.4% vs yesterday)\n• Best: Store #39 — $28,960\n• Lowest: Store #17 — $12,890\n• Southeast region up 14.2% overall",
  underperform: "Underperforming stores right now:\n\n1. Store #56 (Nashville) — Health score 58, food cost 31.5%\n2. Store #184 (Miami) — Health score 62, labor 39.6%\n3. Store #31 (Dallas) — Health score 65, fryer down\n\nRoot causes vary — I can drill into any of these.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("stock") || lower.includes("inventory")) return RESPONSES.stockout;
  if (lower.includes("labor") || lower.includes("staff")) return RESPONSES.labor;
  if (lower.includes("sale") || lower.includes("revenue")) return RESPONSES.sales;
  if (lower.includes("underperform") || lower.includes("risk")) return RESPONSES.underperform;
  return RESPONSES.default;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL: Message[] = [
  { role: "user", content: "Which stores are at risk of stockouts?" },
  { role: "assistant", content: "Here are the stores at risk of stockouts in the next 24 hours:\n\n• Store #23 — Chicken (18 pieces left)\n• Store #31 — Fries (2 bags left)\n• Store #12 — Buns (15 packages left)" },
];

export function AskRonald() {
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    const aiMsg: Message = { role: "assistant", content: getResponse(input) };
    setMessages(m => [...m, userMsg, aiMsg]);
    setInput("");
  }

  return (
    <div style={{ background: "var(--bg-2)", border: "1px solid var(--border-2)", borderRadius: 10, display: "flex", flexDirection: "column", overflow: "hidden", maxHeight: 340 }}>
      {/* Header */}
      <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--accent)", display: "grid", placeItems: "center" }}>
          <Sparkles size={12} color="#0A0A0A" />
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>Ask Ronald</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, background: "var(--bg-3)", color: "var(--text-2)", padding: "2px 6px", borderRadius: 4, letterSpacing: "0.1em", fontWeight: 600 }}>BETA</span>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "85%",
              padding: "8px 12px",
              borderRadius: msg.role === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px",
              background: msg.role === "user" ? "var(--accent)" : "var(--bg-3)",
              color: msg.role === "user" ? "#0A0A0A" : "var(--text)",
              fontSize: 12.5,
              lineHeight: 1.5,
              fontWeight: msg.role === "user" ? 500 : 400,
              whiteSpace: "pre-wrap",
            }}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "10px 12px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, alignItems: "center" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask anything..."
          style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 12.5, color: "var(--text)", padding: "4px 0" }}
        />
        <button onClick={send} style={{ width: 30, height: 30, borderRadius: 8, background: "var(--accent)", display: "grid", placeItems: "center" }}>
          <Send size={13} color="#0A0A0A" />
        </button>
      </div>
    </div>
  );
}
