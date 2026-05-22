"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SYSTEMS, VELOCITY_KPI, IMMEDIATE_ACTIONS } from "@/lib/data";
import { KpiCard, Panel, PanelHeader, PanelTitle, PanelBody, AlertCard, Badge, ProgressBar, SectionHeader, Sparkline } from "@/components/ui";

type Mode = "strategique" | "operationnel" | "technique";

const MODE_CONFIG = {
  strategique: { label: "Stratégique", sub: "Vision mensuelle · ROI · Pipeline · 90 jours", color: "#9B6DFF" },
  operationnel: { label: "Opérationnel", sub: "KPIs hebdomadaires · Blockers · Ownership", color: "#4F7EFF" },
  technique: { label: "Technique", sub: "Alertes P0/P1 · API quotas · Anomalies data", color: "#F5A623" },
};

export default function Dashboard() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("operationnel");

  return (
    <div>
      {/* Mode selector — Clé 2 */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--text-3)", letterSpacing: "1px", textTransform: "uppercase" }}>Niveau de lecture:</div>
        <div style={{ display: "flex", gap: 4, padding: 4, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 10 }}>
          {(Object.entries(MODE_CONFIG) as [Mode, typeof MODE_CONFIG[Mode]][]).map(([key, cfg]) => (
            <button key={key} onClick={() => setMode(key)} style={{
              padding: "5px 14px", borderRadius: 7, border: "none", fontSize: 11, cursor: "pointer",
              background: mode === key ? cfg.color : "transparent",
              color: mode === key ? "#fff" : "var(--text-2)",
              fontFamily: "inherit", fontWeight: mode === key ? 600 : 400,
              transition: "all .2s",
            }}>{cfg.label}</button>
          ))}
        </div>
        <div style={{ fontSize: 10, color: "var(--text-3)" }}>{MODE_CONFIG[mode].sub}</div>
      </div>

      {/* ── KPI MAÎTRE — Lead-to-RDV Velocity (Clé 3) — always visible ── */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border-2)",
        borderRadius: 14, padding: "18px 24px", marginBottom: 16,
        display: "flex", alignItems: "center", gap: 24, position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -30, left: -30, width: 160, height: 160,
          borderRadius: "50%", background: "#9B6DFF", filter: "blur(60px)", opacity: 0.07,
        }} />
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: "var(--purple)", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>
            ✦ KPI MAÎTRE — CLÉ 3
          </div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 11, fontWeight: 600, color: "var(--text-2)", marginBottom: 2 }}>
            Lead-to-RDV Velocity
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--text-3)" }}>
            {VELOCITY_KPI.formula}
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "var(--font-syne)", fontSize: 52, fontWeight: 800, letterSpacing: -3,
            color: VELOCITY_KPI.value >= VELOCITY_KPI.target ? "var(--green)" : "var(--coral)",
            lineHeight: 1,
          }}>{VELOCITY_KPI.value}</div>
          <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.8px", marginTop: 3 }}>leads/jour → RDV</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 6 }}>
            <span style={{ color: "var(--text-2)" }}>Progression vs cible {VELOCITY_KPI.target}</span>
            <span style={{ fontFamily: "var(--font-mono)", color: VELOCITY_KPI.value >= VELOCITY_KPI.target ? "var(--green)" : "var(--coral)" }}>
              {((VELOCITY_KPI.value / VELOCITY_KPI.target) * 100).toFixed(0)}%
            </span>
          </div>
          <ProgressBar value={(VELOCITY_KPI.value / VELOCITY_KPI.target) * 100} color={VELOCITY_KPI.value >= VELOCITY_KPI.target ? "#3ECF8E" : "#FF6B6B"} height={5} />
          <div style={{ marginTop: 10, display: "flex", gap: 16 }}>
            {[{ l: "Leads qualifiés", v: `${VELOCITY_KPI.leadsQualifies}` }, { l: "Taux conv. RDV", v: `${(VELOCITY_KPI.tauxConversionRDV * 100).toFixed(0)}%` }, { l: "Délai moyen", v: `${VELOCITY_KPI.delaiMoyen}j` }].map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, color: "var(--text-0)" }}>{s.v}</div>
                <div style={{ fontSize: 8.5, color: "var(--text-3)" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 9, color: "var(--text-3)", marginBottom: 5 }}>Tendance 7j</div>
          <Sparkline data={VELOCITY_KPI.trend} color="#9B6DFF" />
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 18, fontWeight: 700, color: "var(--amber)" }}>Cible</div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 28, fontWeight: 800, color: "var(--amber)", letterSpacing: -1 }}>{VELOCITY_KPI.target}</div>
          <div style={{ fontSize: 9, color: "var(--text-3)" }}>hebdomadaire DG</div>
        </div>
      </div>

      {/* ── STRATÉGIQUE MODE ── */}
      {mode === "strategique" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
            <KpiCard label="ROI Global Transformation" value="4.0×" delta="vs investissement Q2" up={true} glowColor="#9B6DFF" />
            <KpiCard label="Revenue Influencé" value="4.2M" sub=" MAD" delta="+18% vs Q1" up={true} glowColor="#00D4AA" />
            <KpiCard label="Pipeline Qualifié" value="12.4M" sub=" MAD" delta="Actif" up={true} glowColor="#4F7EFF" />
            <KpiCard label="Avancement Phase 2" value="68%" delta="J+44 avant Q3" up={true} glowColor="#F5A623" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
            <Panel>
              <PanelHeader><PanelTitle>Vision 90 jours — Q2 → Q3 2025</PanelTitle><Badge type="ai">Stratégique</Badge></PanelHeader>
              <PanelBody>
                {[
                  { phase: "Phase 2 en cours", milestone: "WhatsApp bot 60% + Taxonomy 65%", date: "01/06/2025", status: "critical", pct: 68 },
                  { phase: "Phase 3 déclenchement", milestone: "Marketplace WhatsApp + Fabricant full rollout", date: "01/07/2025", status: "planned", pct: 15 },
                  { phase: "Q3 Milestone", milestone: "Intégration complète 7 systèmes", date: "01/09/2025", status: "planned", pct: 0 },
                  { phase: "Télécontact.ma", milestone: "Audit & Vision Produit", date: "30/06/2026", status: "initialisation", pct: 0 },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.status === "critical" ? "var(--coral)" : item.status === "planned" ? "var(--text-3)" : "var(--amber)", flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-0)", marginBottom: 3 }}>{item.phase} — {item.milestone}</div>
                      <ProgressBar value={item.pct} color={item.status === "critical" ? "#FF6B6B" : "#4F7EFF"} />
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-3)", flexShrink: 0 }}>{item.date}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: item.status === "critical" ? "var(--coral)" : "var(--text-2)", flexShrink: 0 }}>{item.pct}%</div>
                  </div>
                ))}
              </PanelBody>
            </Panel>
            <Panel>
              <PanelHeader><PanelTitle>Customer Health & Revenue Réel</PanelTitle></PanelHeader>
              <PanelBody style={{ padding: "10px 14px" }}>
                {[
                  { l: "CA Réel signé (vs pipeline)", v: "1.8M MAD", c: "var(--teal)" },
                  { l: "Taux renouvellement clients", v: "87%", c: "var(--green)" },
                  { l: "Churn rate mensuel", v: "4.2%", c: "var(--amber)" },
                  { l: "Top 20 comptes — valeur", v: "2.4M MAD", c: "var(--accent-2)" },
                  { l: "NPS Score", v: "42", c: "var(--green)" },
                  { l: "Marge par source lead", v: "38%", c: "var(--teal)" },
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 5 ? "1px solid var(--border)" : "none" }}>
                    <span style={{ fontSize: 10.5, color: "var(--text-2)" }}>{s.l}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 11, color: s.c }}>{s.v}</span>
                  </div>
                ))}
              </PanelBody>
            </Panel>
          </div>
        </>
      )}

      {/* ── OPÉRATIONNEL MODE ── */}
      {mode === "operationnel" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 14 }}>
            <KpiCard label="Systèmes actifs" value="7" sub="/7" delta="Tous en ligne" up={true} glowColor="#4F7EFF" />
            <KpiCard label="Entreprises enrichies" value="38k" delta="+2,140 cette semaine" up={true} glowColor="#00D4AA" />
            <KpiCard label="Leads générés" value="1,847" delta="+312 MTD" up={true} glowColor="#F5A623" />
            <KpiCard label="Confiance AI" value="87%" delta="+3.2% vs semaine dernière" up={true} glowColor="#9B6DFF" />
            <KpiCard label="Transformation" value="64%" delta="Phase 2 en cours" up={true} glowColor="#FF6B6B" />
          </div>

          {/* Clé 4 — Ownership targets */}
          <div style={{ marginBottom: 14 }}>
            <SectionHeader title="Ownership KPIs — Objectifs Binaires Semaine" subtitle="Clé 4 · Chaque owner a un objectif binaire publié" action="Vue complète" onAction={() => router.push("/ownership")} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8 }}>
              {SYSTEMS.filter(s => s.owner !== "Data Team").map(s => (
                <div key={s.id} style={{
                  background: s.ownerTargetMet ? "var(--green-dim)" : "var(--crimson-dim)",
                  border: `1px solid ${s.ownerTargetMet ? "rgba(62,207,142,0.25)" : "rgba(255,69,103,0.3)"}`,
                  borderRadius: 10, padding: "12px 14px",
                  cursor: "pointer",
                }} onClick={() => router.push(`/systems/${s.id}`)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <span style={{ fontSize: 16 }}>{s.icon}</span>
                    <span style={{ fontSize: 14 }}>{s.ownerTargetMet ? "✅" : "🔴"}</span>
                  </div>
                  <div style={{ fontFamily: "var(--font-syne)", fontSize: 10.5, fontWeight: 700, color: "var(--text-0)", marginBottom: 2 }}>{s.owner}</div>
                  <div style={{ fontSize: 9, color: s.ownerTargetMet ? "var(--green)" : "var(--crimson)", fontWeight: 600, lineHeight: 1.3 }}>{s.ownerTarget}</div>
                  <div style={{ marginTop: 6, fontSize: 8.5, color: "var(--text-3)" }}>{s.ownerTargetMet ? "✓ Atteint" : "✗ Non atteint"}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
            <div>
              {/* Clé 7 — Actions critiques */}
              <div style={{
                background: "var(--crimson-dim)", border: "2px solid rgba(255,69,103,0.3)",
                borderRadius: 12, padding: "14px 16px", marginBottom: 10,
              }}>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 800, color: "var(--crimson)", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                  🔴 CLÉ 7 — DÉBLOCAGE GOULOTS Q2 — 2 ACTIONS CRITIQUES IMMÉDIATES
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div style={{ background: "var(--bg-2)", borderRadius: 8, padding: 12, border: "1px solid rgba(255,69,103,0.2)" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "var(--crimson)", marginBottom: 5, letterSpacing: "0.5px" }}>ACTION A — URGENT</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-0)", marginBottom: 5, lineHeight: 1.4 }}>Réentraîner WhatsApp Bot</div>
                    <div style={{ fontSize: 9.5, color: "var(--text-2)", lineHeight: 1.5 }}>34%→60% débloque 147 leads dormants + routing downstream → +34 RDV + ~230k MAD pipeline</div>
                    <div style={{ marginTop: 8, fontSize: 9, color: "var(--text-3)" }}>Owner: A. Khalil</div>
                  </div>
                  <div style={{ background: "var(--bg-2)", borderRadius: 8, padding: 12, border: "1px solid rgba(245,166,35,0.2)" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "var(--amber)", marginBottom: 5, letterSpacing: "0.5px" }}>ACTION B — J+5</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-0)", marginBottom: 5, lineHeight: 1.4 }}>Taxonomy coverage 65%</div>
                    <div style={{ fontSize: 9.5, color: "var(--text-2)", lineHeight: 1.5 }}>58%→65% débloque 2 systèmes + conditionne passage Phase 3 Marketplace + Fabricant rollout</div>
                    <div style={{ marginTop: 8, fontSize: 9, color: "var(--text-3)" }}>Owner: Y. Mansour · Deadline: 01/06</div>
                  </div>
                </div>
              </div>

              <AlertCard type="critical" title="P0 — WhatsApp qualification 34% vs 60% cible" body="Bot training dataset insuffisant pour diversité secteurs. Cascade: 147 leads dormants bloqués. Pipeline potentiel: ~230k MAD." meta="WhatsApp Lead System · 2 min ago · Escalade auto envoyée à A. Khalil" icon="🔴" onClick={() => router.push("/systems/whatsapp")} />
              <AlertCard type="critical" title="P0 — FMC 3 formulaires bloqués >24h" body="Objectif owner H. Radi (0 form bloquée >24h) NON ATTEINT. 48h cascade risk sur BI-Edicom. SLA breach: 18min vs 15min cible." meta="FMC Form System · 8 min ago · Escalade requise" icon="🔴" onClick={() => router.push("/systems/fmc")} />
              <AlertCard type="warning" title="P1 — XY API quota 78% — cible <70%" body="Objectif N. El Fassi non atteint. Planifier batchs nocturnes avant 14h. Fallback Nominatim disponible." meta="XY Enrichment · 24 min ago" onClick={() => router.push("/systems/xy")} />
              <AlertCard type="warning" title="P1 — Taxonomy 58% — 7pts manquants avant 01/06" body="Objectif Y. Mansour ≥65% avant 01/06 en risque. Débloque WhatsApp routing + Phase 3." meta="Taxonomy System · 1h ago" onClick={() => router.push("/systems/taxonomy")} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Panel>
                <PanelHeader><PanelTitle>Pipeline Causal — Clé 1</PanelTitle><span style={{ fontSize: 8, color: "var(--teal)", fontWeight: 700, letterSpacing: "1px" }}>SLA: 15MIN</span></PanelHeader>
                <PanelBody style={{ padding: "10px 14px" }}>
                  {SYSTEMS.slice().reverse().map((s, i) => (
                    <div key={s.id} style={{
                      display: "flex", alignItems: "center", gap: 8, padding: "7px 0",
                      borderBottom: i < SYSTEMS.length - 1 ? "1px solid var(--border)" : "none",
                      cursor: "pointer",
                    }} onClick={() => router.push(`/systems/${s.id}`)}>
                      <span style={{ fontSize: 12 }}>{s.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 10, fontWeight: 500, color: "var(--text-1)" }}>{s.name}</div>
                        <div style={{ fontSize: 8.5, color: "var(--text-3)" }}>SLA: {s.slaScore}% · Output: {s.qualityOutput}%</div>
                      </div>
                      <div style={{
                        width: 7, height: 7, borderRadius: "50%", flexShrink: 0,
                        background: s.status === "critical" ? "var(--crimson)" : s.status === "warning" ? "var(--amber)" : "var(--green)",
                      }} />
                    </div>
                  ))}
                </PanelBody>
              </Panel>
              <Panel>
                <PanelHeader><PanelTitle>Plan d'Action Immédiat</PanelTitle><Badge type="critical">10 actions</Badge></PanelHeader>
                <PanelBody style={{ padding: "8px 12px" }}>
                  {IMMEDIATE_ACTIONS.slice(0, 5).map((a, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, padding: "7px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none", alignItems: "flex-start" }}>
                      <span style={{ fontSize: 10, flexShrink: 0 }}>{a.done ? "✅" : "⬜"}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 9.5, color: a.done ? "var(--text-3)" : "var(--text-1)", lineHeight: 1.4, textDecoration: a.done ? "line-through" : "none" }}>{a.action}</div>
                        <div style={{ fontSize: 8.5, color: "var(--text-3)", marginTop: 2 }}>{a.owner} · {a.delay}</div>
                      </div>
                      <span style={{
                        fontSize: 7.5, fontWeight: 700, padding: "2px 5px", borderRadius: 4, flexShrink: 0,
                        background: a.priority === "P0" ? "var(--crimson-dim)" : a.priority === "P1" ? "var(--amber-dim)" : "var(--bg-4)",
                        color: a.priority === "P0" ? "var(--crimson)" : a.priority === "P1" ? "var(--amber)" : "var(--text-3)",
                      }}>{a.priority}</span>
                    </div>
                  ))}
                  <button onClick={() => router.push("/projects")} style={{ width: "100%", marginTop: 8, padding: "5px 0", borderRadius: 6, border: "1px solid var(--border-2)", background: "transparent", color: "var(--accent-2)", fontSize: 10, cursor: "pointer" }}>
                    Voir toutes les actions →
                  </button>
                </PanelBody>
              </Panel>
            </div>
          </div>
        </>
      )}

      {/* ── TECHNIQUE MODE ── */}
      {mode === "technique" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
            <KpiCard label="Blockers P0 actifs" value="2" delta="Action immédiate" up={false} glowColor="#FF4567" />
            <KpiCard label="SLA Pipeline Global" value="74%" delta="Cible: 95%" up={false} glowColor="#F5A623" />
            <KpiCard label="API Quotas OK" value="5/7" delta="XY + FMC en alerte" up={false} glowColor="#FF6B6B" />
            <KpiCard label="Uptime Systèmes" value="99.7%" delta="Tous opérationnels" up={true} glowColor="#3ECF8E" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <Panel>
              <PanelHeader><PanelTitle>Alertes Temps Réel — P0 / P1 / P2</PanelTitle></PanelHeader>
              <div>
                {[
                  { sev: "P0", color: "var(--crimson)", bg: "var(--crimson-dim)", system: "WhatsApp Lead", msg: "Qualification rate: 34% vs 60% — Bot retraining required NOW", time: "2m ago" },
                  { sev: "P0", color: "var(--crimson)", bg: "var(--crimson-dim)", system: "FMC Forms", msg: "3 formulaires bloqués >24h — SLA breach — Escalade owner", time: "8m ago" },
                  { sev: "P1", color: "var(--amber)", bg: "var(--amber-dim)", system: "XY Enrichment", msg: "API quota: 78% — Cible <70% — Planifier batchs nocturnes J+3", time: "24m ago" },
                  { sev: "P1", color: "var(--amber)", bg: "var(--amber-dim)", system: "Taxonomy", msg: "Coverage: 58% — 7pts manquants avant deadline 01/06", time: "1h ago" },
                  { sev: "P2", color: "var(--text-3)", bg: "var(--bg-3)", system: "Fabricant", msg: "Dataset: 62% — Seuil <65% déclenche alerte auto équipe data", time: "3h ago" },
                ].map((a, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "11px 16px", borderBottom: i < 4 ? "1px solid var(--border)" : "none", background: i < 2 ? a.bg : "transparent" }}>
                    <div style={{ width: 3, borderRadius: 2, background: a.color, flexShrink: 0, minHeight: 40 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 9, fontWeight: 700, color: a.color, fontFamily: "var(--font-mono)" }}>{a.sev} — {a.system}</span>
                        <span style={{ fontSize: 9, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>{a.time}</span>
                      </div>
                      <div style={{ fontSize: 10.5, color: "var(--text-1)" }}>{a.msg}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel>
              <PanelHeader><PanelTitle>API Quotas & Santé Technique</PanelTitle></PanelHeader>
              <PanelBody>
                {SYSTEMS.map((s, i) => (
                  <div key={s.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 3 }}>
                      <span style={{ color: "var(--text-1)", display: "flex", alignItems: "center", gap: 5 }}>
                        <span>{s.icon}</span> {s.name}
                      </span>
                      <div style={{ display: "flex", gap: 10 }}>
                        <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>SLA: <span style={{ color: s.slaScore < 70 ? "var(--coral)" : s.slaScore < 85 ? "var(--amber)" : "var(--green)" }}>{s.slaScore}%</span></span>
                        <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>OUT: <span style={{ color: s.qualityOutput < 70 ? "var(--coral)" : "var(--teal)" }}>{s.qualityOutput}%</span></span>
                      </div>
                    </div>
                    <div style={{ height: 3, background: "var(--bg-5)", borderRadius: 99, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${s.slaScore}%`, background: s.slaScore < 70 ? "var(--coral)" : s.slaScore < 85 ? "var(--amber)" : "var(--green)", borderRadius: 99 }} />
                    </div>
                  </div>
                ))}
              </PanelBody>
            </Panel>
          </div>
        </>
      )}

      {/* Systems quick view — always shown */}
      <SectionHeader title="Vue Rapide Systèmes" action="Registre complet" onAction={() => router.push("/systems")} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 }}>
        {SYSTEMS.map(s => (
          <div key={s.id} onClick={() => router.push(`/systems/${s.id}`)} style={{
            background: "var(--bg-2)", border: `1px solid ${s.status === "critical" ? "rgba(255,69,103,0.3)" : s.status === "warning" ? "rgba(245,166,35,0.2)" : "var(--border)"}`,
            borderRadius: 10, padding: "12px 10px", cursor: "pointer", textAlign: "center", transition: "all .2s",
          }}>
            <div style={{ fontSize: 20, marginBottom: 5 }}>{s.icon}</div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "var(--text-0)", marginBottom: 4, lineHeight: 1.2 }}>{s.name.split(" ")[0]}</div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 14, fontWeight: 700, color: s.status === "critical" ? "var(--coral)" : s.color, marginBottom: 6 }}>{s.progress}%</div>
            <ProgressBar value={s.progress} color={s.status === "critical" ? "#FF6B6B" : s.color} height={2} />
            <div style={{ marginTop: 6 }}>
              <span style={{
                fontSize: 7.5, fontWeight: 600, padding: "2px 5px", borderRadius: 99, textTransform: "uppercase",
                background: s.status === "live" ? "var(--green-dim)" : s.status === "critical" ? "var(--crimson-dim)" : s.status === "warning" ? "var(--amber-dim)" : "var(--bg-4)",
                color: s.status === "live" ? "var(--green)" : s.status === "critical" ? "var(--crimson)" : s.status === "warning" ? "var(--amber)" : "var(--text-3)",
              }}>{s.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
