"use client";
import { KpiCard, Panel, PanelHeader, PanelTitle, PanelBody, ProgressBar, AlertCard, SectionHeader } from "@/components/ui";

const ZONE_DATA = [
  { zone: "Casablanca-Centre", businesses: 12400, enriched: 10200, pct: 82, websites: 1820, color: "#4F7EFF" },
  { zone: "Casablanca-Est", businesses: 8200, enriched: 5740, pct: 70, websites: 890, color: "#FF6B6B" },
  { zone: "Casablanca-Ouest", businesses: 6800, enriched: 5780, pct: 85, websites: 1040, color: "#00D4AA" },
  { zone: "Rabat-Agdal", businesses: 5400, enriched: 4590, pct: 85, websites: 980, color: "#9B6DFF" },
  { zone: "Marrakech-Guéliz", businesses: 4800, enriched: 3360, pct: 70, websites: 620, color: "#F5A623" },
  { zone: "Fès-Médina", businesses: 3600, enriched: 2520, pct: 70, websites: 380, color: "#3ECF8E" },
  { zone: "Tanger-Centre", businesses: 3200, enriched: 2400, pct: 75, websites: 410, color: "#A4AABE" },
];

const QUALITY_METRICS = [
  { label: "XY Map Verification", value: 94, color: "#00D4AA", note: "Best performing" },
  { label: "Fabricant AI Detection", value: 89, color: "#4F7EFF", note: "Above target" },
  { label: "Lead Qualification", value: 87, color: "#9B6DFF", note: "On target" },
  { label: "Website Detection", value: 82, color: "#3ECF8E", note: "On target" },
  { label: "Phone Verification", value: 76, color: "#F5A623", note: "Needs work" },
  { label: "Taxonomy Classification", value: 74, color: "#F5A623", note: "Below 85% target" },
  { label: "Email Verification", value: 61, color: "#FF6B6B", note: "Action needed" },
];

const WEEKLY_ENRICHMENT = [2800, 3400, 4200, 5100, 6200, 7100, 8400, 4800];

