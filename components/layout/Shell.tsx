"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ActivityFeed } from "@/components/layout/ActivityFeed";
import { AICopilot } from "@/components/layout/AICopilot";

const NAV = [
  {
    group: "Command",
    items: [
      { href: "/dashboard", label: "Executive Dashboard", icon: "⊞" },
      { href: "/impact", label: "Business Impact", icon: "↗" },
      { href: "/roadmap", label: "Transformation Roadmap", icon: "→" },
      { href: "/ownership", label: "Ownership KPIs", icon: "◎", badge: "2", badgeType: "critical" },
    ],
  },
  {
    group: "Systèmes",
    items: [
      { href: "/systems", label: "Systems Registry", icon: "◉", badge: "7" },
      { href: "/map", label: "Connection Map", icon: "⬡" },
      { href: "/dataflow", label: "Data Flow", icon: "≋" },
    ],
  },
  {
    group: "Intelligence",
    items: [
      { href: "/ai-intelligence", label: "AI Intelligence", icon: "✦", badge: "4" },
      { href: "/monitoring", label: "Ops Monitoring", icon: "⏱", badge: "2", badgeType: "critical" },
      { href: "/data", label: "Data Intelligence", icon: "▦" },
    ],
  },
  {
    group: "Projets",
    items: [
      { href: "/projects", label: "Gestion Projets", icon: "⬜", badge: "1" },
      { href: "/telecontact", label: "Télécontact.ma", icon: "⊕", badge: "NEW" },
      { href: "/integrations", label: "Intégrations API", icon: "⇄", badge: "16" },
    ],
  },
  {
    group: "Reports",
    items: [
      { href: "/team", label: "Team & Ownership", icon: "◑" },
      { href: "/reports", label: "Weekly Reports", icon: "≡" },
    ],
  },
];

