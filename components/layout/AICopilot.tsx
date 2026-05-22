"use client";
import { useState, useRef, useEffect } from "react";

interface Message { role: "user" | "ai"; text: string }

const CHIPS = [
  "Top 3 risques + 1 opportunité", "Pourquoi le qualify rate a chuté?",
  "Génère rapport exécutif DG", "Blockers affectant FMC",
  "Prédis le prochain risque opérationnel", "Actions critiques cette semaine",
];

const RESPONSES: Record<string, string> = {
  risques: "Top 3 risques cette semaine + 1 opportunité:\n\n🔴 Risque 1 (P0): WhatsApp Bot à 34% de qualification vs 60% cible. Cascade sur 147 leads dormants. Pipeline bloqué: ~230k MAD. Owner: A. Khalil — escalade en cours.\n\n🔴 Risque 2 (P0): FMC 3 formulaires bloqués >24h. SLA breach 18min vs 15min cible. Cascade BI-Edicom imminente. Owner: H. Radi — absent.\n\n⚠️ Risque 3 (P1): XY API quota à 78% (cible <70%). Pause pipeline prévue ~14:00 sans batch nocturne. Owner: N. El Fassi — action J+3.\n\n✦ Opportunité: 147 leads WhatsApp dormants matchent profils XY vérifiés. Campagne de réactivation → +34 RDV estimés, ~230k MAD pipeline additionnel. Décision requise aujourd'hui.",
  qualify: "La chute du qualify rate WhatsApp de 42% → 34% est causée par 3 facteurs compounding:\n\n1. Écart de diversité sectorielle — Dataset d'entraînement représente B2B Services à seulement 8% alors qu'ils constituent 31% des leads entrants actuels.\n\n2. Dépendance Taxonomy — Coverage tombée à 58%, sous le seuil 65% requis. Les mismatches de routing sont comptabilisés comme échecs de qualification.\n\n3. Surge de volume — Pages vues +23% alors que la capacité bot reste constante, surchargeant le pipeline de qualification.\n\nAction recommandée: Réentraîner le bot avec 500+ exemples secteur Services + augmenter Taxonomy à 65% en priorité. Délai de correction estimé: 5-7 jours.",
  rapport: "RAPPORT EXÉCUTIF EDDY 2.0 — Semaine 20 · Mai 2025\n\n✅ RDV Proactive: +18% au-dessus cible Q2. 847 RDV total, 94% taux confirmation. Owner M. Alami: objectif ≥50/jour ATTEINT.\n\n🔴 BLOCKERS CRITIQUES (2): WhatsApp 34% vs 60% (A. Khalil — objectif non atteint) + FMC 3 formulaires bloqués >24h (H. Radi — objectif non atteint).\n\n📊 Pipeline: 38k entreprises enrichies. Taxonomy 58% — 7pts sous le seuil critique.\n\n💰 Impact business: 4.2M MAD revenue influencé. ROI 4.0×. Pipeline qualifié: 12.4M MAD.\n\nKPI MAÎTRE Lead-to-RDV Velocity: 21.2 (cible: 30 — 71% de l'objectif).\n\n⚡ Actions immédiates requises: ACTION A (WhatsApp retraining) + ACTION B (Taxonomy 65%) — décision DG cette semaine.",
  fmc: "Analyse blockers FMC Form System:\n\n🔴 3 formulaires bloqués en queue validation depuis >24h (forms #1202, #1203, #1204). Objectif owner H. Radi: 0 form bloquée >24h — NON ATTEINT.\n\nCascade downstream: BI-Edicom dépend du FMC pour 23% de ses données. Fraîcheur du dataset LES500 à risque. SLA inter-systèmes breachée: 18min de propagation vs 15min cible (Clé 1).\n\nOwner H. Radi: marqué 'absent' dans le système team.\n\nRecommandation: Escalader l'autorité de validation à S. Benali (Data Intelligence) pour approbation d'urgence. Activer aussi la règle d'automation: 80% des règles de validation peuvent être appliquées automatiquement — élimine la queue manuelle.",
  prédiction: "Analyse prédictive — Fenêtre 48-96h:\n\n⚡ 87% probabilité: XY Enrichment rate limit atteint. Quota à 78% avec 31% de journée restante. Pause pipeline estimée demain ~14:00 sans batch nocturne. Corrective: activer Nominatim/OSM en fallback.\n\n📉 64% probabilité: Effondrement pipeline WhatsApp. Si le taux tombe sous 25%, le système de routing devient instable, intervention manuelle requise.\n\n🏭 71% probabilité: Alerte auto Fabricant <65% déclenchée (Clé 5). Seuil actuel: 62%. Plan d'action auto-généré sera envoyé à l'équipe data.\n\n📈 91% probabilité: RDV Proactive dépasse cible Q2 de +18% si vélocité maintenue. Recommandation: scaler l'équipe pour capturer l'opportunité complète.",
  actions: "10 actions critiques cette semaine (Section 5 du Cahier des Charges):\n\n🔴 P0 · Cette semaine: Relancer entraînement WhatsApp Bot → objectif 60% (A. Khalil)\n🔴 P0 · Cette semaine: Débloquer 3 formulaires FMC en attente (H. Radi)\n🔴 P0 · J+3: Planifier batchs XY Enrichment hors heures de pointe (N. El Fassi)\n🔴 P0 · J+5: Plan production Taxonomy 65% avant 01/06 (Y. Mansour)\n⚠️ P1 · J+7: Module Projets dans Eddy — démarrer Télécontact.ma ✅ Fait\n⚠️ P1 · J+7: Initier audit Télécontact.ma: stack + DB + trafic GA4\n⚠️ P1 · J+10: Connecter GA4 Télécontact.ma à Eddy\n⚠️ P1 · J+10: Structurer 3 niveaux lecture dashboard ✅ Fait\n📋 P2 · J+14: Product Vision Document Télécontact.ma — session DG\n📋 P2 · J+14: KPI maître Lead-to-RDV Velocity ✅ Fait",
  default: "Je suis Eddy, votre assistant IA de pilotage stratégique et opérationnel du Groupe Edicom & Télécontact. J'ai une visibilité complète sur les 7 systèmes opérationnels, la roadmap Phase 2 en cours, et le projet Télécontact.ma.\n\nMa mission: Piloter · Alerter · Décider.\n\nUtilisez les suggestions ci-dessous ou posez-moi directement votre question.",
};

