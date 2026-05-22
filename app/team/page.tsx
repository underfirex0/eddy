"use client";
import { useRouter } from "next/navigation";
import { Panel, PanelHeader, PanelTitle, PanelBody, ProgressBar, SectionHeader, KpiCard } from "@/components/ui";

const TEAM_MEMBERS = [
  { initials: "MA", name: "M. Alami", role: "RDV System Lead", system: "RDV Proactive", systemId: "rdv", status: "active", load: 75, color: "#4F7EFF", tasks: 12, completed: 9, seniority: "Lead" },
  { initials: "SB", name: "S. Benali", role: "BI Intelligence", system: "BI-Edicom", systemId: "bi", status: "active", load: 88, color: "#00D4AA", tasks: 18, completed: 14, seniority: "Senior" },
  { initials: "AK", name: "A. Khalil", role: "WhatsApp AI Lead", system: "WhatsApp Lead", systemId: "whatsapp", status: "active", load: 97, color: "#FF6B6B", tasks: 24, completed: 8, seniority: "Lead" },
  { initials: "NE", name: "N. El Fassi", role: "Geo Engineering", system: "XY Enrichment", systemId: "xy", status: "active", load: 70, color: "#3ECF8E", tasks: 15, completed: 11, seniority: "Senior" },
  { initials: "YM", name: "Y. Mansour", role: "Taxonomy AI", system: "Taxonomy", systemId: "taxonomy", status: "away", load: 82, color: "#9B6DFF", tasks: 20, completed: 13, seniority: "Mid" },
  { initials: "HR", name: "H. Radi", role: "FMC Operations", system: "FMC Forms", systemId: "fmc", status: "away", load: 60, color: "#F5A623", tasks: 9, completed: 5, seniority: "Mid" },
  { initials: "KM", name: "K. Mahfoud", role: "Data Engineering", system: "Fabricant", systemId: "fabricant", status: "active", load: 65, color: "#A4AABE", tasks: 11, completed: 8, seniority: "Junior" },
  { initials: "ZB", name: "Z. Berrada", role: "AI Research", system: "AI Intelligence", systemId: "", status: "active", load: 78, color: "#9B6DFF", tasks: 16, completed: 12, seniority: "Senior" },
];

const OWNERSHIP_MATRIX = [
  { system: "RDV Proactive", owner: "M. Alami", team: "Sales", health: "A+", healthColor: "#3ECF8E", progress: 82, lastActivity: "2h ago", status: "live" },
  { system: "BI-Edicom", owner: "S. Benali", team: "Data Intelligence", health: "A", healthColor: "#3ECF8E", progress: 71, lastActivity: "4h ago", status: "live" },
  { system: "WhatsApp Lead", owner: "A. Khalil", team: "AI / Télécontact", health: "D", healthColor: "#FF4567", progress: 54, lastActivity: "2m ago", status: "critical" },
  { system: "FMC Forms", owner: "H. Radi", team: "Operations", health: "C+", healthColor: "#FF6B6B", progress: 61, lastActivity: "30m ago", status: "warning" },
  { system: "Taxonomy", owner: "Y. Mansour", team: "AI Team", health: "B−", healthColor: "#F5A623", progress: 45, lastActivity: "1h ago", status: "building" },
  { system: "XY Enrichment", owner: "N. El Fassi", team: "Geo Engineering", health: "B", healthColor: "#F5A623", progress: 68, lastActivity: "24m ago", status: "warning" },
  { system: "Fabricant", owner: "K. Mahfoud", team: "Engineering", health: "C", healthColor: "#FF6B6B", progress: 39, lastActivity: "3h ago", status: "building" },
];

