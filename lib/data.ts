export type SystemStatus = "live" | "building" | "critical" | "warning" | "paused";
export type HealthGrade = "A+" | "A" | "B+" | "B" | "B-" | "C+" | "C" | "D";

export interface System {
  id: string; name: string; type: string; status: SystemStatus; health: HealthGrade;
  progress: number; color: string; icon: string; owner: string; ownerInitials: string;
  ownerTarget: string; ownerTargetMet: boolean; team: string; lastActivity: string;
  slaScore: number; qualityOutput: number;
  metrics: { value: string; label: string }[];
  aiNote: string; aiNoteType: "info" | "warning" | "critical";
  description: string;
  funnel: { name: string; count: string; pct: number; color: string }[];
  insights: string[];
  kpis: { label: string; value: string; delta?: string; up?: boolean }[];
  weeklyActivity: number[];
}

export const SYSTEMS: System[] = [
  {
    id: "rdv", name: "RDV Proactive", type: "Commercial Appointment Management",
    status: "live", health: "A+", progress: 82, color: "#4F7EFF", icon: "📅",
    owner: "M. Alami", ownerInitials: "MA", ownerTarget: "≥50 RDV/jour", ownerTargetMet: true,
    team: "Sales", lastActivity: "2h ago", slaScore: 98, qualityOutput: 94,
    metrics: [{ value: "847", label: "Total RDV" }, { value: "94%", label: "Confirm Rate" }, { value: "47", label: "Today" }],
    aiNote: "Tue 10–11h shows +23% pickup rate — optimize callback scheduling", aiNoteType: "info",
    description: "Proactive commercial appointment management system orchestrating outbound calls, callback scheduling, and lead-to-meeting conversion for the Edicom sales team.",
    funnel: [
      { name: "Leads Contacted", count: "1,200", pct: 100, color: "#4F7EFF" },
      { name: "First Response", count: "936 (78%)", pct: 78, color: "#7BA3FF" },
      { name: "Qualified Interest", count: "744 (62%)", pct: 62, color: "#00D4AA" },
      { name: "Appointment Set", count: "576 (48%)", pct: 48, color: "#F5A623" },
      { name: "Confirmed RDV", count: "528 (44%)", pct: 44, color: "#9B6DFF" },
      { name: "Completed", count: "456 (38%)", pct: 38, color: "#3ECF8E" },
    ],
    insights: [
      "Callback windows Tuesday 10–11h show +23% pickup rate — update scheduling rules immediately",
      "94% appointment confirmation rate — strong prospect quality, maintain current qualification criteria",
      "Q2 projection: 1,240 total RDV if velocity maintained (+18% above target)",
      "XY-verified businesses convert 2.3× better — prioritize enriched leads in outreach queue",
    ],
    kpis: [{ label: "Q2 Target", value: "1,050", delta: "+18%", up: true }, { label: "Current Pace", value: "1,240", delta: "On track", up: true }, { label: "Avg Handle Time", value: "4.2 min", delta: "-12%", up: true }, { label: "No-show Rate", value: "6%", delta: "-2%", up: true }],
    weeklyActivity: [34, 41, 38, 52, 47, 43, 47],
  },
  {
    id: "bi", name: "BI-Edicom", type: "Enterprise Intelligence · LES500",
    status: "live", health: "A", progress: 71, color: "#00D4AA", icon: "📊",
    owner: "S. Benali", ownerInitials: "SB", ownerTarget: "Qualité données >90%", ownerTargetMet: true,
    team: "Data Intelligence", lastActivity: "4h ago", slaScore: 92, qualityOutput: 88,
    metrics: [{ value: "387", label: "Forms In" }, { value: "92%", label: "Quality" }, { value: "LES500", label: "Scope" }],
    aiNote: "Sector Industrie at 68% — 57 forms pending field validation", aiNoteType: "info",
    description: "Enterprise business intelligence collection platform for the LES500 top Moroccan businesses. Structured data collection through multi-field forms, validated against external sources.",
    funnel: [
      { name: "LES500 Targets", count: "500", pct: 100, color: "#00D4AA" },
      { name: "Forms Sent", count: "385 (77%)", pct: 77, color: "#5DCAA5" },
      { name: "Opened", count: "355 (71%)", pct: 71, color: "#4F7EFF" },
      { name: "Submitted", count: "340 (68%)", pct: 68, color: "#F5A623" },
      { name: "Validated", count: "315 (63%)", pct: 63, color: "#9B6DFF" },
      { name: "Enriched & Live", count: "290 (58%)", pct: 58, color: "#3ECF8E" },
    ],
    insights: [
      "Sector Industrie completeness at 68% — 57 forms pending validation by Operations team",
      "92% data quality score above 80% industry benchmark — strong form design",
      "BI-Edicom data can pre-seed Fabricant detection model — 340h/month saving identified",
      "LES500 completion rate improving +8% week-over-week — Q2 full completion by June 30 achievable",
    ],
    kpis: [{ label: "LES500 Coverage", value: "77%", delta: "+8% WoW", up: true }, { label: "Data Quality", value: "92%", delta: "+2%", up: true }, { label: "Avg Completion", value: "14 min", delta: "Optimal", up: true }, { label: "Pending Review", value: "57", delta: "+12", up: false }],
    weeklyActivity: [28, 35, 42, 38, 51, 44, 38],
  },
  {
    id: "fmc", name: "FMC Form System", type: "Operational Workflow Management",
    status: "critical", health: "C+", progress: 61, color: "#F5A623", icon: "📋",
    owner: "H. Radi", ownerInitials: "HR", ownerTarget: "0 form bloquée >24h", ownerTargetMet: false,
    team: "Operations", lastActivity: "30m ago", slaScore: 61, qualityOutput: 72,
    metrics: [{ value: "1,204", label: "Forms Sent" }, { value: "78%", label: "Response" }, { value: "3", label: "Blocked" }],
    aiNote: "ALERT: 3 forms blocked >24h — objectif owner NON ATTEINT", aiNoteType: "critical",
    description: "Operational form distribution and workflow management. Handles form creation, distribution, response collection, automated validation, and routing to downstream systems including BI-Edicom.",
    funnel: [
      { name: "Forms Created", count: "1,204", pct: 100, color: "#F5A623" },
      { name: "Distributed", count: "1,204 (100%)", pct: 100, color: "#EF9F27" },
      { name: "Responses Received", count: "939 (78%)", pct: 78, color: "#4F7EFF" },
      { name: "Auto-Validated", count: "782 (65%)", pct: 65, color: "#9B6DFF" },
      { name: "Human Validated", count: "746 (62%)", pct: 62, color: "#00D4AA" },
      { name: "Archived & Sent", count: "710 (59%)", pct: 59, color: "#3ECF8E" },
    ],
    insights: [
      "🔴 P0: 3 forms bloquées >24h — objectif owner H. Radi NON ATTEINT — escalade requise",
      "48h cascade risk: blocked forms feed BI-Edicom LES500 — 23% dataset freshness at risk",
      "Automation opportunity: 80% of validation rules can be auto-applied — eliminates queue",
      "SLA breach: propagation delay now 18min vs 15min target — needs process fix",
    ],
    kpis: [{ label: "Blocked >24h", value: "3 forms", delta: "OBJECTIF RATÉ", up: false }, { label: "Response Rate", value: "78%", delta: "+3%", up: true }, { label: "SLA Compliance", value: "61%", delta: "-8%", up: false }, { label: "Auto-validation", value: "65%", delta: "+5%", up: true }],
    weeklyActivity: [55, 62, 58, 70, 65, 72, 60],
  },
  {
    id: "whatsapp", name: "WhatsApp Lead System", type: "AI Lead Qualification · Télécontact",
    status: "critical", health: "D", progress: 54, color: "#FF6B6B", icon: "💬",
    owner: "A. Khalil", ownerInitials: "AK", ownerTarget: "Qualification rate ≥60%", ownerTargetMet: false,
    team: "AI / Télécontact", lastActivity: "2m ago", slaScore: 34, qualityOutput: 41,
    metrics: [{ value: "423", label: "Leads In" }, { value: "34%", label: "Qualify Rate" }, { value: "5", label: "Bus. Pages" }],
    aiNote: "CRITIQUE: 34% vs 60% cible — objectif owner NON ATTEINT — 147 leads dormants à réactiver", aiNoteType: "critical",
    description: "AI-powered WhatsApp lead qualification pipeline. Bot handles initial contact, AI performs qualification scoring, routing delivers to appropriate businesses via Taxonomy, marketplace aggregates for distribution.",
    funnel: [
      { name: "Business Page Visits", count: "1,847", pct: 100, color: "#4F7EFF" },
      { name: "WhatsApp Contact", count: "423 (23%)", pct: 23, color: "#00D4AA" },
      { name: "AI Qualification", count: "144 (34%)", pct: 34, color: "#FF6B6B" },
      { name: "Lead Routing", count: "132 (31%)", pct: 31, color: "#F5A623" },
      { name: "Business Delivery", count: "89 (21%)", pct: 21, color: "#9B6DFF" },
      { name: "Marketplace Live", count: "67 (16%)", pct: 16, color: "#3ECF8E" },
    ],
    insights: [
      "🔴 ACTION A CRITIQUE: Réentraîner le bot — 34%→60% débloque 147 leads dormants + ~230k MAD pipeline",
      "Routing failures +340% when Taxonomy <65% — fix Taxonomy first for immediate gain",
      "147 dormant leads match verified XY profiles — reactivation → +34 RDV estimated",
      "B2B Services underrepresented in training data (8% vs 31% of leads) — retrain priority",
    ],
    kpis: [{ label: "Qualify Rate", value: "34%", delta: "−26% vs cible", up: false }, { label: "Cible Owner", value: "≥60%", delta: "NON ATTEINT", up: false }, { label: "Leads Dormants", value: "147", delta: "À réactiver", up: true }, { label: "Pipeline Bloqué", value: "~230k MAD", delta: "Si bot fixé", up: true }],
    weeklyActivity: [18, 22, 19, 25, 21, 17, 20],
  },
  {
    id: "taxonomy", name: "Taxonomy System", type: "Business Classification Engine",
    status: "warning", health: "B-", progress: 45, color: "#9B6DFF", icon: "🏷",
    owner: "Y. Mansour", ownerInitials: "YM", ownerTarget: "Coverage ≥65% avant 01/06", ownerTargetMet: false,
    team: "AI Team", lastActivity: "1h ago", slaScore: 71, qualityOutput: 74,
    metrics: [{ value: "12k", label: "Classified" }, { value: "58%", label: "Coverage" }, { value: "847", label: "Categories" }],
    aiNote: "ACTION B: 58%→65% débloque WhatsApp routing + passage Phase 3", aiNoteType: "warning",
    description: "Semantic business classification engine providing structured taxonomy for all enriched businesses. Backbone for WhatsApp routing, Fabricant detection filtering, and cross-system intelligence.",
    funnel: [
      { name: "Total Business DB", count: "48,200", pct: 100, color: "#9B6DFF" },
      { name: "Classification Attempted", count: "34,700 (72%)", pct: 72, color: "#7A4BFF" },
      { name: "Primary Category", count: "31,300 (65%)", pct: 65, color: "#4F7EFF" },
      { name: "Sub-Category", count: "27,960 (58%)", pct: 58, color: "#F5A623" },
      { name: "High Confidence >85%", count: "21,200 (44%)", pct: 44, color: "#00D4AA" },
      { name: "Human Verified", count: "14,940 (31%)", pct: 31, color: "#3ECF8E" },
    ],
    insights: [
      "⚠ ACTION B: 58% coverage — 7pts manquants pour déclencher Phase 3 Marketplace + Fabricant rollout",
      "Débloquage conditionnel: Taxonomy ≥65% requis pour WhatsApp routing precision + 2 systèmes aval",
      "23 nouvelles sous-catégories auto-générées pour secteur Services — approbation pending",
      "Accuracy 74% — additional training data from BI-Edicom Industrie sector would improve to ~85%",
    ],
    kpis: [{ label: "Coverage Actuelle", value: "58%", delta: "+6% cette semaine", up: true }, { label: "Cible 01/06", value: "65%", delta: "7pts manquants", up: false }, { label: "Accuracy", value: "74%", delta: "cible: 85%", up: false }, { label: "Nouvelles Cats.", value: "23", delta: "à approuver", up: true }],
    weeklyActivity: [8, 12, 15, 18, 22, 19, 24],
  },
  {
    id: "xy", name: "XY Enrichment System", type: "Map Intelligence & Verification",
    status: "warning", health: "B", progress: 68, color: "#3ECF8E", icon: "🗺",
    owner: "N. El Fassi", ownerInitials: "NE", ownerTarget: "API quota <70%/jour", ownerTargetMet: false,
    team: "Geo Engineering", lastActivity: "24m ago", slaScore: 79, qualityOutput: 82,
    metrics: [{ value: "38k", label: "Enriched" }, { value: "79%", label: "Verified" }, { value: "5,210", label: "Websites" }],
    aiNote: "API quota à 78% — objectif <70% NON ATTEINT — planifier batchs nocturnes", aiNoteType: "warning",
    description: "Business enrichment platform using geolocation map intelligence, website detection, and multi-source data fusion to create verified business profiles feeding RDV, WhatsApp, and Fabricant detection.",
    funnel: [
      { name: "Raw Business Records", count: "48,200", pct: 100, color: "#3ECF8E" },
      { name: "Map API Query Sent", count: "45,308 (94%)", pct: 94, color: "#28B078" },
      { name: "Location Matched", count: "41,452 (86%)", pct: 86, color: "#4F7EFF" },
      { name: "Profile Extracted", count: "39,524 (82%)", pct: 82, color: "#F5A623" },
      { name: "Cross-Verified", count: "38,078 (79%)", pct: 79, color: "#9B6DFF" },
      { name: "Gold Standard", count: "14,942 (31%)", pct: 31, color: "#00D4AA" },
    ],
    insights: [
      "⚠ API quota à 78% — objectif owner N. El Fassi <70%/jour NON ATTEINT — batchs nocturnes requis J+3",
      "Data quality drop 8pts — verification failures concentrées Casablanca-Est zone — review 312 records",
      "Verified businesses convert 2.3× better in RDV — XY data directly drives commercial revenue",
      "Fallback Nominatim/OpenStreetMap disponible si quota Maps atteint — à activer",
    ],
    kpis: [{ label: "Daily API Quota", value: "78%", delta: "cible: <70%", up: false }, { label: "Verification Rate", value: "79%", delta: "+2%", up: true }, { label: "Websites Found", value: "5,210", delta: "+187 cette semaine", up: true }, { label: "Data Quality", value: "79/100", delta: "−8pts WoW", up: false }],
    weeklyActivity: [420, 480, 510, 490, 530, 445, 380],
  },
  {
    id: "fabricant", name: "Fabricant Detection", type: "Business Filter & Website Identification",
    status: "building", health: "C", progress: 39, color: "#A4AABE", icon: "🏭",
    owner: "Data Team", ownerInitials: "DT", ownerTarget: "Dataset complet >65% avant Phase 3", ownerTargetMet: false,
    team: "Engineering", lastActivity: "3h ago", slaScore: 62, qualityOutput: 68,
    metrics: [{ value: "4,847", label: "Detected" }, { value: "63%", label: "With Website" }, { value: "812", label: "Verified" }],
    aiNote: "Seuil Fabricant <65% — alerte auto équipe data — plan d'action requis avant Phase 3", aiNoteType: "warning",
    description: "Automated manufacturer identification system using multi-signal detection — website analysis, taxonomy cross-reference, business registry matching to identify and classify manufacturing businesses.",
    funnel: [
      { name: "Business DB Input", count: "48,200", pct: 100, color: "#A4AABE" },
      { name: "Taxonomy Pre-filter", count: "32,776 (68%)", pct: 68, color: "#7BA3FF" },
      { name: "Website Analysis", count: "25,064 (52%)", pct: 52, color: "#4F7EFF" },
      { name: "AI Classification", count: "21,690 (45%)", pct: 45, color: "#F5A623" },
      { name: "High-Confidence Match", count: "18,316 (38%)", pct: 38, color: "#9B6DFF" },
      { name: "Human Verified", count: "9,158 (19%)", pct: 19, color: "#3ECF8E" },
    ],
    insights: [
      "Alerte: seuil <65% déclenche auto-alerte équipe data avec plan d'action suggéré (règle Clé 5)",
      "AI detection 89% accuracy — website + taxonomy cross-reference signal fusion",
      "BI-Edicom Industrie data reduces manual validation by 87% — pipeline integration recommended now",
      "Dataset 62% — scheduled finish Jun 10, retraining Jun 15 — Phase 3 readiness on track",
    ],
    kpis: [{ label: "AI Accuracy", value: "89%", delta: "+4%", up: true }, { label: "Detection Rate", value: "38%", delta: "Building", up: true }, { label: "Dataset", value: "62%", delta: "Jun 10 target", up: true }, { label: "Phase 3 Ready", value: "No", delta: "Taxonomy first", up: false }],
    weeklyActivity: [120, 145, 138, 162, 155, 148, 168],
  },
];