function getResponse(input: string): string {
  const l = input.toLowerCase();
  if (l.includes("risque") || l.includes("top 3") || l.includes("opportunit")) return RESPONSES.risques;
  if (l.includes("qualify") || l.includes("chut") || l.includes("pourquoi") || l.includes("drop")) return RESPONSES.qualify;
  if (l.includes("rapport") || l.includes("executive") || l.includes("exécutif") || l.includes("summary")) return RESPONSES.rapport;
  if (l.includes("fmc") || l.includes("blocker") || l.includes("formulaire")) return RESPONSES.fmc;
  if (l.includes("prédi") || l.includes("proch") || l.includes("predict") || l.includes("next")) return RESPONSES.prédiction;
  if (l.includes("action") || l.includes("cette semaine") || l.includes("urgent")) return RESPONSES.actions;
  return RESPONSES.default;
}

export function AICopilot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Bonjour. Je suis Eddy, votre assistant IA de pilotage stratégique du Groupe Edicom & Télécontact.\n\nJ'ai une visibilité complète sur les 7 systèmes, la roadmap Phase 2, les KPIs ownership, et le projet Télécontact.ma.\n\nMission: Piloter · Alerter · Décider." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const send = (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: msg }]);
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: getResponse(msg) }]);
      setLoading(false);
    }, 900 + Math.random() * 600);
  };

  return (
    <div style={{
      position: "fixed", bottom: 20, right: 20,
      width: 380, maxHeight: 560,
      background: "var(--bg-2)", border: "1px solid var(--border-3)",
      borderRadius: 18, boxShadow: "var(--shadow-lg)",
      display: "flex", flexDirection: "column", zIndex: 500,
      transform: open ? "translateY(0)" : "translateY(110%)",
      opacity: open ? 1 : 0,
      transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease",
      pointerEvents: open ? "all" : "none",
    }}>
      {/* Header */}
      <div style={{
        padding: "14px 18px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
        background: "linear-gradient(135deg, rgba(79,126,255,0.08), rgba(155,109,255,0.08))",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 22, height: 22, borderRadius: "50%",
            background: "linear-gradient(135deg, var(--accent), var(--purple))",
          }} className="orb-pulse" />
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)" }}>Eddy AI</div>
            <div style={{ fontSize: 8.5, color: "var(--text-3)" }}>Piloter · Alerter · Décider</div>
          </div>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-2)", fontSize: 16 }}>✕</button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10, maxHeight: 320 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            background: m.role === "ai" ? "var(--accent-glow)" : "var(--bg-3)",
            border: `1px solid ${m.role === "ai" ? "rgba(79,126,255,0.15)" : "var(--border)"}`,
            borderRadius: m.role === "ai" ? "12px 12px 12px 3px" : "12px 12px 3px 12px",
            padding: "10px 12px", fontSize: 10.5, color: "var(--text-1)", lineHeight: 1.6,
            alignSelf: m.role === "ai" ? "flex-start" : "flex-end",
            maxWidth: "94%", whiteSpace: "pre-line",
          }}>{m.text}</div>
        ))}
        {loading && (
          <div style={{
            background: "var(--accent-glow)", border: "1px solid rgba(79,126,255,0.15)",
            borderRadius: "12px 12px 12px 3px", padding: "10px 12px",
            fontSize: 10.5, color: "var(--text-3)", alignSelf: "flex-start",
          }}>Analyse des systèmes en cours...</div>
        )}
      </div>

      {/* Chips */}
      <div style={{ padding: "6px 14px", display: "flex", flexWrap: "wrap", gap: 5 }}>
        {CHIPS.map(c => (
          <button key={c} onClick={() => send(c)} style={{
            padding: "3px 9px", borderRadius: 99, fontFamily: "inherit",
            background: "var(--bg-3)", border: "1px solid var(--border-2)",
            fontSize: 9, color: "var(--text-2)", cursor: "pointer", transition: "all .15s",
          }}>{c}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "8px 14px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, flexShrink: 0 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Posez votre question à Eddy..."
          style={{
            flex: 1, background: "var(--bg-3)", border: "1px solid var(--border-2)",
            borderRadius: 8, padding: "8px 12px", fontSize: 11,
            color: "var(--text-0)", outline: "none", fontFamily: "inherit",
          }}
        />
        <button onClick={() => send()} style={{
          width: 32, height: 32, borderRadius: 8, border: "none",
          background: "linear-gradient(135deg, var(--accent), var(--purple))",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.5"><path d="M1 6h10M7 2l4 4-4 4"/></svg>
        </button>
      </div>
    </div>
  );
}