export default function TeamPage() {
  const router = useRouter();

  return (
    <div>
      <SectionHeader title="Team & Ownership" subtitle="22 members · Operational accountability · Execution ownership" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="Active Members" value="18" sub="/22" delta="Online now" up={true} glowColor="#3ECF8E" />
        <KpiCard label="Overloaded" value="1" delta="AK at 97%" up={false} glowColor="#FF6B6B" />
        <KpiCard label="Avg Workload" value="77%" delta="Healthy range" up={true} glowColor="#4F7EFF" />
        <KpiCard label="Tasks Complete" value="80/125" delta="This week" up={true} glowColor="#9B6DFF" />
      </div>

      {/* Team grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        {TEAM_MEMBERS.map((m) => (
          <div
            key={m.name}
            onClick={() => m.systemId && router.push(`/systems/${m.systemId}`)}
            style={{
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: 12, padding: 16, cursor: m.systemId ? "pointer" : "default",
              transition: "all .2s", opacity: m.status === "away" ? 0.7 : 1,
            }}
          >
            {/* Avatar */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ position: "relative" }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: `${m.color}25`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontFamily: "var(--font-syne)",
                  fontSize: 13, fontWeight: 700, color: m.color,
                }}>{m.initials}</div>
                <div style={{
                  position: "absolute", bottom: 0, right: 0,
                  width: 10, height: 10, borderRadius: "50%",
                  background: m.status === "active" ? "var(--green)" : "var(--text-3)",
                  border: "2px solid var(--bg-2)",
                }} />
              </div>
              <span style={{
                fontSize: 8, fontWeight: 600, padding: "2px 5px", borderRadius: 99,
                background: "var(--bg-3)", color: "var(--text-3)", border: "1px solid var(--border)",
              }}>{m.seniority}</span>
            </div>

            <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)", marginBottom: 2 }}>{m.name}</div>
            <div style={{ fontSize: 9.5, color: "var(--text-2)", marginBottom: 3 }}>{m.role}</div>
            <div style={{ fontSize: 9, color: m.color, marginBottom: 12 }}>→ {m.system}</div>

            {/* Tasks */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 9.5, color: "var(--text-3)" }}>Tasks this week</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-1)" }}>{m.completed}/{m.tasks}</span>
            </div>
            <ProgressBar value={Math.round((m.completed / m.tasks) * 100)} color={m.color} />

            {/* Workload */}
            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 9.5, color: "var(--text-3)" }}>Workload</span>
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: 9.5, fontWeight: 600,
                  color: m.load > 90 ? "var(--coral)" : "var(--text-1)",
                }}>{m.load}%{m.load > 90 ? " ⚠" : ""}</span>
              </div>
              <ProgressBar value={m.load} color={m.load > 90 ? "#FF6B6B" : m.color} />
            </div>

            {m.systemId && (
              <div style={{ marginTop: 10, fontSize: 9, color: "var(--accent-2)", textAlign: "right" }}>View system →</div>
            )}
          </div>
        ))}
      </div>

      {/* Ownership matrix */}
      <Panel>
        <PanelHeader>
          <PanelTitle>System Ownership Matrix</PanelTitle>
          <span style={{ fontSize: 10, color: "var(--text-3)" }}>Full accountability view</span>
        </PanelHeader>
        <PanelBody style={{ padding: "8px 0" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["System", "Owner", "Team", "Health", "Progress", "Last Activity", "Status"].map((h) => (
                  <th key={h} style={{ fontSize: 8.5, color: "var(--text-3)", padding: "6px 16px", textAlign: "left", borderBottom: "1px solid var(--border)", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OWNERSHIP_MATRIX.map((row, i) => (
                <tr
                  key={i}
                  onClick={() => {
                    const id = row.system.toLowerCase().includes("rdv") ? "rdv" :
                               row.system.toLowerCase().includes("bi") ? "bi" :
                               row.system.toLowerCase().includes("whatsapp") ? "whatsapp" :
                               row.system.toLowerCase().includes("fmc") ? "fmc" :
                               row.system.toLowerCase().includes("taxonomy") ? "taxonomy" :
                               row.system.toLowerCase().includes("xy") ? "xy" : "fabricant";
                    router.push(`/systems/${id}`);
                  }}
                  style={{ borderBottom: "1px solid var(--border)", cursor: "pointer", transition: "background .15s" }}
                >
                  <td style={{ padding: "10px 16px", fontSize: 11, fontWeight: 700, color: "var(--text-0)" }}>{row.system}</td>
                  <td style={{ padding: "10px 16px", fontSize: 10.5, color: "var(--text-1)" }}>{row.owner}</td>
                  <td style={{ padding: "10px 16px", fontSize: 10, color: "var(--text-2)" }}>{row.team}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: row.healthColor }}>{row.health}</td>
                  <td style={{ padding: "10px 16px", minWidth: 120 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1 }}><ProgressBar value={row.progress} color={row.healthColor} /></div>
                      <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-2)", flexShrink: 0 }}>{row.progress}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 16px", fontSize: 9.5, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>{row.lastActivity}</td>
                  <td style={{ padding: "10px 16px" }}>
                    <span style={{
                      fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                      textTransform: "uppercase", letterSpacing: "0.3px",
                      background: row.status === "live" ? "var(--green-dim)" :
                                  row.status === "critical" ? "var(--crimson-dim)" :
                                  row.status === "warning" ? "var(--amber-dim)" : "var(--bg-4)",
                      color: row.status === "live" ? "var(--green)" :
                             row.status === "critical" ? "var(--crimson)" :
                             row.status === "warning" ? "var(--amber)" : "var(--text-2)",
                    }}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </PanelBody>
      </Panel>
    </div>
  );
}
