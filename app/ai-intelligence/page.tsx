"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Panel, PanelHeader, PanelTitle, PanelBody, AlertCard, Badge, ProgressBar, KpiCard } from "@/components/ui";

const INSIGHTS = [
  {
    type: "opportunity" as const,
    conf: 87,
    title: "147 dormant WhatsApp leads match verified XY profiles",
    body: "Cross-system analysis shows 68% conversion probability on Industrie sector dormant leads. Reactivation campaign estimated yield: +34 RDV appointments, ~230,000 MAD pipeline value.",
    systems: ["WhatsApp Lead", "XY Enrichment", "RDV Proactive"],
    action: "Launch reactivation campaign",
  },
  {
    type: "critical" as const,
    conf: 94,
    title: "Taxonomy gap causing WhatsApp routing failures (+340% incident rate)",
    body: "Lead mis-routing incidents increase 340% when taxonomy coverage falls below 65%. Current coverage: 58%. Two downstream systems actively degraded. Estimated revenue impact: -80k MAD/week.",
    systems: ["Taxonomy System", "WhatsApp Lead"],
    action: "View Taxonomy System",
  },
  {
    type: "info" as const,
    conf: 83,
    title: "BI-Edicom → Fabricant detection integration opportunity",
    body: "Industrie sector forms from BI-Edicom LES500 can pre-seed Fabricant detection model with 87% less manual validation. Implementing this integration would save an estimated 340 hours per month.",
    systems: ["BI-Edicom", "Fabricant Detection"],
    action: "View integration plan",
  },
  {
    type: "info" as const,
    conf: 87,
    title: "WhatsApp dormant leads → RDV reactivation pool identified",
    body: "147 leads marked unqualified in WhatsApp system now match 89 confirmed business profiles in XY Enrichment. Predicted to yield 34-47 additional RDV appointments if contacted within 72h window.",
    systems: ["WhatsApp Lead", "XY Enrichment", "RDV Proactive"],
    action: "Start campaign",
  },
  {
    type: "opportunity" as const,
    conf: 91,
    title: "RDV Proactive on track to exceed Q2 target by +18%",
    body: "Time-series model projects 1,240 confirmed appointments by end of Q2 if current velocity maintained. Tuesday 10-11h callback window showing +23% pickup rate — optimize scheduling to maximize capture.",
    systems: ["RDV Proactive"],
    action: "View RDV detail",
  },
  {
    type: "critical" as const,
    conf: 94,
    title: "XY data quality drop — verification failures in Casablanca-Est zone",
    body: "Data quality score dropped 8 points since last week. 312 records flagged with verification failures concentrated in the Casablanca-Est zone. Map API reliability issue suspected. Manual review recommended.",
    systems: ["XY Enrichment"],
    action: "View XY system",
  },
];

const PREDICTIONS = [
  { label: "XY API rate limit breach", probability: 87, time: "48–72h", severity: "warning" as const },
  { label: "WhatsApp pipeline collapse", probability: 64, time: "72–96h", severity: "critical" as const },
  { label: "Taxonomy confidence degradation", probability: 41, time: "1 week", severity: "warning" as const },
  { label: "RDV Q2 target exceeded", probability: 91, time: "End of June", severity: "info" as const },
  { label: "FMC backlog cascade to BI-Edicom", probability: 78, time: "24h", severity: "critical" as const },
];

type TabType = "all" | "opportunities" | "critical" | "predictions";

