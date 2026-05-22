"use client";
import { useRouter } from "next/navigation";
import { SYSTEMS, IMMEDIATE_ACTIONS } from "@/lib/data";
import { Panel, PanelHeader, PanelTitle, PanelBody, ProgressBar, KpiCard, SectionHeader } from "@/components/ui";

export default function OwnershipPage() {
  const router = useRouter();
  const metCount = SYSTEMS.filter(s => s.ownerTargetMet).length;
  const notMetCount = SYSTEMS.filter(s => !s.ownerTargetMet).length;

  return (
    <div>
      <SectionHeader title="Ownership KPIs — Objectifs Binaires" subtitle="Clé 4 · Chaque système a un owner unique avec un objectif binaire publié chaque semaine" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="Objectifs atteints" value={`${metCount}`} sub={`/${SYSTEMS.length}`} delta="Cette semaine" up={true} glowColor="#3ECF8E" />
        <KpiCard label="Objectifs non atteints" value={`${notMetCount}`} delta="Action requise" up={false} glowColor="#FF4567" />
        <KpiCard label="P0 bloqués" value="2" delta="Escalade en cours" up={false} glowColor="#FF6B6B" />
        <KpiCard label="Taux accountability" value={`${Math.round((metCount / SYSTEMS.length) * 100)}%`} delta="vs 100% cible" up={metCount === SYSTEMS.length} glowColor="#4F7EFF" />
      </div>

      {/* Owner cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 16 }}>
        {SYSTEMS.map(s => (
          <div key={s.id} onClick={() => router.push(`/systems/${s.id}`)} style={{
            background: "var(--bg-2)", border: `2px solid ${s.ownerTargetMet ? "rgba(62,207,142,0.25)" : "rgba(255,69,103,0.35)"}`,
            borderRadius: 12, padding: "16px 18px", cursor: "pointer",
            transition: "all .2s", position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 3,
              background: s.ownerTargetMet ? "var(--green)" : "var(--crimson)",
            }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
                  background: `${s.color}20`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: s.color,
                }}>{s.ownerInitials}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: "var(--text-0)" }}>{s.owner}</div>
                  <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 1 }}>{s.name} · {s.team}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 28, marginBottom: 2 }}>{s.ownerTargetMet ? "✅" : "🔴"}</div>
                <div style={{ fontSize: 9, fontWeight: 700, color: s.ownerTargetMet ? "var(--green)" : "var(--crimson)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {s.ownerTargetMet ? "Atteint" : "Non atteint"}
                </div>
              </div>
            </div>

            <div style={{
              background: s.ownerTargetMet ? "var(--green-dim)" : "var(--crimson-dim)",
              border: `1px solid ${s.ownerTargetMet ? "rgba(62,207,142,0.2)" : "rgba(255,69,103,0.2)"}`,
              borderRadius: 8, padding: "10px 14px", marginBottom: 12,
            }}>
              <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 }}>Objectif binaire semaine</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: s.ownerTargetMet ? "var(--green)" : "var(--crimson)" }}>{s.ownerTarget}</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
              {s.metrics.map(m => (
                <div key={m.label}>
                  <div style={{ fontFamily: "var(--font-syne)", fontSize: 16, fontWeight: 700, color: "var(--text-0)", letterSpacing: -0.5 }}>{m.value}</div>
                  <div style={{ fontSize: 8.5, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{m.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, marginBottom: 4 }}>
                <span style={{ color: "var(--text-2)" }}>Progression système</span>
                <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-0)" }}>{s.progress}%</span>
              </div>
              <ProgressBar value={s.progress} color={s.status === "critical" ? "#FF6B6B" : s.color} />
            </div>

            {!s.ownerTargetMet && (
              <div style={{ marginTop: 10, fontSize: 9.5, color: "var(--crimson)", fontStyle: "italic" }}>
                → {s.aiNote}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Plan d'action immédiat complet */}
      <Panel>
        <PanelHeader>
          <PanelTitle>Plan d'Action Immédiat — 10 Actions Cette Semaine</PanelTitle>
          <span style={{ fontSize: 9, color: "var(--text-3)" }}>Section 5 du Cahier des Charges</span>
        </PanelHeader>
        <PanelBody style={{ padding: "8px 0" }}>
          {IMMEDIATE_ACTIONS.map((a, i) => (
            <div key={i} style={{
              display: "flex", gap: 12, padding: "11px 16px",
              borderBottom: i < IMMEDIATE_ACTIONS.length - 1 ? "1px solid var(--border)" : "none",
              background: a.done ? "transparent" : a.priority === "P0" ? "rgba(255,69,103,0.04)" : "transparent",
              opacity: a.done ? 0.5 : 1,
            }}>
              <span style={{ fontSize: 14, flexShrink: 0 }}>{a.done ? "✅" : a.priority === "P0" ? "🔴" : "⬜"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: a.done ? "var(--text-3)" : "var(--text-0)", fontWeight: a.done ? 400 : 500, textDecoration: a.done ? "line-through" : "none", lineHeight: 1.4 }}>{a.action}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 3 }}>
                  <span style={{ fontSize: 9, color: "var(--text-3)" }}>Owner: {a.owner}</span>
                  <span style={{ fontSize: 9, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>{a.delay}</span>
                </div>
              </div>
              <span style={{
                fontSize: 8, fontWeight: 700, padding: "3px 7px", borderRadius: 5, alignSelf: "flex-start", flexShrink: 0,
                background: a.priority === "P0" ? "var(--crimson-dim)" : a.priority === "P1" ? "var(--amber-dim)" : "var(--bg-4)",
                color: a.priority === "P0" ? "var(--crimson)" : a.priority === "P1" ? "var(--amber)" : "var(--text-3)",
              }}>{a.priority}</span>
            </div>
          ))}
        </PanelBody>
      </Panel>
    </div>
  );
}