// Lead-to-RDV Velocity = (Leads qualifiés × Taux conversion RDV) ÷ Délai moyen (jours)
export const VELOCITY_KPI = {
  leadsQualifies: 144,
  tauxConversionRDV: 0.47,
  delaiMoyen: 3.2,
  value: parseFloat(((144 * 0.47) / 3.2).toFixed(1)),
  target: 30,
  trend: [12, 15, 18, 16, 21, 19, 21.2],
  label: "Lead-to-RDV Velocity",
  formula: "(Leads qualifiés × Taux conv. RDV) ÷ Délai moyen",
};

export interface ActivityEvent {
  id: string; type: "success" | "warning" | "critical" | "info" | "ai";
  text: string; system: string; time: string;
}

export const INITIAL_EVENTS: ActivityEvent[] = [
  { id: "1", type: "critical", text: "P0 non résolu 2h+ — Brief auto généré — Notification WhatsApp envoyée à A. Khalil", system: "Salle de Crise AI", time: "08:02" },
  { id: "2", type: "ai", text: "Lundi 08:00 — Top 3 risques + 1 opportunité envoyé à la Direction Générale", system: "Eddy AI", time: "08:00" },
  { id: "3", type: "success", text: "47 RDV confirmés aujourd'hui — M. Alami: objectif ≥50 RDV/jour EN COURS", system: "RDV Proactive", time: "07:58" },
  { id: "4", type: "critical", text: "WhatsApp qualification 34% — objectif A. Khalil ≥60% NON ATTEINT — Escalade P0", system: "WhatsApp Lead", time: "07:55" },
  { id: "5", type: "warning", text: "XY API quota à 78% — N. El Fassi: objectif <70% NON ATTEINT — Planifier batchs", system: "XY Enrichment", time: "07:50" },
  { id: "6", type: "critical", text: "3 formulaires FMC bloqués >24h — H. Radi: objectif 0 bloqué NON ATTEINT", system: "FMC Form System", time: "07:45" },
  { id: "7", type: "warning", text: "Taxonomy 58% — Y. Mansour: cible 65% avant 01/06 — 7pts manquants", system: "Taxonomy System", time: "07:40" },
  { id: "8", type: "ai", text: "Corrélation XY→RDV r=0.78 transformée en action commerciale planifiée semaine 21", system: "Eddy AI", time: "07:35" },
  { id: "9", type: "success", text: "BI-Edicom LES500 batch complet — 387 fiches — qualité données 92%", system: "BI-Edicom", time: "07:30" },
  { id: "10", type: "info", text: "XY Enrichment: 184 entreprises vérifiées — batch #847 terminé", system: "XY Enrichment", time: "07:25" },
  { id: "11", type: "ai", text: "Opportunité: 147 leads dormants WhatsApp matchent profils XY vérifiés — +230k MAD potentiel", system: "Eddy AI", time: "07:20" },
  { id: "12", type: "info", text: "Pipeline causal: Fabricant→Taxonomy→XY→FMC→BI→WhatsApp→RDV — Score SLA global: 74%", system: "Pipeline Orchestré", time: "07:15" },
];

