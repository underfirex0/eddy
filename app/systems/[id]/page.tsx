"use client";
import { useParams, useRouter } from "next/navigation";
import { SYSTEMS, HEALTH_COLORS } from "@/lib/data";
import {
  Panel, PanelHeader, PanelTitle, PanelBody,
  Badge, StatusBadge, HealthBadge, ProgressBar, Funnel, Sparkline, AlertCard, KpiCard, Btn,
} from "@/components/ui";

export default function SystemDetail() {
  const params = useParams();
  const router = useRouter();
  const system = SYSTEMS.find((s) => s.id === params.id);

  if (!system) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
        <div style={{ fontFamily: "var(--font-syne)", fontSize: 18, color: "var(--text-0)" }}>System not found</div>
        <button onClick={() => router.push("/systems")} style={{ marginTop: 16, color: "var(--accent)", background: "none", border: "none", cursor: "pointer", fontSize: 12 }}>
          ← Back to Registry
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Back */}
      <button
        onClick={() => router.push("/systems")}
        style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-2)", fontSize: 11, marginBottom: 14, display: "flex", alignItems: "center", gap: 5 }}
      >
        ← Back to Systems Registry
      </button>

      {/* Header Card */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border)",
        borderRadius: 14, padding: 22, marginBottom: 16,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40, width: 220, height: 220,
          borderRadius: "50%", background: system.color, filter: "blur(60px)", opacity: 0.06,
        }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{ fontSize: 32 }}>{system.icon}</div>
              <div>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 24, fontWeight: 800, color: "var(--text-0)", letterSpacing: -0.5 }}>
                  {system.name}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2 }}>{system.type}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <StatusBadge status={system.status} />
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99, background: "var(--bg-4)", color: "var(--text-2)", border: "1px solid var(--border)", textTransform: "uppercase", letterSpacing: "0.4px" }}>
                Health: <HealthBadge grade={system.health} />
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 8.5, fontWeight: 600, padding: "2px 7px", borderRadius: 99, background: "var(--accent-glow)", color: "var(--accent-2)", border: "1px solid rgba(79,126,255,0.2)", textTransform: "uppercase", letterSpacing: "0.4px" }}>
                EDICOM PILOT
              </span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            {system.kpis.map((k) => (
              <div key={k.label} style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 700, color: k.up === false ? "var(--coral)" : system.color, letterSpacing: -0.5 }}>{k.value}</div>
                <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: 2 }}>{k.label}</div>
                {k.delta && <div style={{ fontSize: 9, color: k.up === false ? "var(--coral)" : "var(--green)", marginTop: 1 }}>{k.delta}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-2)", marginBottom: 6 }}>
            <span>Overall System Progress</span>
            <span style={{ fontFamily: "var(--font-dm-mono)", fontWeight: 600, color: "var(--text-0)" }}>{system.progress}%</span>
          </div>
          <ProgressBar value={system.progress} color={system.color} height={4} />
        </div>
      </div>

      {/* Main content */}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 14, marginBottom: 14 }}>
        {/* Funnel */}
        <Panel>
          <PanelHeader>
            <PanelTitle>Operational Funnel — Live</PanelTitle>
            <StatusBadge status={system.status} />
          </PanelHeader>
          <PanelBody>
            <Funnel steps={system.funnel} />
          </PanelBody>
        </Panel>

        {/* AI Insights */}
        <Panel>
          <PanelHeader>
            <PanelTitle style={{ color: "var(--accent-2)" } as React.CSSProperties}>✦ AI Intelligence</PanelTitle>
            <span style={{ fontSize: 9, color: "var(--purple)", fontWeight: 700, letterSpacing: "1px" }}>CLAUDE ENGINE</span>
          </PanelHeader>
          <PanelBody style={{ padding: "10px 14px" }}>
            {system.insights.map((insight, i) => (
              <div key={i} style={{
                background: "var(--bg-3)", border: "1px solid var(--border)",
                borderRadius: 7, padding: "9px 11px", marginBottom: 8,
                fontSize: 10.5, color: "var(--text-1)", lineHeight: 1.5,
              }}>
                {insight}
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>

      {/* Description + Weekly Chart + Ownership */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Panel>
          <PanelHeader><PanelTitle>System Description</PanelTitle></PanelHeader>
          <PanelBody>
            <p style={{ fontSize: 11, color: "var(--text-2)", lineHeight: 1.65 }}>{system.description}</p>
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
              <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 8 }}>Owner</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: `${system.color}30`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 10, fontWeight: 700, color: system.color,
                }}>{system.ownerInitials}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text-1)" }}>{system.owner}</div>
                  <div style={{ fontSize: 9, color: "var(--text-3)" }}>{system.team} · {system.lastActivity}</div>
                </div>
              </div>
            </div>
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader><PanelTitle>7-Day Activity</PanelTitle></PanelHeader>
          <PanelBody>
            <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
              <svg width="220" height="80" viewBox="0 0 220 80">
                {(() => {
                  const data = system.weeklyActivity;
                  const max = Math.max(...data);
                  const min = Math.min(...data);
                  const range = max - min || 1;
                  const pts = data.map((v, i) => {
                    const x = 10 + (i / (data.length - 1)) * 200;
                    const y = 10 + (1 - (v - min) / range) * 60;
                    return `${x},${y}`;
                  });
                  const areaPath = `M${pts[0]} ${pts.join(" L")} L${pts[pts.length - 1].split(",")[0]},75 L10,75 Z`;
                  return (
                    <>
                      <defs>
                        <linearGradient id={`grad-${system.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={system.color} stopOpacity="0.3" />
                          <stop offset="100%" stopColor={system.color} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={areaPath} fill={`url(#grad-${system.id})`} />
                      <polyline points={pts.join(" ")} fill="none" stroke={system.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                      {data.map((v, i) => {
                        const x = 10 + (i / (data.length - 1)) * 200;
                        const y = 10 + (1 - (v - min) / range) * 60;
                        return <circle key={i} cx={x} cy={y} r="3" fill={system.color} />;
                      })}
                    </>
                  );
                })()}
              </svg>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginTop: 4 }}>
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <div key={i} style={{ textAlign: "center", fontSize: 8.5, color: "var(--text-3)" }}>{d}</div>
              ))}
            </div>
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader><PanelTitle>System Health Score</PanelTitle></PanelHeader>
          <PanelBody style={{ textAlign: "center", padding: "20px 16px" }}>
            <div style={{
              fontFamily: "var(--font-syne)", fontSize: 52, fontWeight: 800, letterSpacing: -3,
              color: HEALTH_COLORS[system.health], lineHeight: 1,
            }}>
              {system.health}
            </div>
            <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 8, letterSpacing: "0.8px", textTransform: "uppercase" }}>Health Grade</div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { l: "Reliability", v: system.progress, c: "blue" },
                { l: "AI Confidence", v: 87, c: "purple" },
                { l: "Adoption", v: Math.round(system.progress * 0.85), c: "teal" },
                { l: "Data Quality", v: 79, c: "green" },
              ].map((m) => (
                <div key={m.l}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: "var(--text-2)", marginBottom: 3 }}>
                    <span>{m.l}</span>
                    <span style={{ fontFamily: "var(--font-dm-mono)" }}>{m.v}%</span>
                  </div>
                  <ProgressBar value={m.v} color={m.c} height={2} />
                </div>
              ))}
            </div>
          </PanelBody>
        </Panel>
      </div>

      {/* Alerts specific to this system */}
      {(system.status === "critical" || system.status === "warning") && (
        <Panel>
          <PanelHeader>
            <PanelTitle>System Alerts & Actions</PanelTitle>
            <StatusBadge status={system.status} />
          </PanelHeader>
          <PanelBody>
            <AlertCard
              type={system.status === "critical" ? "critical" : "warning"}
              title={system.aiNote}
              body={system.insights[0]}
              meta={`${system.name} · Live · Priority: ${system.status === "critical" ? "P0" : "P1"}`}
              icon={system.status === "critical" ? "🔴" : "⚠️"}
            />
          </PanelBody>
        </Panel>
      )}
    </div>
  );
}
