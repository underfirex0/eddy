"use client";
import { useRouter } from "next/navigation";
import { KpiCard, Panel, PanelHeader, PanelTitle, PanelBody, Badge, ProgressBar } from "@/components/ui";

const BLOCKERS = [
  { severity: "P0", system: "WhatsApp Lead System", title: "Qualification Rate Critical", body: "34% vs 60% target. Bot training dataset insufficient. Lead routing cascading failure risk. Estimated -80k MAD/week if unresolved.", color: "var(--crimson)", badge: "critical" as const },
  { severity: "P0", system: "FMC Form System", title: "Validation Queue Backlog", body: "3 forms blocked pending Operations sign-off. 48h delay risk on BI-Edicom data freshness. Owner H. Radi currently unavailable.", color: "var(--crimson)", badge: "critical" as const },
  { severity: "P1", system: "XY Enrichment System", title: "Map API Rate Limit Warning", body: "78% of daily API quota consumed. Pipeline may pause at ~14:00 if batch scheduling not implemented.", color: "var(--amber)", badge: "warning" as const },
  { severity: "P1", system: "Taxonomy System", title: "B2B Coverage Below Threshold", body: "58% coverage vs 65% routing threshold. Degrading WhatsApp lead routing accuracy. 2 systems downstream affected.", color: "var(--amber)", badge: "warning" as const },
  { severity: "P2", system: "Fabricant Detection", title: "Model Retraining Delay", body: "Dataset collection at 62% completion. Retraining scheduled Jun 15. No immediate risk but tracking required.", color: "var(--text-3)", badge: "building" as const },
];

const DEPENDENCIES = [
  { sys: "WhatsApp Lead", deps: ["Taxonomy System", "XY Enrichment"], risk: "High", impacted: true },
  { sys: "Fabricant Detection", deps: ["XY Enrichment", "Taxonomy System"], risk: "Medium", impacted: false },
  { sys: "BI-Edicom", deps: ["FMC Forms"], risk: "Medium", impacted: true },
  { sys: "RDV Proactive", deps: ["BI-Edicom", "XY Enrichment"], risk: "Low", impacted: false },
  { sys: "XY Enrichment", deps: ["Map API (External)"], risk: "Medium", impacted: false },
];

const TEAM = [
  { initials: "MA", name: "M. Alami", role: "RDV System", system: "RDV Proactive", status: "active", load: 75, color: "#4F7EFF" },
  { initials: "SB", name: "S. Benali", role: "BI Intelligence", system: "BI-Edicom", status: "active", load: 88, color: "#00D4AA" },
  { initials: "AK", name: "A. Khalil", role: "WhatsApp AI", system: "WhatsApp Lead", status: "active", load: 97, color: "#FF6B6B" },
  { initials: "NE", name: "N. El Fassi", role: "XY Enrichment", system: "XY Enrichment", status: "active", load: 70, color: "#3ECF8E" },
  { initials: "YM", name: "Y. Mansour", role: "Taxonomy", system: "Taxonomy", status: "away", load: 82, color: "#9B6DFF" },
  { initials: "HR", name: "H. Radi", role: "Operations", system: "FMC Forms", status: "away", load: 60, color: "#F5A623" },
];