export const LIVE_EVENTS: Omit<ActivityEvent, "id" | "time">[] = [
  { type: "success", text: "Nouveau RDV confirmé — batch callback Mardi 10h optimisé", system: "RDV Proactive" },
  { type: "critical", text: "Alerte: Fabricant detection <65% — brief auto envoyé équipe data", system: "Fabricant Detection" },
  { type: "ai", text: "Corrélation détectée: qualification WhatsApp corrèle avec Taxonomy coverage r=0.71", system: "Eddy AI" },
  { type: "warning", text: "SLA breach: propagation alerte >15min entre systèmes — vérifier pipeline", system: "Pipeline Orchestré" },
  { type: "info", text: "XY Enrichment: 12 nouvelles entreprises vérifiées — zone Casablanca-Centre", system: "XY Enrichment" },
  { type: "success", text: "Taxonomy: 3 nouvelles sous-catégories approuvées — coverage +0.4%", system: "Taxonomy System" },
  { type: "ai", text: "Prédiction: si WhatsApp fixé cette semaine → +34 RDV estimés Q2", system: "Eddy AI" },
  { type: "critical", text: "P0 WhatsApp non résolu — rappel escalade envoyé à A. Khalil", system: "Salle de Crise AI" },
];

export const STATUS_COLORS: Record<SystemStatus, string> = {
  live: "#3ECF8E", building: "#F5A623", critical: "#FF6B6B", warning: "#F5A623", paused: "#667095",
};
export const HEALTH_COLORS: Record<HealthGrade, string> = {
  "A+": "#3ECF8E", A: "#3ECF8E", "B+": "#00D4AA", B: "#F5A623", "B-": "#F5A623", "C+": "#FF6B6B", C: "#FF6B6B", D: "#FF4567",
};