export default function DataPage() {
  const maxVal = Math.max(...WEEKLY_ENRICHMENT);

  return (
    <div>
      <SectionHeader title="Data Intelligence" subtitle="Enrichment pipeline · Quality metrics · Geographic coverage · AI model performance" />

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="Businesses Enriched" value="38k" delta="+2,140 this week" up={true} glowColor="#00D4AA" />
        <KpiCard label="Websites Detected" value="5,210" delta="+187 this week" up={true} glowColor="#4F7EFF" />
        <KpiCard label="Manufacturers ID'd" value="4,847" delta="+340 this week" up={true} glowColor="#F5A623" />
        <KpiCard label="Taxonomy Coverage" value="58%" delta="−7% vs 65% target" up={false} glowColor="#9B6DFF" />
        <KpiCard label="Avg Data Quality" value="87%" delta="+2pts this week" up={true} glowColor="#3ECF8E" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        {/* Weekly chart */}
        <Panel>
          <PanelHeader>
            <PanelTitle>Enrichment Pipeline — 8 Weeks</PanelTitle>
            <span style={{ fontSize: 10, color: "var(--text-3)" }}>businesses/week</span>
          </PanelHeader>
          <PanelBody>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120, padding: "0 0 8px" }}>
              {WEEKLY_ENRICHMENT.map((v, i) => {
                const h = (v / maxVal) * 100;
                const isLast = i === WEEKLY_ENRICHMENT.length - 1;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ fontSize: 8, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>{(v / 1000).toFixed(1)}k</div>
                    <div style={{
                      width: "100%", borderRadius: "4px 4px 0 0",
                      background: isLast ? "var(--amber-dim)" : `linear-gradient(180deg, #00D4AA, #4F7EFF)`,
                      opacity: isLast ? 0.7 : 0.8,
                      height: `${h}%`,
                      border: isLast ? "1px solid rgba(245,166,35,0.3)" : "none",
                      minHeight: 4,
                    }} />
                    <div style={{ fontSize: 8, color: "var(--text-3)" }}>W{i + 1}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 8, padding: "8px 0", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--text-3)" }}>
              <span>W8 drop = API quota throttling</span>
              <span style={{ color: "var(--amber)" }}>⚠ Batching needed</span>
            </div>
          </PanelBody>
        </Panel>

        {/* AI Confidence */}
        <Panel>
          <PanelHeader>
            <PanelTitle>AI Model Performance</PanelTitle>
            <span style={{ fontSize: 9, color: "var(--purple)", fontWeight: 700 }}>CLAUDE ENGINE</span>
          </PanelHeader>
          <PanelBody>
            {QUALITY_METRICS.map((m) => (
              <div key={m.label} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 10.5, color: "var(--text-1)" }}>{m.label}</span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 9, color: "var(--text-3)" }}>{m.note}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: m.color, fontWeight: 600 }}>{m.value}%</span>
                  </div>
                </div>
                <ProgressBar value={m.value} color={m.color} />
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>

      {/* Geographic coverage */}
      <Panel style={{ marginBottom: 14 } as React.CSSProperties}>
        <PanelHeader>
          <PanelTitle>Geographic Coverage by Zone</PanelTitle>
          <span style={{ fontSize: 10, color: "var(--text-3)" }}>Morocco · 7 major zones</span>
        </PanelHeader>
        <PanelBody style={{ padding: "8px 0" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Zone", "Total Businesses", "Enriched", "Coverage", "Websites", "Quality"].map((h) => (
                    <th key={h} style={{ fontSize: 8.5, color: "var(--text-3)", padding: "6px 16px", textAlign: "left", borderBottom: "1px solid var(--border)", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ZONE_DATA.map((z, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 16px", fontSize: 11, fontWeight: 600, color: "var(--text-0)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: z.color, flexShrink: 0 }} />
                        {z.zone}
                      </div>
                    </td>
                    <td style={{ padding: "10px 16px", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-2)" }}>{z.businesses.toLocaleString()}</td>
                    <td style={{ padding: "10px 16px", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-2)" }}>{z.enriched.toLocaleString()}</td>
                    <td style={{ padding: "10px 16px", minWidth: 120 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1 }}><ProgressBar value={z.pct} color={z.color} /></div>
                        <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: z.color, fontWeight: 600, flexShrink: 0 }}>{z.pct}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "10px 16px", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-2)" }}>{z.websites.toLocaleString()}</td>
                    <td style={{ padding: "10px 16px" }}>
                      {z.pct < 75 ? (
                        <span style={{ fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99, background: "var(--amber-dim)", color: "var(--amber)" }}>Needs work</span>
                      ) : (
                        <span style={{ fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99, background: "var(--green-dim)", color: "var(--green)" }}>Good</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PanelBody>
      </Panel>

      {/* Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Panel>
          <PanelHeader><PanelTitle>Data Quality Alerts</PanelTitle></PanelHeader>
          <PanelBody style={{ padding: "10px 14px" }}>
            <AlertCard type="critical" title="Casablanca-Est verification failure cluster" body="312 records with map API failures since Tuesday. Concentrated quality drop of 8pts. Manual review recommended." meta="XY Enrichment · Ongoing" icon="🔴" />
            <AlertCard type="warning" title="Email verification coverage critically low" body="Only 61% of enriched records have verified emails. Affects BI-Edicom form deliverability and WhatsApp fallback routing." meta="Multiple systems · Action needed" icon="⚠️" />
            <AlertCard type="info" title="Taxonomy training data batch ready" body="23 new AI-generated subcategories ready for human approval. Acceptance would increase coverage by ~3%." meta="Taxonomy System · Pending approval" icon="✦" />
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader><PanelTitle>Pipeline Actions Required</PanelTitle></PanelHeader>
          <PanelBody style={{ padding: "10px 14px" }}>
            {[
              { priority: "P0", text: "Schedule XY API overnight batches to prevent 14:00 quota breach", color: "var(--crimson)" },
              { priority: "P0", text: "Review and approve 312 flagged Casablanca-Est records", color: "var(--crimson)" },
              { priority: "P1", text: "Accept 23 new Taxonomy subcategories to unlock +3% coverage", color: "var(--amber)" },
              { priority: "P1", text: "Integrate BI-Edicom Industrie data into Fabricant model pipeline", color: "var(--amber)" },
              { priority: "P2", text: "Launch email verification campaign for 14,700 unverified records", color: "var(--text-3)" },
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none", alignItems: "flex-start" }}>
                <span style={{ fontSize: 8, fontWeight: 700, padding: "2px 5px", borderRadius: 4, background: `${a.color}20`, color: a.color, flexShrink: 0, marginTop: 1 }}>{a.priority}</span>
                <span style={{ fontSize: 10.5, color: "var(--text-1)", lineHeight: 1.45 }}>{a.text}</span>
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