export default function AIIntelligencePage() {
  const router = useRouter();
  const [tab, setTab] = useState<TabType>("all");

  const filtered = INSIGHTS.filter((ins) => {
    if (tab === "all") return true;
    if (tab === "opportunities") return ins.type === "opportunity";
    if (tab === "critical") return ins.type === "critical";
    return false;
  });

  return (
    <div>
      {/* Summary KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="Opportunities Detected" value="3" delta="This week" up={true} glowColor="#3ECF8E" />
        <KpiCard label="Critical Signals" value="2" delta="Requires action" up={false} glowColor="#FF6B6B" />
        <KpiCard label="AI Confidence" value="87%" delta="+3.2% vs last" up={true} glowColor="#9B6DFF" />
        <KpiCard label="Cross-System Correlations" value="7" delta="Active patterns" up={true} glowColor="#4F7EFF" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        <div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, padding: 3, background: "var(--bg-3)", borderRadius: 8, border: "1px solid var(--border)", width: "fit-content", marginBottom: 14 }}>
            {([["all","All Insights"], ["opportunities","Opportunities"], ["critical","Critical"], ["predictions","Predictions"]] as [TabType, string][]).map(([t, l]) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: "5px 12px", borderRadius: 6, border: "none", fontSize: 11, cursor: "pointer",
                  background: tab === t ? "var(--bg-1)" : "transparent",
                  color: tab === t ? "var(--text-0)" : "var(--text-2)",
                  fontFamily: "inherit", fontWeight: tab === t ? 500 : 400,
                  boxShadow: tab === t ? "var(--shadow)" : "none",
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {tab !== "predictions" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((ins, i) => (
                <div key={i} style={{
                  background: ins.type === "critical" ? "var(--crimson-dim)" :
                               ins.type === "opportunity" ? "var(--green-dim)" : "var(--bg-3)",
                  border: `1px solid ${ins.type === "critical" ? "rgba(255,69,103,0.3)" :
                                        ins.type === "opportunity" ? "rgba(62,207,142,0.2)" : "var(--border)"}`,
                  borderRadius: 10, padding: 14, position: "relative", overflow: "hidden",
                }}>
                  {ins.type === "critical" && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "var(--crimson)" }} />}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14 }}>{ins.type === "critical" ? "⚡" : ins.type === "opportunity" ? "✦" : "◆"}</span>
                      <span style={{
                        fontSize: 9, fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase",
                        color: ins.type === "critical" ? "var(--crimson)" : ins.type === "opportunity" ? "var(--green)" : "var(--accent-2)",
                      }}>
                        {ins.type === "critical" ? "Critical Signal" : ins.type === "opportunity" ? "Opportunity" : "Intelligence"}
                      </span>
                    </div>
                    <span style={{ fontSize: 9, color: "var(--text-3)", fontFamily: "var(--font-dm-mono)" }}>{ins.conf}% confidence</span>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-0)", marginBottom: 6, lineHeight: 1.4 }}>{ins.title}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-2)", lineHeight: 1.55, marginBottom: 10 }}>{ins.body}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {ins.systems.map((s) => (
                        <span key={s} style={{
                          fontSize: 8.5, padding: "2px 6px", borderRadius: 99,
                          background: "var(--accent-glow)", color: "var(--accent-2)",
                          border: "1px solid rgba(79,126,255,0.2)",
                        }}>{s}</span>
                      ))}
                    </div>
                    <button style={{
                      fontSize: 9.5, padding: "3px 8px", borderRadius: 5, border: "1px solid var(--border-2)",
                      background: "transparent", color: "var(--accent-2)", cursor: "pointer",
                    }}>{ins.action} →</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Panel>
              <PanelHeader><PanelTitle>Predictive Risk Analysis</PanelTitle><span style={{ fontSize: 9, color: "var(--text-3)" }}>Next 96 hours</span></PanelHeader>
              <PanelBody style={{ padding: "8px 16px" }}>
                {PREDICTIONS.map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < PREDICTIONS.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 8, flexShrink: 0,
                      background: p.probability > 80 ? "var(--coral-dim)" : p.probability > 60 ? "var(--amber-dim)" : "var(--green-dim)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-syne)", fontSize: 14, fontWeight: 700,
                      color: p.probability > 80 ? "var(--coral)" : p.probability > 60 ? "var(--amber)" : "var(--green)",
                    }}>
                      {p.probability}%
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text-0)", marginBottom: 3 }}>{p.label}</div>
                      <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>Predicted: {p.time}</div>
                      <div style={{ marginTop: 5 }}>
                        <ProgressBar value={p.probability} color={p.probability > 80 ? "#FF6B6B" : p.probability > 60 ? "#F5A623" : "#3ECF8E"} height={2} />
                      </div>
                    </div>
                  </div>
                ))}
              </PanelBody>
            </Panel>
          )}
        </div>

        {/* Right: AI Score + Recommendations */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Panel>
            <PanelHeader><PanelTitle>Global AI Confidence</PanelTitle><span style={{ fontSize: 9, color: "var(--purple)", fontWeight: 700, letterSpacing: "1px" }}>CLAUDE ENGINE</span></PanelHeader>
            <PanelBody style={{ textAlign: "center", padding: "20px 16px" }}>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 52, fontWeight: 800, letterSpacing: -3, color: "var(--text-0)", lineHeight: 1 }}>
                87<span style={{ fontSize: 24, opacity: 0.4 }}>%</span>
              </div>
              <div style={{ fontSize: 9, color: "var(--text-3)", letterSpacing: "1px", textTransform: "uppercase", marginTop: 6 }}>Global Confidence Score</div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { l: "XY Map Verification", v: 94, c: "#00D4AA" },
                  { l: "Fabricant Detection", v: 89, c: "#4F7EFF" },
                  { l: "Lead Qualification", v: 87, c: "#9B6DFF" },
                  { l: "Website Detection", v: 82, c: "#3ECF8E" },
                  { l: "Taxonomy", v: 74, c: "#F5A623" },
                ].map((m) => (
                  <div key={m.l}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, marginBottom: 3 }}>
                      <span style={{ color: "var(--text-2)" }}>{m.l}</span>
                      <span style={{ fontFamily: "var(--font-dm-mono)", color: m.c }}>{m.v}%</span>
                    </div>
                    <ProgressBar value={m.v} color={m.c} />
                  </div>
                ))}
              </div>
            </PanelBody>
          </Panel>

          <Panel>
            <PanelHeader><PanelTitle>Priority Recommendations</PanelTitle></PanelHeader>
            <PanelBody style={{ padding: "10px 12px" }}>
              {[
                { priority: "P0", label: "Retrain WhatsApp bot with B2B Services examples", color: "#FF6B6B" },
                { priority: "P0", label: "Approve FMC forms #1202–1204 immediately", color: "#FF6B6B" },
                { priority: "P1", label: "Increase Taxonomy to 65% before June 1", color: "#F5A623" },
                { priority: "P1", label: "Schedule XY API overnight batch runs", color: "#F5A623" },
                { priority: "OPP", label: "Launch dormant WhatsApp reactivation campaign", color: "#3ECF8E" },
                { priority: "OPP", label: "Connect BI-Edicom → Fabricant pipeline", color: "#4F7EFF" },
              ].map((r, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "8px 0",
                  borderBottom: i < 5 ? "1px solid var(--border)" : "none",
                }}>
                  <span style={{
                    fontSize: 8, fontWeight: 700, padding: "2px 5px", borderRadius: 4, flexShrink: 0,
                    background: `${r.color}20`, color: r.color, letterSpacing: "0.3px",
                  }}>{r.priority}</span>
                  <span style={{ fontSize: 10, color: "var(--text-1)", lineHeight: 1.35 }}>{r.label}</span>
                </div>
              ))}
            </PanelBody>
          </Panel>
        </div>
      </div>
    </div>
  );
}
