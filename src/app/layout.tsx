import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ronald — Operations Command Center",
  description: "AI-powered operational orchestration for multi-unit QSR franchise businesses",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} style={{ height: "100%" }}>
      <body style={{ height: "100%", display: "grid", gridTemplateColumns: "220px 1fr", gridTemplateRows: "56px 1fr", overflow: "hidden", background: "var(--bg)" }}>
        <Sidebar />
        <TopBar />
        <main style={{ overflow: "auto", background: "var(--bg)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
