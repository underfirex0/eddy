"use client";
import { Panel, PanelHeader, PanelTitle, PanelBody, KpiCard, ProgressBar, SectionHeader } from "@/components/ui";

const IMPACT_METRICS = [
  { label: "Revenue Influenced", value: "4.2M", sub: " MAD", delta: "+18% vs Q1", up: true, color: "#00D4AA" },
  { label: "Leads Generated", value: "1,847", delta: "+312 MTD", up: true, color: "#4F7EFF" },
  { label: "Hours Saved", value: "340h", delta: "This quarter", up: true, color: "#9B6DFF" },
  { label: "Automation Level", value: "73%", delta: "+12% vs Q1", up: true, color: "#3ECF8E" },
];

const SECONDARY = [
  { label: "Pipeline Value", value: "12.4M MAD", delta: "Qualified", up: true, color: "#F5A623" },
  { label: "Conversion Uplift", value: "+34%", delta: "vs manual process", up: true, color: "#FF6B6B" },
  { label: "Operational Efficiency", value: "2.8×", delta: "Productivity gain", up: true, color: "#4F7EFF" },
  { label: "Productivity Gain", value: "+2.8×", delta: "Team output", up: true, color: "#9B6DFF" },
];

const SYSTEM_IMPACT = [
  { name: "RDV Proactive", revenue: "1,800k", leads: 847, automation: 85, color: "#4F7EFF" },
  { name: "BI-Edicom", revenue: "900k", leads: 387, automation: 72, color: "#00D4AA" },
  { name: "WhatsApp Lead", revenue: "650k", leads: 423, automation: 68, color: "#FF6B6B" },
  { name: "XY Enrichment", revenue: "520k", leads: 0, automation: 94, color: "#3ECF8E" },
  { name: "Fabricant", revenue: "280k", leads: 0, automation: 62, color: "#A4AABE" },
  { name: "Taxonomy", revenue: "120k", leads: 0, automation: 78, color: "#9B6DFF" },
];

const EFFICIENCY_BARS = [
  { label: "Lead qualification speed", value: 85, note: "+340% faster", color: "#3ECF8E" },
  { label: "Data enrichment automation", value: 92, note: "92% automated", color: "#00D4AA" },
  { label: "Appointment confirmation rate", value: 94, note: "94% confirmed", color: "#4F7EFF" },
  { label: "Manual validation eliminated", value: 73, note: "73% reduced", color: "#9B6DFF" },
  { label: "Business classification coverage", value: 58, note: "58% covered", color: "#F5A623" },
  { label: "Website detection rate", value: 14, note: "14% of all businesses", color: "#FF6B6B" },
];

export default function ImpactPage() {
  return (
    <div>
      {/* Hero metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 14 }}>
        {IMPACT_METRICS.slice(0, 3).map((m) => (
          <div key={m.label} style={{
            background: "var(--bg-2)", border: "1px solid var(--border-2)",
            borderRadius: 18, padding: 24, textAlign: "center", position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
              width: 200, height: 200, borderRadius: "50%", background: m.color, filter: "blur(60px)", opacity: 0.06,
            }} />
            <div style={{
              fontFamily: "var(--font-syne)", fontSize: 48, fontWeight: 800,
              letterSpacing: -3, color: m.color, lineHeight: 1,
            }}>{m.value}<span style={{ fontSize: 22, opacity: 0.5 }}>{m.sub}</span></div>
            <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 8, letterSpacing: "0.5px" }}>{m.label}</div>
            <div style={{
              display: "inline-flex", alignItems: "center", marginTop: 8, gap: 3,
              fontSize: 9.5, padding: "2px 8px", borderRadius: 99, fontWeight: 500,
              background: "var(--green-dim)", color: "var(--green)",
            }}>↑ {m.delta}</div>
          </div>
        ))}
      </div>

      {/* Secondary KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        {SECONDARY.map((m) => (
          <KpiCard key={m.label} label={m.label} value={m.value} delta={m.delta} up={m.up} glowColor={m.color} />
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        {/* System impact table */}
        <Panel>
          <PanelHeader>
            <PanelTitle>Revenue Impact by System</PanelTitle>
            <span style={{ fontSize: 10, color: "var(--text-3)" }}>MAD · This Quarter</span>
          </PanelHeader>
          <PanelBody style={{ padding: "8px 0" }}>
            {SYSTEM_IMPACT.map((s, i) => {
              const maxR = 1800;
              const pct = (parseInt(s.revenue.replace("k","")) / maxR) * 100;
              return (
                <div key={s.name} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "9px 16px", borderBottom: i < SYSTEM_IMPACT.length - 1 ? "1px solid var(--border)" : "none",
                }}>
                  <div style={{ width: 80, fontSize: 10, color: "var(--text-1)", fontWeight: 500, flexShrink: 0 }}>{s.name}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 6, background: "var(--bg-4)", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: s.color, borderRadius: 3, opacity: 0.7 }} />
                    </div>
                  </div>
                  <div style={{ width: 60, textAlign: "right", fontFamily: "var(--font-dm-mono)", fontSize: 10, color: s.color, flexShrink: 0 }}>
                    {s.revenue} MAD
                  </div>
                </div>
              );
            })}
          </PanelBody>
        </Panel>

        {/* Efficiency metrics */}
        <Panel>
          <PanelHeader><PanelTitle>Operational Efficiency Metrics</PanelTitle></PanelHeader>
          <PanelBody>
            {EFFICIENCY_BARS.map((e) => (
              <div key={e.label} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 4 }}>
                  <span style={{ color: "var(--text-1)" }}>{e.label}</span>
                  <span style={{ fontFamily: "var(--font-dm-mono)", color: e.color, fontWeight: 500 }}>{e.note}</span>
                </div>
                <ProgressBar value={e.value} color={e.color} />
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>

      {/* ROI calculation */}
      <Panel>
        <PanelHeader>
          <PanelTitle>Transformation ROI Calculator</PanelTitle>
          <span style={{ fontSize: 10, color: "var(--text-3)" }}>Q2 2025 YTD</span>
        </PanelHeader>
        <PanelBody>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            {[
              { label: "Investment (Systems + Team)", value: "850k MAD", color: "var(--coral)" },
              { label: "Revenue Influenced", value: "4.2M MAD", color: "var(--teal)" },
              { label: "Hours Saved (@ 300 MAD/h)", value: "102k MAD", color: "var(--green)" },
              { label: "Net ROI", value: "4.0×", color: "var(--accent-2)" },
            ].map((r) => (
              <div key={r.label} style={{
                background: "var(--bg-3)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 16px",
              }}>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 700, color: r.color, letterSpacing: -0.5, marginBottom: 4 }}>{r.value}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-2)" }}>{r.label}</div>
              </div>
            ))}
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