// Télécontact.ma KPIs
export const TELECONTACT_KPIS = [
  { domain: "Trafic", kpi: "Sessions mensuelles", source: "Google Analytics 4", value: "124,500", target: "+15%/mois", trend: "up", delta: "+8% MoM" },
  { domain: "Trafic", kpi: "Taux de rebond", source: "Google Analytics 4", value: "61%", target: "<55%", trend: "down", delta: "+6pts vs cible" },
  { domain: "Trafic", kpi: "Pages vues / session", source: "Google Analytics 4", value: "2.8", target: ">3.5", trend: "down", delta: "-0.7 vs cible" },
  { domain: "Contenu", kpi: "Fiches entreprises actives", source: "Télécontact API", value: "38,200", target: "50k fiches", trend: "up", delta: "+1,200 cette semaine" },
  { domain: "Contenu", kpi: "Taux de complétude fiches", source: "Télécontact API", value: "62%", target: ">80%", trend: "up", delta: "+3% ce mois" },
  { domain: "Contenu", kpi: "Fiches Fabricant taggées", source: "Fabricant Detection", value: "4,847", target: "Enrichissement XY", trend: "up", delta: "+340 cette semaine" },
  { domain: "SEO", kpi: "Mots-clés Top 10 Google", source: "Semrush", value: "—", target: "Baseline Phase 0", trend: "neutral", delta: "À établir" },
  { domain: "SEO", kpi: "Trafic organique (sessions)", source: "GA4 + Search Console", value: "89,200", target: "Objectif SEO principal", trend: "up", delta: "+12% MoM" },
  { domain: "Business", kpi: "Abonnements actifs (MRR)", source: "Billing API", value: "—", target: "KPI clé monétisation", trend: "neutral", delta: "À développer" },
  { domain: "Business", kpi: "Churn rate mensuel", source: "Billing API", value: "—", target: "<5%/mois", trend: "neutral", delta: "À développer" },
  { domain: "Business", kpi: "Leads générés pour clients", source: "WhatsApp + Télécontact", value: "89", target: "Valeur abonnés", trend: "up", delta: "+12 cette semaine" },
  { domain: "Business", kpi: "Revenu par fiche premium", source: "Billing API", value: "—", target: "Optimisation pricing", trend: "neutral", delta: "À développer" },
];

