"use client";
import { useState } from "react";
import { INTEGRATIONS } from "@/lib/data";
import { Panel, PanelHeader, PanelTitle, PanelBody, SectionHeader, KpiCard } from "@/components/ui";

const STATUS_CONFIG = {
  connected: { label: "Connecté", color: "#3ECF8E", bg: "var(--green-dim)", border: "rgba(62,207,142,0.25)" },
  pending: { label: "À intégrer", color: "#F5A623", bg: "var(--amber-dim)", border: "rgba(245,166,35,0.2)" },
  "to-develop": { label: "À développer", color: "#9B6DFF", bg: "var(--purple-dim)", border: "rgba(155,109,255,0.2)" },
  "to-connect": { label: "À connecter", color: "#4F7EFF", bg: "var(--accent-glow)", border: "rgba(79,126,255,0.2)" },
  "to-activate": { label: "À activer", color: "#00D4AA", bg: "var(--teal-dim)", border: "rgba(0,212,170,0.2)" },
};

export default function IntegrationsPage() {
  const [filter, setFilter] = useState<string>("all");
  const domains = [...new Set(INTEGRATIONS.map(i => i.domain))];
  const connected = INTEGRATIONS.filter(i => i.status === "connected").length;
  const pending = INTEGRATIONS.filter(i => i.status !== "connected").length;
  const filtered = filter === "all" ? INTEGRATIONS : INTEGRATIONS.filter(i => i.domain === filter || i.status === filter);

  return (
    <div>
      <SectionHeader
        title="Intégrations API — Tableau de Bord"
        subtitle="Section 4 du Cahier des Charges · Architecture d'intégration centralisée · Toute connexion passe par l'API Gateway Eddy"
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <KpiCard label="APIs connectées" value={`${connected}`} sub={`/${INTEGRATIONS.length}`} delta="Opérationnelles" up={true} glowColor="#3ECF8E" />
        <KpiCard label="À intégrer" value={`${INTEGRATIONS.filter(i => i.status === "pending").length}`} delta="Priorité Élevée" up={false} glowColor="#F5A623" />
        <KpiCard label="À développer" value={`${INTEGRATIONS.filter(i => i.status === "to-develop").length}`} delta="Télécontact" up={false} glowColor="#9B6DFF" />
        <KpiCard label="Couverture" value={`${Math.round((connected / INTEGRATIONS.length) * 100)}%`} delta="des APIs cibles" up={true} glowColor="#4F7EFF" />
      </div>

      {/* Principle box */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border-2)", borderRadius: 10, padding: "12px 18px", marginBottom: 14,
        display: "flex", gap: 12, alignItems: "center",
      }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>⇄</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-0)", marginBottom: 3 }}>Principe d'architecture: toute intégration passe par l'API Gateway Eddy</div>
          <div style={{ fontSize: 10, color: "var(--text-2)" }}>Jamais de connexion directe UI → système externe. Chaque API est enregistrée, versionnée et monitorée centralement dans Eddy.</div>
        </div>
      </div>

      {/* Filter */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {[{ v: "all", l: `Tous (${INTEGRATIONS.length})` }, ...domains.map(d => ({ v: d, l: d })), { v: "connected", l: "Connectés" }, { v: "pending", l: "En attente" }].map(f => (
          <button key={f.v} onClick={() => setFilter(f.v)} style={{
            padding: "4px 12px", borderRadius: 99, border: "1px solid var(--border-2)",
            background: filter === f.v ? "var(--accent)" : "transparent",
            color: filter === f.v ? "#fff" : "var(--text-2)",
            fontSize: 10, cursor: "pointer", fontFamily: "inherit", transition: "all .15s",
            whiteSpace: "nowrap",
          }}>{f.l}</button>
        ))}
      </div>

      {/* Integration table */}
      <Panel>
        <PanelBody style={{ padding: "8px 0" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Domaine", "Système / API", "Données récupérées", "Statut", "Clé / Auth", "Priorité"].map(h => (
                  <th key={h} style={{ fontSize: 8.5, color: "var(--text-3)", padding: "8px 14px", textAlign: "left", borderBottom: "1px solid var(--border)", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((intg, i) => {
                const sc = STATUS_CONFIG[intg.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.pending;
                return (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)", transition: "background .15s" }}>
                    <td style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>
                      <span style={{ fontSize: 9.5, fontWeight: 700, padding: "2px 7px", borderRadius: 5, background: "var(--bg-4)", color: "var(--text-2)" }}>
                        {intg.domain.split(" ")[0]}
                      </span>
                    </td>
                    <td style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: "var(--text-0)", whiteSpace: "nowrap" }}>{intg.name}</td>
                    <td style={{ padding: "10px 14px", fontSize: 10, color: "var(--text-2)", lineHeight: 1.4, maxWidth: 300 }}>{intg.data}</td>
                    <td style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>
                      <span style={{
                        fontSize: 9, fontWeight: 700, padding: "3px 9px", borderRadius: 99,
                        background: sc.bg, color: sc.color, border: `1px solid ${sc.border}`,
                        display: "inline-flex", alignItems: "center", gap: 4,
                      }}>
                        {intg.status === "connected" && <span style={{ width: 5, height: 5, borderRadius: "50%", background: sc.color }} />}
                        {sc.label}
                      </span>
                    </td>
                    <td style={{ padding: "10px 14px" }}>
                      <code style={{
                        fontSize: 9, background: "var(--bg-4)", border: "1px solid var(--border)",
                        borderRadius: 4, padding: "2px 6px", color: intg.status === "connected" ? "var(--teal)" : "var(--text-3)",
                        fontFamily: "var(--font-mono)",
                      }}>{intg.key}</code>
                    </td>
                    <td style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>
                      <span style={{
                        fontSize: 8.5, fontWeight: 600, color: intg.priority === "Élevée" ? "var(--coral)" : intg.priority === "Moyenne" ? "var(--amber)" : "var(--text-3)",
                      }}>{intg.priority}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </PanelBody>
      </Panel>

      {/* Supabase/Firebase connection guide */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
        <Panel>
          <PanelHeader><PanelTitle>Connexion Supabase</PanelTitle><span style={{ fontSize: 9, color: "var(--teal)", fontWeight: 700 }}>PostgreSQL</span></PanelHeader>
          <PanelBody>
            <div style={{ fontSize: 10.5, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 12 }}>
              Ajouter dans Vercel → Settings → Environment Variables:
            </div>
            {[
              { key: "NEXT_PUBLIC_SUPABASE_URL", val: "https://xxx.supabase.co" },
              { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", val: "eyJ..." },
              { key: "SUPABASE_SERVICE_ROLE_KEY", val: "eyJ... (server only)" },
            ].map(e => (
              <div key={e.key} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 9, color: "var(--teal)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{e.key}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)", fontFamily: "var(--font-mono)", background: "var(--bg-4)", borderRadius: 5, padding: "4px 8px" }}>{e.val}</div>
              </div>
            ))}
            <div style={{ marginTop: 12, fontSize: 9.5, color: "var(--text-2)", lineHeight: 1.6 }}>
              Tables suggérées: rdv_appointments · bi_forms · taxonomy_data · fmc_forms
            </div>
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader><PanelTitle>Connexion Firebase</PanelTitle><span style={{ fontSize: 9, color: "var(--amber)", fontWeight: 700 }}>Firestore / Realtime</span></PanelHeader>
          <PanelBody>
            <div style={{ fontSize: 10.5, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 12 }}>
              Ajouter dans Vercel → Settings → Environment Variables:
            </div>
            {[
              { key: "NEXT_PUBLIC_FIREBASE_API_KEY", val: "AIzaSy..." },
              { key: "NEXT_PUBLIC_FIREBASE_PROJECT_ID", val: "edicom-pilot" },
              { key: "FIREBASE_ADMIN_PRIVATE_KEY", val: "-----BEGIN RSA... (server only)" },
            ].map(e => (
              <div key={e.key} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 9, color: "var(--amber)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{e.key}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)", fontFamily: "var(--font-mono)", background: "var(--bg-4)", borderRadius: 5, padding: "4px 8px" }}>{e.val}</div>
              </div>
            ))}
            <div style={{ marginTop: 12, fontSize: 9.5, color: "var(--text-2)", lineHeight: 1.6 }}>
              Collections suggérées: whatsapp_leads · xy_enrichment · fabricant · activity_feed
            </div>
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
