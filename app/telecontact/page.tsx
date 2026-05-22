"use client";
import { TELECONTACT_KPIS } from "@/lib/data";
import { Panel, PanelHeader, PanelTitle, PanelBody, KpiCard, ProgressBar, SectionHeader, Badge } from "@/components/ui";

const DOMAIN_COLORS: Record<string, string> = {
  Trafic: "#4F7EFF", Contenu: "#00D4AA", SEO: "#9B6DFF", Business: "#3ECF8E",
};

export default function TelecontactPage() {
  const grouped = TELECONTACT_KPIS.reduce((acc, k) => {
    if (!acc[k.domain]) acc[k.domain] = [];
    acc[k.domain].push(k);
    return acc;
  }, {} as Record<string, typeof TELECONTACT_KPIS>);

  return (
    <div>
      <SectionHeader
        title="Télécontact.ma — Intelligence Dashboard"
        subtitle="Section 4.3 · KPIs opérationnels · Données temps réel · Connexion Eddy ↔ Télécontact.ma"
      />

      {/* Strategic context */}
      <div style={{
        background: "linear-gradient(135deg, var(--bg-2), var(--bg-3))",
        border: "1px solid var(--border-2)", borderRadius: 14, padding: "18px 22px", marginBottom: 16,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 160, height: 160, borderRadius: "50%", background: "#00D4AA", filter: "blur(60px)", opacity: 0.07 }} />
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, color: "var(--teal)", letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>VISION STRATÉGIQUE · P0</div>
        <div style={{ fontFamily: "var(--font-syne)", fontSize: 16, fontWeight: 700, color: "var(--text-0)", marginBottom: 6, letterSpacing: -0.3 }}>
          Transformer Télécontact.ma en plateforme d'intelligence commerciale dynamique
        </div>
        <div style={{ fontSize: 10.5, color: "var(--text-2)", lineHeight: 1.65, maxWidth: 700 }}>
          Objectif: Annuaire B2B statique → plateforme monétisable, connectée aux systèmes Edicom (XY Enrichment, Taxonomy, Fabricant Detection, WhatsApp Lead), positionnée comme référentiel de la donnée entreprise au Maroc.
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          {["XY Enrichment ✓", "Taxonomy ✓", "Fabricant Detection →", "WhatsApp Lead →", "GA4 pending", "MRR à développer"].map(t => (
            <span key={t} style={{
              fontSize: 9, padding: "3px 9px", borderRadius: 99, fontWeight: 600,
              background: t.includes("✓") ? "var(--green-dim)" : t.includes("→") ? "var(--amber-dim)" : "var(--bg-4)",
              color: t.includes("✓") ? "var(--green)" : t.includes("→") ? "var(--amber)" : "var(--text-3)",
              border: `1px solid ${t.includes("✓") ? "rgba(62,207,142,0.2)" : "var(--border)"}`,
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Hero KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="Fiches entreprises" value="38.2k" delta="Cible: 50k" up={true} glowColor="#00D4AA" />
        <KpiCard label="Sessions mensuelles" value="124.5k" delta="+8% MoM (cible: +15%)" up={true} glowColor="#4F7EFF" />
        <KpiCard label="Trafic organique" value="89.2k" delta="+12% MoM" up={true} glowColor="#9B6DFF" />
        <KpiCard label="Leads générés clients" value="89" delta="+12 cette semaine" up={true} glowColor="#3ECF8E" />
      </div>

      {/* KPI sections by domain */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        {Object.entries(grouped).map(([domain, kpis]) => (
          <Panel key={domain}>
            <PanelHeader>
              <PanelTitle>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: DOMAIN_COLORS[domain] }} />
                {domain}
              </PanelTitle>
              <span style={{ fontSize: 9, color: DOMAIN_COLORS[domain], fontWeight: 700 }}>{kpis.length} KPIs</span>
            </PanelHeader>
            <PanelBody style={{ padding: "8px 14px" }}>
              {kpis.map((kpi, i) => (
                <div key={i} style={{ padding: "9px 0", borderBottom: i < kpis.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10.5, fontWeight: 500, color: "var(--text-0)" }}>{kpi.kpi}</div>
                      <div style={{ fontSize: 8.5, color: "var(--text-3)", marginTop: 1 }}>{kpi.source} · Cible: {kpi.target}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
                      <div style={{
                        fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700,
                        color: kpi.value === "—" ? "var(--text-3)" : kpi.trend === "up" ? "var(--teal)" : kpi.trend === "down" ? "var(--coral)" : "var(--text-2)",
                      }}>{kpi.value}</div>
                      <div style={{
                        fontSize: 8.5, marginTop: 2,
                        color: kpi.trend === "up" ? "var(--green)" : kpi.trend === "down" ? "var(--coral)" : "var(--text-3)",
                      }}>
                        {kpi.trend === "up" ? "↑" : kpi.trend === "down" ? "↓" : "—"} {kpi.delta}
                      </div>
                    </div>
                  </div>
                  {kpi.value === "—" && (
                    <div style={{
                      fontSize: 8.5, color: "var(--amber)", background: "var(--amber-dim)",
                      border: "1px solid rgba(245,166,35,0.2)", borderRadius: 4, padding: "2px 7px",
                      display: "inline-block", marginTop: 2,
                    }}>À connecter / développer</div>
                  )}
                </div>
              ))}
            </PanelBody>
          </Panel>
        ))}
      </div>

      {/* Project link */}
      <Panel>
        <PanelHeader>
          <PanelTitle>Projet Refonte Télécontact.ma — Vue Rapide</PanelTitle>
          <Badge type="critical">P0 Stratégique</Badge>
        </PanelHeader>
        <PanelBody>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
            {[
              { phase: "Phase 0", name: "Audit & Cadrage", period: "Juin 2026", status: "En initialisation", color: "#F5A623", ms: 2, tasks: 9 },
              { phase: "Phase 1", name: "Data & Infrastructure", period: "Juil→Août 2026", status: "Planifiée", color: "#667095", ms: 3, tasks: 11 },
              { phase: "Phase 2", name: "UX & Produit Web", period: "Sept→Oct 2026", status: "Planifiée", color: "#667095", ms: 2, tasks: 9 },
              { phase: "Phase 3", name: "Monétisation", period: "Nov→Déc 2026", status: "Planifiée", color: "#667095", ms: 2, tasks: 9 },
            ].map((ph) => (
              <div key={ph.phase} style={{
                background: "var(--bg-3)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px",
                borderTop: `3px solid ${ph.color}`,
              }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: ph.color, fontWeight: 700, marginBottom: 4 }}>{ph.phase}</div>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)", marginBottom: 3 }}>{ph.name}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>{ph.period}</div>
                <div style={{ fontSize: 9, color: ph.color, fontWeight: 600, marginBottom: 8 }}>{ph.status}</div>
                <div style={{ display: "flex", gap: 8, fontSize: 9, color: "var(--text-3)" }}>
                  <span>{ph.ms} milestones</span>
                  <span>·</span>
                  <span>{ph.tasks} tâches</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, textAlign: "center" }}>
            <a href="/projects" style={{ fontSize: 11, color: "var(--accent-2)", textDecoration: "none", fontWeight: 500 }}>
              Voir le projet complet avec toutes les tâches → Gestion de Projets
            </a>
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