const PAGE_LABELS: Record<string, string> = {
  "/dashboard": "Executive Dashboard",
  "/impact": "Business Impact",
  "/roadmap": "Transformation Roadmap",
  "/ownership": "Ownership KPIs",
  "/systems": "Systems Registry",
  "/map": "Connection Map",
  "/dataflow": "Data Flow",
  "/ai-intelligence": "AI Intelligence",
  "/monitoring": "Ops Monitoring",
  "/data": "Data Intelligence",
  "/projects": "Gestion de Projets",
  "/telecontact": "Télécontact.ma",
  "/integrations": "Intégrations API",
  "/team": "Team & Ownership",
  "/reports": "Weekly Reports",
};

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const [feedOpen, setFeedOpen] = useState(true);
  const [copilotOpen, setCopilotOpen] = useState(false);

  const currentLabel = PAGE_LABELS[pathname] || (pathname.startsWith("/systems/") ? "System Detail" : "Eddy");

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <nav style={{
        width: 224, flexShrink: 0, background: "var(--bg-1)",
        borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column", height: "100vh",
        position: "sticky", top: 0, zIndex: 200, overflowY: "auto",
      }}>
        {/* Logo */}
        <div style={{
          padding: "0 16px", height: 52, display: "flex", alignItems: "center", gap: 10,
          borderBottom: "1px solid var(--border)", flexShrink: 0,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7, flexShrink: 0,
            background: "linear-gradient(135deg, var(--accent), var(--purple))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-syne)", fontSize: 11, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px",
          }}>EP</div>
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)", letterSpacing: "0.2px" }}>EDDY 2.0</div>
            <div style={{ fontSize: 8, color: "var(--text-3)", letterSpacing: "1.5px", textTransform: "uppercase" }}>Edicom · Télécontact</div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, padding: "10px 8px" }}>
          {NAV.map((group) => (
            <div key={group.group} style={{ marginBottom: 20 }}>
              <div style={{
                fontSize: 8, letterSpacing: "2px", textTransform: "uppercase",
                color: "var(--text-3)", padding: "4px 8px", marginBottom: 3,
                fontWeight: 600, fontFamily: "var(--font-mono)",
              }}>{group.group}</div>
              {group.items.map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href) && item.href !== "/systems");
                return (
                  <Link key={item.href} href={item.href} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "6px 8px", borderRadius: 6,
                    color: active ? "var(--accent-2)" : "var(--text-2)",
                    background: active ? "var(--accent-glow)" : "transparent",
                    fontSize: 11.5, fontWeight: active ? 500 : 400,
                    textDecoration: "none", transition: "all .15s",
                    position: "relative", marginBottom: 1,
                  }}>
                    {active && (
                      <div style={{
                        position: "absolute", left: -8, top: "50%", transform: "translateY(-50%)",
                        width: 2, height: 14, background: "var(--accent)", borderRadius: "0 2px 2px 0",
                      }} />
                    )}
                    <span style={{ fontSize: 13, opacity: active ? 1 : 0.7, flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
                    {item.badge && (
                      <span style={{
                        fontSize: 8, fontWeight: 700, padding: "1px 5px", borderRadius: 99, flexShrink: 0,
                        background: item.badgeType === "critical" ? "var(--coral-dim)" : item.badge === "NEW" ? "var(--teal-dim)" : "var(--accent-glow)",
                        color: item.badgeType === "critical" ? "var(--coral)" : item.badge === "NEW" ? "var(--teal)" : "var(--accent-2)",
                      }}>{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* User */}
        <div style={{ padding: "10px 8px", borderTop: "1px solid var(--border)", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 6 }}>
            <div style={{
              width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
              background: "linear-gradient(135deg, var(--accent), var(--purple))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: 700, color: "#fff", fontFamily: "var(--font-syne)",
            }}>DG</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text-1)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Direction Générale</div>
              <div style={{ fontSize: 9, color: "var(--text-3)" }}>Executive Access · Edicom</div>
            </div>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", flexShrink: 0 }} className="pulse" />
          </div>
        </div>
      </nav>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* Topbar */}
        <div style={{
          height: 52, flexShrink: 0, background: "var(--bg-1)",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", gap: 12, padding: "0 20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: "var(--text-2)", cursor: "pointer", fontFamily: "var(--font-syne)", fontWeight: 600 }}
              onClick={() => router.push("/dashboard")}>EDDY 2.0</span>
            <span style={{ color: "var(--text-3)", fontSize: 10 }}>›</span>
            <span style={{ fontSize: 11, color: "var(--text-0)", fontFamily: "var(--font-syne)", fontWeight: 700 }}>{currentLabel}</span>
          </div>

          <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", gap: 10 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 99,
              background: "var(--green-dim)", border: "1px solid rgba(62,207,142,0.2)",
              fontSize: 9, color: "var(--green)", fontWeight: 600, letterSpacing: "0.5px",
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--green)" }} className="pulse" />
              LIVE · Synced 2s ago
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 99,
              background: "var(--crimson-dim)", border: "1px solid rgba(255,69,103,0.2)",
              fontSize: 9, color: "var(--crimson)", fontWeight: 700, letterSpacing: "0.5px",
            }}>
              🔴 2 BLOCKERS P0
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 2, padding: 3,
              borderRadius: 99, background: "var(--bg-3)", border: "1px solid var(--border)",
            }}>
              {(["dark", "light"] as const).map((t) => (
                <button key={t} onClick={toggle} style={{
                  width: 26, height: 26, borderRadius: 99, border: "none",
                  background: theme === t ? "var(--bg-1)" : "transparent",
                  cursor: "pointer", fontSize: 13,
                  boxShadow: theme === t ? "var(--shadow)" : "none",
                  transition: "all .2s",
                }}>{t === "dark" ? "🌙" : "☀️"}</button>
              ))}
            </div>
            <button onClick={() => setFeedOpen(!feedOpen)} style={{
              width: 30, height: 30, borderRadius: 6,
              border: `1px solid ${feedOpen ? "rgba(79,126,255,0.3)" : "var(--border-2)"}`,
              background: feedOpen ? "var(--accent-glow)" : "transparent",
              cursor: "pointer", fontSize: 14, color: feedOpen ? "var(--accent-2)" : "var(--text-2)",
              transition: "all .15s",
            }} title="Live Activity">≋</button>
            <button onClick={() => setCopilotOpen(true)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 14px", borderRadius: 7, border: "none",
              background: "linear-gradient(135deg, var(--accent), var(--purple))",
              color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer",
              boxShadow: "0 2px 12px rgba(79,126,255,0.3)",
            }}>✦ Eddy AI</button>
          </div>
        </div>

        {/* Workspace */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 20 }} className="page-in">
            {children}
          </div>
          {feedOpen && (
            <div style={{
              width: 264, flexShrink: 0, borderLeft: "1px solid var(--border)",
              background: "var(--bg-1)", display: "flex", flexDirection: "column", overflow: "hidden",
            }}>
              <ActivityFeed />
            </div>
          )}
        </div>
      </div>

      <AICopilot open={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </div>
  );
}
