"use client";
import { useState } from "react";
import { TELECONTACT_PROJECT } from "@/lib/data";
import { Panel, PanelHeader, PanelTitle, PanelBody, Badge, ProgressBar, SectionHeader, KpiCard } from "@/components/ui";

const PRIORITY_COLORS: Record<string, string> = { P0: "#FF4567", P1: "#F5A623", P2: "#667095", P3: "#3A4468" };
const PRIORITY_BG: Record<string, string> = { P0: "var(--crimson-dim)", P1: "var(--amber-dim)", P2: "var(--bg-4)", P3: "var(--bg-3)" };

export default function ProjectsPage() {
  const [openPhase, setOpenPhase] = useState<string | null>("P0");
  const [openMS, setOpenMS] = useState<string | null>("MS-01");
  const proj = TELECONTACT_PROJECT;

  const totalTasks = proj.phases.flatMap(p => p.milestones.flatMap(m => m.tasks)).length;
  const doneTasks = proj.phases.flatMap(p => p.milestones.flatMap(m => m.tasks)).filter(t => t.status === "done").length;

  return (
    <div>
      <SectionHeader title="Module Gestion de Projets" subtitle="Section 2 du Cahier des Charges · Eddy 2.0 · Phases → Milestones → Tâches" />

      {/* Project header */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border-2)", borderRadius: 14,
        padding: "20px 24px", marginBottom: 16, position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "#9B6DFF", filter: "blur(60px)", opacity: 0.06 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, color: "var(--text-3)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 5 }}>P0 · STRATÉGIQUE · {proj.status}</div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 800, color: "var(--text-0)", letterSpacing: -0.5, marginBottom: 4 }}>{proj.title}</div>
            <div style={{ fontSize: 11, color: "var(--text-2)", maxWidth: 600, lineHeight: 1.6 }}>{proj.objective}</div>
          </div>
          <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 28, fontWeight: 800, color: "var(--accent-2)", letterSpacing: -1 }}>{doneTasks}</div>
              <div style={{ fontSize: 9, color: "var(--text-3)" }}>tâches terminées</div>
            </div>
            <div style={{ width: 1, background: "var(--border)" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 28, fontWeight: 800, color: "var(--text-0)", letterSpacing: -1 }}>{totalTasks}</div>
              <div style={{ fontSize: 9, color: "var(--text-3)" }}>tâches totales</div>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
          {[
            { l: "Owner DG", v: proj.owner }, { l: "Durée", v: proj.duration },
            { l: "Priorité", v: proj.priority }, { l: "Dernière MAJ", v: proj.lastUpdate },
          ].map(s => (
            <div key={s.l} style={{ background: "var(--bg-3)", borderRadius: 8, padding: "10px 12px", border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 3 }}>{s.l}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-0)" }}>{s.v}</div>
            </div>
          ))}
        </div>
        {/* Gantt bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--text-3)", marginBottom: 6 }}>
            <span>Juin 2026</span><span>Août 2026</span><span>Oct 2026</span><span>Déc 2026</span>
          </div>
          <div style={{ display: "flex", gap: 3, height: 12 }}>
            {proj.phases.map((ph, i) => (
              <div key={ph.id} style={{ flex: 1, background: ph.status === "initialisation" ? "var(--amber)" : "var(--bg-5)", borderRadius: 3, opacity: 0.7 }} title={ph.name} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
            {proj.phases.map(ph => (
              <div key={ph.id} style={{ flex: 1, fontSize: 8, color: "var(--text-3)", textAlign: "center" }}>{ph.id}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Phases */}
      {proj.phases.map((phase) => (
        <div key={phase.id} style={{
          background: "var(--bg-2)", border: "1px solid var(--border)",
          borderRadius: 12, marginBottom: 10, overflow: "hidden",
        }}>
          {/* Phase header */}
          <div
            onClick={() => setOpenPhase(openPhase === phase.id ? null : phase.id)}
            style={{
              padding: "14px 18px", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 14,
              background: openPhase === phase.id ? "var(--surface)" : "transparent",
              borderLeft: `4px solid ${phase.status === "initialisation" ? "var(--amber)" : phase.status === "planned" ? "var(--bg-5)" : "var(--text-3)"}`,
            }}
          >
            <div style={{ fontSize: 18 }}>{openPhase === phase.id ? "▼" : "▶"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: "var(--text-0)" }}>{phase.name}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--font-mono)", marginTop: 2 }}>{phase.period} · {phase.milestones.length} milestones · {phase.milestones.flatMap(m => m.tasks).length} tâches</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 100 }}><ProgressBar value={phase.progress} color={phase.status === "initialisation" ? "#F5A623" : "#667095"} /></div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-2)", fontWeight: 600 }}>{phase.progress}%</span>
              <span style={{
                fontSize: 8.5, fontWeight: 700, padding: "3px 8px", borderRadius: 99, textTransform: "uppercase",
                background: phase.status === "initialisation" ? "var(--amber-dim)" : "var(--bg-4)",
                color: phase.status === "initialisation" ? "var(--amber)" : "var(--text-3)",
              }}>{phase.status}</span>
            </div>
          </div>

          {/* Milestones */}
          {openPhase === phase.id && (
            <div style={{ padding: "0 18px 14px" }}>
              {phase.milestones.map((ms) => (
                <div key={ms.id} style={{
                  background: "var(--bg-3)", border: "1px solid var(--border)", borderRadius: 10, marginTop: 10,
                }}>
                  {/* Milestone header */}
                  <div
                    onClick={() => setOpenMS(openMS === ms.id ? null : ms.id)}
                    style={{
                      padding: "11px 14px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 12, color: "var(--text-3)" }}>{openMS === ms.id ? "▼" : "▶"}</span>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--accent-2)", fontWeight: 700, marginRight: 8 }}>{ms.id}</span>
                      <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-0)" }}>{ms.name}</span>
                    </div>
                    <div style={{ fontSize: 9, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>Cible: {ms.target}</div>
                    <span style={{
                      fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                      background: "var(--bg-4)", color: "var(--text-3)", textTransform: "uppercase",
                    }}>{ms.tasks.length} tâches</span>
                  </div>

                  {/* Tasks */}
                  {openMS === ms.id && (
                    <div style={{ borderTop: "1px solid var(--border)" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                          <tr>
                            {["Réf.", "Priorité", "Description", "Owner", "Effort", "Statut"].map(h => (
                              <th key={h} style={{ fontSize: 8, color: "var(--text-3)", padding: "8px 12px", textAlign: "left", borderBottom: "1px solid var(--border)", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {ms.tasks.map((task, i) => (
                            <tr key={task.ref} style={{ borderBottom: i < ms.tasks.length - 1 ? "1px solid var(--border)" : "none" }}>
                              <td style={{ padding: "9px 12px", fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-2)", whiteSpace: "nowrap" }}>{task.ref}</td>
                              <td style={{ padding: "9px 12px", whiteSpace: "nowrap" }}>
                                <span style={{
                                  fontSize: 8.5, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                                  background: PRIORITY_BG[task.priority], color: PRIORITY_COLORS[task.priority],
                                }}>{task.priority}</span>
                              </td>
                              <td style={{ padding: "9px 12px", fontSize: 10.5, color: "var(--text-1)", lineHeight: 1.4, maxWidth: 380 }}>{task.desc}</td>
                              <td style={{ padding: "9px 12px", fontSize: 10, color: "var(--text-2)", whiteSpace: "nowrap" }}>{task.owner}</td>
                              <td style={{ padding: "9px 12px", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-3)", whiteSpace: "nowrap" }}>{task.effort}</td>
                              <td style={{ padding: "9px 12px", whiteSpace: "nowrap" }}>
                                <span style={{
                                  fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                                  background: task.status === "done" ? "var(--green-dim)" : task.status === "inprogress" ? "var(--accent-glow)" : "var(--bg-4)",
                                  color: task.status === "done" ? "var(--green)" : task.status === "inprogress" ? "var(--accent-2)" : "var(--text-3)",
                                }}>
                                  {task.status === "done" ? "✓ Livré" : task.status === "inprogress" ? "En cours" : "À faire"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