export default function MonitoringPage() {
  const router = useRouter();

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <KpiCard label="Critical Blockers" value="2" delta="Requires action" up={false} glowColor="#FF6B6B" />
        <KpiCard label="Active Bottlenecks" value="5" delta="Under monitoring" up={false} glowColor="#F5A623" />
        <KpiCard label="Team Active" value="18" sub="/22" delta="Members online" up={true} glowColor="#4F7EFF" />
        <KpiCard label="System Uptime" value="99.7%" delta="All operational" up={true} glowColor="#3ECF8E" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
        {/* Blockers */}
        <Panel>
          <PanelHeader>
            <PanelTitle>Transformation Blockers</PanelTitle>
            <span style={{ fontSize: 9, color: "var(--crimson)", fontWeight: 700, padding: "2px 6px", borderRadius: 99, background: "var(--crimson-dim)" }}>2 CRITICAL</span>
          </PanelHeader>
          <div>
            {BLOCKERS.map((b, i) => (
              <div
                key={i}
                onClick={() => {
                  const id = b.system.toLowerCase().includes("whatsapp") ? "whatsapp" :
                             b.system.toLowerCase().includes("fmc") ? "fmc" :
                             b.system.toLowerCase().includes("xy") ? "xy" :
                             b.system.toLowerCase().includes("taxonomy") ? "taxonomy" : "fabricant";
                  router.push(`/systems/${id}`);
                }}
                style={{
                  display: "flex", gap: 12, padding: "12px 16px",
                  borderBottom: i < BLOCKERS.length - 1 ? "1px solid var(--border)" : "none",
                  background: b.severity === "P0" ? "var(--crimson-dim)" : "transparent",
                  cursor: "pointer", transition: "background .15s",
                }}
              >
                <div style={{ width: 3, borderRadius: 2, background: b.color, flexShrink: 0, minHeight: 44 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
                    <div>
                      <span style={{
                        fontSize: 9, fontWeight: 700, marginRight: 8,
                        color: b.color, fontFamily: "var(--font-dm-mono)",
                      }}>{b.severity}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: b.color }}>{b.title}</span>
                    </div>
                    <Badge type={b.badge}>{b.system}</Badge>
                  </div>
                  <div style={{ fontSize: 10, color: "var(--text-2)", lineHeight: 1.45 }}>{b.body}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Dependencies */}
        <Panel>
          <PanelHeader><PanelTitle>System Dependencies</PanelTitle></PanelHeader>
          <PanelBody style={{ padding: "8px 12px" }}>
            {DEPENDENCIES.map((d, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < DEPENDENCIES.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: d.impacted ? "var(--coral)" : "var(--text-0)" }}>
                    {d.impacted && "⚠ "}{d.sys}
                  </span>
                  <span style={{
                    fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99, textTransform: "uppercase",
                    color: d.risk === "High" ? "var(--coral)" : d.risk === "Medium" ? "var(--amber)" : "var(--green)",
                    background: d.risk === "High" ? "var(--coral-dim)" : d.risk === "Medium" ? "var(--amber-dim)" : "var(--green-dim)",
                  }}>{d.risk}</span>
                </div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>→ {d.deps.join(", ")}</div>
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>

      {/* System health matrix */}
      <Panel style={{ marginBottom: 14 } as React.CSSProperties}>
        <PanelHeader>
          <PanelTitle>System Health Matrix</PanelTitle>
          <span style={{ fontSize: 9, color: "var(--text-3)" }}>Real-time · Last updated 2s ago</span>
        </PanelHeader>
        <PanelBody style={{ padding: "8px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", padding: "0 16px", gap: 12 }}>
            {[
              { name: "RDV Proactive", health: 94, color: "#4F7EFF", status: "●" },
              { name: "BI-Edicom", health: 88, color: "#00D4AA", status: "●" },
              { name: "FMC Forms", health: 61, color: "#F5A623", status: "⚠" },
              { name: "WhatsApp Lead", health: 34, color: "#FF6B6B", status: "🔴" },
              { name: "Taxonomy", health: 58, color: "#9B6DFF", status: "⚠" },
              { name: "XY Enrichment", health: 79, color: "#3ECF8E", status: "⚠" },
              { name: "Fabricant", health: 62, color: "#A4AABE", status: "●" },
            ].map((s) => (
              <div key={s.name} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 16, marginBottom: 4 }}>{s.status}</div>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 18, fontWeight: 700, color: s.color, letterSpacing: -0.5, marginBottom: 2 }}>{s.health}%</div>
                <div style={{ fontSize: 8.5, color: "var(--text-3)", lineHeight: 1.3 }}>{s.name}</div>
                <div style={{ marginTop: 6 }}><ProgressBar value={s.health} color={s.color} height={3} /></div>
              </div>
            ))}
          </div>
        </PanelBody>
      </Panel>

      {/* Team */}
      <Panel>
        <PanelHeader>
          <PanelTitle>Team Activity — Live</PanelTitle>
          <span style={{ fontSize: 10, color: "var(--text-3)" }}>18/22 members active</span>
        </PanelHeader>
        <PanelBody>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 10 }}>
            {TEAM.map((member) => (
              <div key={member.name} style={{
                background: "var(--bg-3)", border: "1px solid var(--border)", borderRadius: 10, padding: 12,
                textAlign: "center", opacity: member.status === "away" ? 0.6 : 1,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", margin: "0 auto 7px",
                  background: `${member.color}25`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontFamily: "var(--font-syne)", fontSize: 10, fontWeight: 700, color: member.color,
                }}>{member.initials}</div>
                <div style={{ fontSize: 10, fontWeight: 500, color: "var(--text-1)", marginBottom: 1 }}>{member.name}</div>
                <div style={{ fontSize: 8.5, color: "var(--text-3)", marginBottom: 6 }}>{member.role}</div>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: member.status === "active" ? "var(--green)" : "var(--text-3)", margin: "0 auto 7px" }} />
                <div style={{ marginTop: 5 }}>
                  <ProgressBar value={member.load} color={member.load > 90 ? "#FF6B6B" : member.color} height={2} />
                  <div style={{ fontSize: 8, color: member.load > 90 ? "var(--coral)" : "var(--text-3)", marginTop: 2 }}>{member.load}% load</div>
                </div>
              </div>
            ))}
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
