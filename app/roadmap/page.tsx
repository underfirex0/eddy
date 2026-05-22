"use client";
import { Panel, PanelHeader, PanelTitle, PanelBody, Badge, ProgressBar } from "@/components/ui";

const PHASES = [
  {
    name: "Phase 1 — Foundation & Data Infrastructure",
    period: "Jan 2025 → Apr 2025",
    progress: 100,
    status: "done" as const,
    color: "#00D4AA",
    milestones: [
      { name: "Core infrastructure deployed", date: "JAN 15", done: true, active: false, icon: "🏗" },
      { name: "XY Enrichment system live", date: "FEB 20", done: true, active: false, icon: "🗺" },
      { name: "FMC Form workflows active", date: "MAR 10", done: true, active: false, icon: "📋" },
      { name: "Map intelligence integrated", date: "APR 05", done: true, active: false, icon: "⬡" },
    ],
  },
  {
    name: "Phase 2 — Commercial Intelligence & Lead Systems",
    period: "Apr 2025 → Jul 2025",
    progress: 68,
    status: "active" as const,
    color: "#4F7EFF",
    milestones: [
      { name: "RDV Proactive system launched", date: "APR 01", done: true, active: false, icon: "📅" },
      { name: "BI-Edicom LES500 live", date: "APR 14", done: true, active: false, icon: "📊" },
      { name: "WhatsApp Bot AI training", date: "MAY 18 →", done: false, active: true, icon: "💬" },
      { name: "Taxonomy coverage 80%", date: "JUN 01", done: false, active: false, icon: "🏷" },
    ],
  },
  {
    name: "Phase 3 — AI Orchestration & Marketplace",
    period: "Jul 2025 → Dec 2025",
    progress: 15,
    status: "planned" as const,
    color: "#9B6DFF",
    milestones: [
      { name: "Fabricant detection full rollout", date: "JUL 15", done: false, active: false, icon: "🏭" },
      { name: "WhatsApp Marketplace live", date: "AUG 01", done: false, active: false, icon: "🛒" },
      { name: "Full AI orchestration layer", date: "OCT 01", done: false, active: false, icon: "🤖" },
      { name: "Platform consolidation", date: "DEC 01", done: false, active: false, icon: "🎯" },
    ],
  },
  {
    name: "Phase 4 — Groupe Expansion & Intelligence Layer",
    period: "Jan 2026 → Jun 2026",
    progress: 0,
    status: "vision" as const,
    color: "#667095",
    milestones: [
      { name: "Multi-region expansion", date: "JAN 26", done: false, active: false, icon: "🌍" },
      { name: "Real-time BI platform", date: "MAR 26", done: false, active: false, icon: "⚡" },
      { name: "Predictive lead scoring", date: "MAY 26", done: false, active: false, icon: "🔮" },
      { name: "Full digital transformation", date: "JUN 26", done: false, active: false, icon: "🏆" },
    ],
  },
];

const TRANSFORMATION_KPIS = [
  { label: "Overall Progress", value: "64%", color: "#4F7EFF" },
  { label: "Phases Complete", value: "1/4", color: "#00D4AA" },
  { label: "Active Milestones", value: "3", color: "#F5A623" },
  { label: "Days to Q3", value: "44", color: "#9B6DFF" },
];