// Integration table
export const INTEGRATIONS = [
  // Edicom Interne
  { domain: "EDICOM INTERNE", name: "XY Enrichment API", data: "Données entreprises enrichies, GPS, websites", status: "connected", key: "XY_ENRICHMENT_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "RDV Proactive API", data: "Appointments confirmés, taux confirmation, agents", status: "connected", key: "RDV_API_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "BI-Edicom API", data: "Formulaires LES500, taux qualité, secteurs", status: "connected", key: "BI_EDICOM_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "WhatsApp Lead API", data: "Leads entrants, qualification rate, messages", status: "connected", key: "WA_LEAD_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "Taxonomy API", data: "Catégories B2B, couverture, nouvelles sous-catégories", status: "connected", key: "TAXONOMY_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "Fabricant Detection API", data: "Entreprises détectées, taux website, fiabilité modèle", status: "connected", key: "FABRICANT_KEY", priority: "Élevée" },
  { domain: "EDICOM INTERNE", name: "FMC Form API", data: "Formulaires envoyés, réponse, blocages en attente", status: "connected", key: "FMC_KEY", priority: "Élevée" },
  // Télécontact
  { domain: "TÉLÉCONTACT.MA", name: "Trafic Web (GA4)", data: "Sessions, pages vues, sources trafic, taux rebond", status: "pending", key: "GA4_PROPERTY_ID + SECRET", priority: "Élevée" },
  { domain: "TÉLÉCONTACT.MA", name: "Fiches Entreprises API", data: "Nombre fiches, taux complétude, fiches premium", status: "to-develop", key: "TELECONTACT_ADMIN_KEY", priority: "Élevée" },
  { domain: "TÉLÉCONTACT.MA", name: "Abonnés & Revenus API", data: "Abonnements actifs, MRR, churn, nouveaux inscrits", status: "to-develop", key: "TELECONTACT_BILLING_KEY", priority: "Élevée" },
  { domain: "TÉLÉCONTACT.MA", name: "Recherches API", data: "Requêtes populaires, secteurs cherchés, conversions", status: "to-develop", key: "TELECONTACT_SEARCH_KEY", priority: "Moyenne" },
  { domain: "TÉLÉCONTACT.MA", name: "SEO Rank Tracking", data: "Positions Google, évolution, mots-clés gagnés/perdus", status: "pending", key: "SEMRUSH_API_KEY", priority: "Moyenne" },
  // Financier & CRM
  { domain: "FINANCIER & CRM", name: "CRM Edicom (Odoo)", data: "Pipeline commercial, deals fermés, CA par source", status: "to-connect", key: "CRM_API_KEY", priority: "Élevée" },
  { domain: "FINANCIER & CRM", name: "Comptabilité (Sage)", data: "CA mensuel réel, charges département, trésorerie", status: "to-connect", key: "ACCOUNTING_KEY", priority: "Élevée" },
  { domain: "FINANCIER & CRM", name: "Facturation clients", data: "Factures émises, taux recouvrement, retards", status: "to-connect", key: "BILLING_KEY", priority: "Élevée" },
  // Marketing
  { domain: "MARKETING & ACQUISITION", name: "Meta Ads API", data: "Budget dépensé, impressions, CPC, conversions WhatsApp", status: "pending", key: "META_ACCESS_TOKEN", priority: "Moyenne" },
  { domain: "MARKETING & ACQUISITION", name: "Google Ads API", data: "Campagnes actives, ROAS, mots-clés, coût par lead", status: "pending", key: "GOOGLE_ADS_KEY", priority: "Moyenne" },
  { domain: "MARKETING & ACQUISITION", name: "WhatsApp Business API", data: "Conversations ouvertes, messages envoyés/lus, opt-outs", status: "pending", key: "WABA_TOKEN + Phone ID", priority: "Élevée" },
  { domain: "MARKETING & ACQUISITION", name: "Email Marketing (Brevo)", data: "Taux ouverture, clics, désabonnements, conversions", status: "pending", key: "EMAIL_PLATFORM_KEY", priority: "Faible" },
  // Opérationnel
  { domain: "OPÉRATIONNEL", name: "PBX / Téléphonie (3CX)", data: "Appels entrants/sortants, durée moyenne, taux décrochage", status: "to-connect", key: "PBX_API_KEY", priority: "Élevée" },
  { domain: "OPÉRATIONNEL", name: "Présence Teams/Slack", data: "Disponibilité agents, temps réponse, alertes non lues", status: "pending", key: "TEAMS_WEBHOOK / SLACK_TOKEN", priority: "Moyenne" },
  { domain: "OPÉRATIONNEL", name: "Google Maps Platform", data: "Validation adresses, géocodage batch, quotas utilisés", status: "connected", key: "MAPS_API_KEY", priority: "Élevée" },
  { domain: "OPÉRATIONNEL", name: "Nominatim/OpenStreetMap", data: "Fallback enrichissement géographique si quota Maps atteint", status: "to-activate", key: "Gratuit — self-hosted", priority: "Moyenne" },
];

// Projects — Télécontact.ma Refonte
export const TELECONTACT_PROJECT = {
  title: "Refonte Stratégique Télécontact.ma",
  owner: "Direction Générale",
  duration: "6 mois (Juin → Déc 2026)",
  priority: "P0 — Stratégique",
  status: "Initialisation",
  lastUpdate: "Mai 2026",
  objective: "Transformer Télécontact.ma d'un annuaire B2B statique en une plateforme d'intelligence commerciale dynamique, monétisable, connectée aux systèmes Edicom.",
  phases: [
    {
      id: "P0", name: "Phase 0 — Audit & Cadrage Stratégique", period: "Juin 2026",
      progress: 0, status: "initialisation",
      milestones: [
        {
          id: "MS-01", name: "Audit complet de l'existant", target: "15 juin 2026", status: "todo",
          tasks: [
            { ref: "T-01.1", priority: "P0", desc: "Inventaire technique: stack actuelle, DB, APIs, hébergement", owner: "Tech Lead", effort: "8h", status: "todo" },
            { ref: "T-01.2", priority: "P0", desc: "Audit contenu: nombre de fiches, taux de complétude, fraîcheur des données", owner: "Data Team", effort: "6h", status: "todo" },
            { ref: "T-01.3", priority: "P0", desc: "Analyse concurrentielle: Pages Jaunes MA, Kompass, Societe.ma — benchmark", owner: "Product", effort: "5h", status: "todo" },
            { ref: "T-01.4", priority: "P1", desc: "Audit SEO actuel: mots-clés positionnés, trafic organique, backlinks", owner: "Marketing", effort: "4h", status: "todo" },
            { ref: "T-01.5", priority: "P1", desc: "Interviews utilisateurs: 10 clients actuels + 10 prospects sur usages attendus", owner: "Commercial", effort: "8h", status: "todo" },
          ],
        },
        {
          id: "MS-02", name: "Définition de la Vision Produit", target: "30 juin 2026", status: "todo",
          tasks: [
            { ref: "T-02.1", priority: "P0", desc: "Rédaction Product Vision Document: positionnement, cibles, USPs, modèle de revenus", owner: "DG + Product", effort: "12h", status: "todo" },
            { ref: "T-02.2", priority: "P0", desc: "Définition architecture data cible: interconnexion XY + Taxonomy + Fabricant", owner: "Tech Lead", effort: "8h", status: "todo" },
            { ref: "T-02.3", priority: "P0", desc: "Modélisation plan de monétisation: freemium, abonnements, leads payants, API marchande", owner: "DG", effort: "6h", status: "todo" },
            { ref: "T-02.4", priority: "P1", desc: "Validation budget et ressources Phase 1 — validation DG", owner: "DG", effort: "3h", status: "todo" },
          ],
        },
      ],
    },
    {
      id: "P1", name: "Phase 1 — Refonte Data & Infrastructure", period: "Juil → Août 2026",
      progress: 0, status: "planned",
      milestones: [
        {
          id: "MS-03", name: "Nouveau modèle de données", target: "15 juillet 2026", status: "todo",
          tasks: [
            { ref: "T-03.1", priority: "P0", desc: "Conception schéma données v2: fiche entreprise enrichie (XY + Taxonomy + Fabricant)", owner: "Data Architect", effort: "10h", status: "todo" },
            { ref: "T-03.2", priority: "P0", desc: "Migration et normalisation base existante vers nouveau schéma", owner: "Data Team", effort: "20h", status: "todo" },
            { ref: "T-03.3", priority: "P1", desc: "Pipeline enrichissement automatique: connexion API XY Enrichment → Télécontact.ma", owner: "Tech Lead", effort: "12h", status: "todo" },
            { ref: "T-03.4", priority: "P1", desc: "Intégration Taxonomy: catégorisation automatique de toutes les fiches entreprise", owner: "Data Team", effort: "8h", status: "todo" },
          ],
        },
        {
          id: "MS-04", name: "Infrastructure & Performance", target: "31 juillet 2026", status: "todo",
          tasks: [
            { ref: "T-04.1", priority: "P0", desc: "Migration vers infrastructure scalable cloud: objectif 99.9% uptime", owner: "DevOps", effort: "16h", status: "todo" },
            { ref: "T-04.2", priority: "P0", desc: "Mise en place CDN + cache + optimisation Core Web Vitals (LCP <2.5s)", owner: "Tech Lead", effort: "10h", status: "todo" },
            { ref: "T-04.3", priority: "P1", desc: "Architecture API RESTful v2: endpoints publics + endpoints partenaires", owner: "Backend Dev", effort: "14h", status: "todo" },
            { ref: "T-04.4", priority: "P2", desc: "Mise en place monitoring et alertes (uptime, erreurs, performance)", owner: "DevOps", effort: "6h", status: "todo" },
          ],
        },
        {
          id: "MS-05", name: "Enrichissement data 80% couverture", target: "31 août 2026", status: "todo",
          tasks: [
            { ref: "T-05.1", priority: "P0", desc: "Lancer batchs XY Enrichment sur les 38k fiches existantes", owner: "Data Team", effort: "Automatisé", status: "todo" },
            { ref: "T-05.2", priority: "P0", desc: "Détection Fabricant sur toutes les fiches — tagging automatique", owner: "AI/Data Team", effort: "8h", status: "todo" },
            { ref: "T-05.3", priority: "P1", desc: "Vérification manuelle des 5% fiches haute valeur (LES500, top secteurs)", owner: "Data Quality", effort: "12h", status: "todo" },
            { ref: "T-05.4", priority: "P1", desc: "Publication score qualité par fiche: visible dans Eddy + interface admin", owner: "Tech Lead", effort: "6h", status: "todo" },
          ],
        },
      ],
    },
    {
      id: "P2", name: "Phase 2 — Refonte UX & Produit Web", period: "Sept → Oct 2026",
      progress: 0, status: "planned",
      milestones: [
        {
          id: "MS-06", name: "Nouveau design système", target: "15 septembre 2026", status: "todo",
          tasks: [
            { ref: "T-06.1", priority: "P0", desc: "Design System complet: tokens, composants, typographie, grille — livrable Figma", owner: "UX/UI Designer", effort: "20h", status: "todo" },
            { ref: "T-06.2", priority: "P0", desc: "Wireframes haute fidélité: Homepage, Recherche, Fiche Entreprise, Dashboard Abonné", owner: "UX/UI Designer", effort: "16h", status: "todo" },
            { ref: "T-06.3", priority: "P1", desc: "Tests utilisateurs sur prototypes: 5 sessions enregistrées + rapport itération", owner: "Product", effort: "10h", status: "todo" },
            { ref: "T-06.4", priority: "P2", desc: "Déclinaison mobile-first: toutes vues optimisées PWA", owner: "Frontend Dev", effort: "8h", status: "todo" },
          ],
        },
        {
          id: "MS-07", name: "Développement Front-End v2", target: "31 octobre 2026", status: "todo",
          tasks: [
            { ref: "T-07.1", priority: "P0", desc: "Page d'accueil: moteur de recherche intelligent, suggestions auto, filtres avancés", owner: "Frontend Dev", effort: "20h", status: "todo" },
            { ref: "T-07.2", priority: "P0", desc: "Page Fiche Entreprise enrichie: infos XY, carte, contacts, produits, actualités", owner: "Frontend Dev", effort: "24h", status: "todo" },
            { ref: "T-07.3", priority: "P0", desc: "Espace abonné: tableau de bord leads, favoris, alertes sectorielles, exports", owner: "Frontend Dev", effort: "18h", status: "todo" },
            { ref: "T-07.4", priority: "P1", desc: "Intégration WhatsApp Lead: bouton contact direct depuis chaque fiche", owner: "Backend Dev", effort: "8h", status: "todo" },
            { ref: "T-07.5", priority: "P1", desc: "Module SEO on-page: métadonnées auto-générées, structured data, sitemap dynamique", owner: "Tech Lead", effort: "10h", status: "todo" },
          ],
        },
      ],
    },
    {
      id: "P3", name: "Phase 3 — Monétisation & Lancement Commercial", period: "Nov → Déc 2026",
      progress: 0, status: "planned",
      milestones: [
        {
          id: "MS-08", name: "Modèle commercial opérationnel", target: "15 novembre 2026", status: "todo",
          tasks: [
            { ref: "T-08.1", priority: "P0", desc: "Plans tarifaires: Gratuit / Pro / Enterprise — setup système", owner: "Product + Commercial", effort: "8h", status: "todo" },
            { ref: "T-08.2", priority: "P0", desc: "Intégration paiement en ligne: CMI ou similaire, factures automatiques", owner: "Backend Dev", effort: "12h", status: "todo" },
            { ref: "T-08.3", priority: "P1", desc: "Offre API Marchande: tarification à l'appel, documentation, sandbox", owner: "Tech Lead", effort: "14h", status: "todo" },
            { ref: "T-08.4", priority: "P1", desc: "Pack 'Mise en avant': fiche premium, analytics de visibilité", owner: "Product", effort: "8h", status: "todo" },
          ],
        },
        {
          id: "MS-09", name: "Lancement Beta & Go-To-Market", target: "31 décembre 2026", status: "todo",
          tasks: [
            { ref: "T-09.1", priority: "P0", desc: "Beta fermée: 50 clients pilotes Edicom — collecte feedbacks, correction bugs critiques", owner: "Product + Commercial", effort: "20h", status: "todo" },
            { ref: "T-09.2", priority: "P0", desc: "Plan de lancement: campagne SEO, outreach WhatsApp, presse B2B marocaine", owner: "Marketing", effort: "12h", status: "todo" },
            { ref: "T-09.3", priority: "P1", desc: "Onboarding 10 premiers clients payants — accompagnement dédié", owner: "Commercial", effort: "10h", status: "todo" },
            { ref: "T-09.4", priority: "P2", desc: "Connexion Eddy ↔ Télécontact.ma: KPIs plateforme remontent dans dashboard", owner: "Tech Lead", effort: "8h", status: "todo" },
            { ref: "T-09.5", priority: "P2", desc: "Publication rapport de lancement: métriques, revenus, pipeline, next steps", owner: "DG", effort: "4h", status: "todo" },
          ],
        },
      ],
    },
  ],
};

// Immediate action plan
export const IMMEDIATE_ACTIONS = [
  { priority: "P0", delay: "Cette semaine", action: "Relancer l'entraînement du WhatsApp Bot — objectif qualification 60%", owner: "A. Khalil", done: false },
  { priority: "P0", delay: "Cette semaine", action: "Débloquer les 3 formulaires FMC en attente d'approbation Operations", owner: "H. Radi", done: false },
  { priority: "P0", delay: "J+3", action: "Planifier batchs XY Enrichment en dehors heures de pointe (avant 14h)", owner: "N. El Fassi", done: false },
  { priority: "P0", delay: "J+5", action: "Fixer objectif Taxonomy 65% avant 01/06 — plan de production", owner: "Y. Mansour", done: false },
  { priority: "P1", delay: "J+7", action: "Créer section 'Module Projets' dans Eddy — commencer Télécontact.ma", owner: "Tech Lead", done: true },
  { priority: "P1", delay: "J+7", action: "Initier audit Télécontact.ma: stack technique + DB + trafic GA4", owner: "Tech Lead + Data", done: false },
  { priority: "P1", delay: "J+10", action: "Connecter Google Analytics 4 de Télécontact.ma à Eddy (premier KPI externe)", owner: "Tech Lead", done: false },
  { priority: "P1", delay: "J+10", action: "Structurer les 3 niveaux de lecture du dashboard (Stratégique / Opérationnel / Technique)", owner: "Product", done: true },
  { priority: "P2", delay: "J+14", action: "Définir Product Vision Document Télécontact.ma — session de travail DG", owner: "DG", done: false },
  { priority: "P2", delay: "J+14", action: "Créer KPI maître 'Lead-to-RDV Velocity' dans Eddy — premier calcul hebdomadaire", owner: "Tech Lead", done: true },
];