export default function RoadmapPage() {
  return (
    <div>
      {/* Header stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 20 }}>
        {TRANSFORMATION_KPIS.map((k) => (
          <div key={k.label} style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: 10, padding: "14px 16px",
          }}>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 24, fontWeight: 700, color: k.color, letterSpacing: -0.5 }}>{k.value}</div>
            <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Overall progress bar */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12,
        padding: "16px 20px", marginBottom: 16,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: "var(--text-0)" }}>
            Edicom & Télécontact Digital Transformation
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ padding: "4px 12px", borderRadius: 6, border: "1px solid var(--border-2)", background: "transparent", color: "var(--text-2)", fontSize: 11, cursor: "pointer" }}>
              Export PDF
            </button>
            <button style={{ padding: "4px 12px", borderRadius: 6, border: "none", background: "var(--accent)", color: "#fff", fontSize: 11, cursor: "pointer" }}>
              Executive View
            </button>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <ProgressBar value={64} color="blue" height={6} />
          {/* Phase markers */}
          {[25, 50, 75].map((p, i) => (
            <div key={p} style={{
              position: "absolute", left: `${p}%`, top: -3,
              width: 12, height: 12, borderRadius: "50%", border: "2px solid var(--bg-2)",
              background: p <= 64 ? "var(--teal)" : "var(--bg-5)",
              transform: "translateX(-50%)",
            }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {PHASES.map((ph) => (
            <div key={ph.name} style={{ fontSize: 8.5, color: "var(--text-3)", textAlign: "center" }}>
              {ph.period.split(" → ")[0]}
            </div>
          ))}
          <div style={{ fontSize: 8.5, color: "var(--text-3)" }}>JUN 2026</div>
        </div>
      </div>

      {/* Phases */}
      {PHASES.map((phase, phaseIdx) => (
        <div
          key={phase.name}
          style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: 14, padding: 18, marginBottom: 12,
            borderLeftWidth: 3, borderLeftColor: phase.color,
            opacity: phase.status === "vision" ? 0.6 : 1,
          }}
        >
          {/* Phase header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: "var(--text-0)" }}>{phase.name}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--font-dm-mono)", marginTop: 2 }}>{phase.period}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 120 }}>
                <ProgressBar value={phase.progress} color={phase.color} />
              </div>
              <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 12, fontWeight: 600, color: phase.color }}>{phase.progress}%</span>
              <span style={{
                fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                textTransform: "uppercase", letterSpacing: "0.4px",
                background: phase.status === "done" ? "var(--green-dim)" :
                             phase.status === "active" ? "var(--accent-glow)" :
                             phase.status === "planned" ? "var(--purple-dim)" : "var(--bg-4)",
                color: phase.status === "done" ? "var(--green)" :
                       phase.status === "active" ? "var(--accent-2)" :
                       phase.status === "planned" ? "var(--purple)" : "var(--text-3)",
              }}>
                {phase.status === "done" ? "✓ Complete" : phase.status === "active" ? "● In Progress" : phase.status === "planned" ? "Planned" : "Vision"}
              </span>
            </div>
          </div>

          {/* Milestones */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
            {phase.milestones.map((ms) => (
              <div
                key={ms.name}
                style={{
                  background: ms.done ? "var(--green-dim)" : ms.active ? "var(--accent-glow)" : "var(--bg-3)",
                  border: `1px solid ${ms.done ? "rgba(62,207,142,0.2)" : ms.active ? "rgba(79,126,255,0.3)" : "var(--border)"}`,
                  borderRadius: 8, padding: 10, textAlign: "center",
                  animation: ms.active ? "pulse 2s infinite" : undefined,
                }}
              >
                <div style={{ fontSize: 16, marginBottom: 5 }}>{ms.icon}</div>
                <div style={{ fontSize: 9.5, color: ms.done ? "var(--green)" : ms.active ? "var(--accent-2)" : "var(--text-2)", fontWeight: 500, lineHeight: 1.35, marginBottom: 4 }}>
                  {ms.name}
                </div>
                <div style={{
                  fontSize: 8.5, fontFamily: "var(--font-dm-mono)",
                  color: ms.done ? "var(--teal)" : ms.active ? "var(--accent)" : "var(--text-3)",
                }}>{ms.date}</div>
                {ms.done && <div style={{ marginTop: 4, fontSize: 10, color: "var(--teal)" }}>✓</div>}
                {ms.active && <div style={{ marginTop: 4, fontSize: 9, color: "var(--accent-2)" }}>⬤ Active</div>}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Dependencies */}
      <Panel>
        <PanelHeader>
          <PanelTitle>Critical Dependencies & Risks</PanelTitle>
          <span style={{ fontSize: 9, color: "var(--coral)" }}>2 blocking · 3 at risk</span>
        </PanelHeader>
        <PanelBody style={{ padding: "8px 16px" }}>
          {[
            { blocker: "WhatsApp Bot retraining", blocks: "Phase 2 completion", risk: "High", color: "var(--coral)" },
            { blocker: "Taxonomy coverage 65%", blocks: "WhatsApp routing accuracy", risk: "High", color: "var(--coral)" },
            { blocker: "FMC validation queue", blocks: "BI-Edicom freshness", risk: "Medium", color: "var(--amber)" },
            { blocker: "XY API quota management", blocks: "Enrichment pipeline continuity", risk: "Medium", color: "var(--amber)" },
            { blocker: "Fabricant model retraining", blocks: "Phase 3 detection accuracy", risk: "Low", color: "var(--green)" },
          ].map((d, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "9px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 11, fontWeight: 500, color: "var(--text-0)" }}>{d.blocker}</span>
                <span style={{ fontSize: 10, color: "var(--text-3)", marginLeft: 8 }}>→ blocks: {d.blocks}</span>
              </div>
              <span style={{
                fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99,
                color: d.color, background: `${d.color}20`, border: `1px solid ${d.color}30`,
                textTransform: "uppercase", letterSpacing: "0.4px",
              }}>{d.risk} Risk</span>
            </div>
          ))}
        </PanelBody>
      </Panel>
    </div>
  );
}
