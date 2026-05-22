"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SYSTEMS } from "@/lib/data";

const NODES = [
  { id: "raw", x: 80, y: 260, name: "Raw Data", stat: "48,200 records", color: "#4F7EFF", icon: "🗄", health: "healthy" },
  { id: "xy", x: 260, y: 260, name: "XY Enrichment", stat: "38k verified ⚠", color: "#3ECF8E", icon: "🗺", health: "warning" },
  { id: "taxonomy", x: 440, y: 140, name: "Taxonomy", stat: "58% coverage ⚠", color: "#9B6DFF", icon: "🏷", health: "warning" },
  { id: "bi", x: 260, y: 420, name: "BI-Edicom", stat: "387 forms", color: "#00D4AA", icon: "📊", health: "healthy" },
  { id: "fmc", x: 80, y: 420, name: "FMC Forms", stat: "3 blocked 🔴", color: "#F5A623", icon: "📋", health: "critical" },
  { id: "fabricant", x: 600, y: 140, name: "Fabricant", stat: "4,847 found", color: "#A4AABE", icon: "🏭", health: "healthy" },
  { id: "whatsapp", x: 480, y: 340, name: "WhatsApp Lead", stat: "34% qualify 🔴", color: "#FF6B6B", icon: "💬", health: "critical" },
  { id: "rdv", x: 660, y: 300, name: "RDV Proactive", stat: "94% confirm ✓", color: "#4F7EFF", icon: "📅", health: "healthy" },
  { id: "marketplace", x: 780, y: 200, name: "Marketplace", stat: "67 live", color: "#3ECF8E", icon: "🛒", health: "healthy" },
];

const EDGES = [
  { from: "raw", to: "xy", color: "#4F7EFF", label: "Raw data" },
  { from: "xy", to: "taxonomy", color: "#00D4AA", label: "Enriched records" },
  { from: "xy", to: "bi", color: "#00D4AA", label: "Verified data" },
  { from: "fmc", to: "bi", color: "#F5A623", label: "Form submissions" },
  { from: "taxonomy", to: "fabricant", color: "#9B6DFF", label: "Classified data" },
  { from: "taxonomy", to: "whatsapp", color: "#FF6B6B", label: "Category routing" },
  { from: "bi", to: "rdv", color: "#00D4AA", label: "Intelligence" },
  { from: "xy", to: "rdv", color: "#3ECF8E", label: "Verified leads" },
  { from: "whatsapp", to: "rdv", color: "#FF6B6B", label: "Qualified leads" },
  { from: "whatsapp", to: "marketplace", color: "#3ECF8E", label: "Deliveries" },
  { from: "rdv", to: "marketplace", color: "#4F7EFF", label: "Appointments" },
  { from: "fabricant", to: "marketplace", color: "#A4AABE", label: "Fabricants" },
];

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function midpoint(x1: number, y1: number, x2: number, y2: number, offset = -30) {
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 + offset };
}

const HEALTH_BORDER: Record<string, string> = {
  healthy: "#3ECF8E",
  warning: "#F5A623",
  critical: "#FF6B6B",
};

export default function MapPage() {
  const router = useRouter();
  const [animated, setAnimated] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<string | null>(null);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 14, fontWeight: 700, color: "var(--text-0)" }}>System Connection Map</div>
          <div style={{ fontSize: 10, color: "var(--text-2)", marginTop: 2 }}>Interactive dependency & data flow visualization · Click nodes to explore systems</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setAnimated(!animated)}
            style={{
              padding: "4px 12px", borderRadius: 6, border: "1px solid var(--border-2)",
              background: animated ? "var(--accent-glow)" : "transparent",
              color: animated ? "var(--accent-2)" : "var(--text-2)",
              fontSize: 11, cursor: "pointer",
            }}
          >
            {animated ? "⬤ Flow Animated" : "○ Flow Paused"}
          </button>
          <button style={{ padding: "4px 12px", borderRadius: 6, border: "none", background: "var(--accent)", color: "#fff", fontSize: 11, cursor: "pointer" }}>
            Export Map
          </button>
        </div>
      </div>

      {/* Map canvas */}
      <div style={{
        background: "var(--bg-2)", border: "1px solid var(--border)",
        borderRadius: 14, overflow: "hidden", position: "relative",
      }}>
        <svg
          viewBox="0 0 920 560"
          style={{ width: "100%", height: 520 }}
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
            <marker id="arrow-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>

          {/* Grid dots */}
          {Array.from({ length: 20 }, (_, row) =>
            Array.from({ length: 24 }, (_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 40 + 20}
                cy={row * 30 + 20}
                r="1"
                fill="rgba(255,255,255,0.04)"
              />
            ))
          )}

          {/* Edges */}
          {EDGES.map((edge) => {
            const from = getNode(edge.from);
            const to = getNode(edge.to);
            if (!from || !to) return null;
            const mid = midpoint(from.x, from.y, to.x, to.y);
            const isActive = selected === edge.from || selected === edge.to || hoveredEdge === `${edge.from}-${edge.to}`;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={`M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`}
                  fill="none"
                  stroke={edge.color}
                  strokeOpacity={isActive ? 0.7 : 0.2}
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={animated ? "8 5" : "none"}
                  style={animated ? {
                    animation: "flowDash 2s linear infinite",
                    strokeDashoffset: 0,
                  } : undefined}
                  markerEnd="url(#arrow)"
                />
              </g>
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isSelected = selected === node.id;
            const systemExists = SYSTEMS.some((s) => s.id === node.id);
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (systemExists) router.push(`/systems/${node.id}`);
                  setSelected(isSelected ? null : node.id);
                }}
              >
                {/* Glow ring for selected */}
                {isSelected && (
                  <circle r="42" fill={node.color} fillOpacity="0.08" stroke={node.color} strokeOpacity="0.3" strokeWidth="1" />
                )}
                {/* Node box */}
                <rect
                  x="-52" y="-34" width="104" height="68" rx="10"
                  fill="var(--bg-3)"
                  stroke={HEALTH_BORDER[node.health] || "var(--border-2)"}
                  strokeWidth={isSelected ? 2 : 1}
                  opacity={isSelected ? 1 : 0.95}
                />
                {/* Color top bar */}
                <rect x="-52" y="-34" width="104" height="3" rx="2" fill={node.color} opacity="0.7" />

                {/* Icon */}
                <text textAnchor="middle" y="-8" fontSize="16" style={{ userSelect: "none" }}>{node.icon}</text>
                {/* Name */}
                <text textAnchor="middle" y="10" fontSize="9" fontWeight="700" fill="var(--text-0)" style={{ fontFamily: "var(--font-syne)" }}>{node.name}</text>
                {/* Stat */}
                <text textAnchor="middle" y="24" fontSize="8" fill="var(--text-3)">{node.stat}</text>

                {/* Health dot */}
                <circle cx="42" cy="-24" r="4" fill={HEALTH_BORDER[node.health]} />
              </g>
            );
          })}

          {/* Legend */}
          <g transform="translate(16, 500)">
            <rect x="-4" y="-14" width="320" height="36" rx="6" fill="var(--bg-3)" stroke="var(--border)" />
            {[
              { color: "#3ECF8E", label: "Healthy" },
              { color: "#F5A623", label: "Warning" },
              { color: "#FF6B6B", label: "Critical" },
              { color: "#4F7EFF", label: "Data flow" },
            ].map((item, i) => (
              <g key={item.label} transform={`translate(${i * 78 + 10}, 0)`}>
                <circle cx="0" cy="4" r="4" fill={item.color} />
                <text x="10" y="8" fontSize="9" fill="var(--text-2)">{item.label}</text>
              </g>
            ))}
          </g>
        </svg>

        {/* Selected system info */}
        {selected && (() => {
          const sys = SYSTEMS.find((s) => s.id === selected);
          const node = NODES.find((n) => n.id === selected);
          if (!sys || !node) return null;
          return (
            <div style={{
              position: "absolute", top: 14, right: 14,
              background: "var(--bg-1)", border: "1px solid var(--border-2)",
              borderRadius: 10, padding: 14, width: 200,
              boxShadow: "var(--shadow-lg)",
            }}>
              <div style={{ fontSize: 14, marginBottom: 6 }}>{sys.icon}</div>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)", marginBottom: 4 }}>{sys.name}</div>
              <div style={{ fontSize: 9.5, color: "var(--text-3)", marginBottom: 10 }}>{sys.type}</div>
              <div style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, marginBottom: 4 }}>
                  <span style={{ color: "var(--text-2)" }}>Progress</span>
                  <span style={{ fontFamily: "var(--font-dm-mono)", color: "var(--text-0)" }}>{sys.progress}%</span>
                </div>
                <div style={{ height: 3, background: "var(--bg-5)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${sys.progress}%`, background: sys.color, borderRadius: 99 }} />
                </div>
              </div>
              {sys.metrics.map((m) => (
                <div key={m.label} style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 4 }}>
                  <span style={{ color: "var(--text-3)" }}>{m.label}</span>
                  <span style={{ fontFamily: "var(--font-dm-mono)", color: "var(--text-0)" }}>{m.value}</span>
                </div>
              ))}
              <button
                onClick={() => router.push(`/systems/${sys.id}`)}
                style={{
                  width: "100%", marginTop: 10, padding: "5px 0", borderRadius: 6, border: "none",
                  background: "var(--accent)", color: "#fff", fontSize: 10, cursor: "pointer",
                }}
              >
                Open System Detail →
              </button>
            </div>
          );
        })()}
      </div>

      {/* Dependency table */}
      <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 600, color: "var(--text-0)" }}>
            Dependency Matrix
          </div>
          <div style={{ padding: "8px 16px" }}>
            {[
              { sys: "WhatsApp Lead", deps: "Taxonomy, XY Enrichment", risk: "High" },
              { sys: "Fabricant Detection", deps: "XY Enrichment, Taxonomy", risk: "Medium" },
              { sys: "BI-Edicom", deps: "FMC Forms", risk: "Medium" },
              { sys: "RDV Proactive", deps: "BI-Edicom, XY Enrichment", risk: "Low" },
            ].map((d, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text-0)" }}>{d.sys}</div>
                  <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>→ {d.deps}</div>
                </div>
                <span style={{
                  fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99, textTransform: "uppercase",
                  color: d.risk === "High" ? "var(--coral)" : d.risk === "Medium" ? "var(--amber)" : "var(--green)",
                  background: d.risk === "High" ? "var(--coral-dim)" : d.risk === "Medium" ? "var(--amber-dim)" : "var(--green-dim)",
                }}>{d.risk}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 600, color: "var(--text-0)" }}>
            Bottlenecks & Operational Risks
          </div>
          <div style={{ padding: "10px 14px" }}>
            {[
              { icon: "🔴", text: "WhatsApp qualification rate at 34% blocks lead delivery to RDV", severity: "P0" },
              { icon: "🔴", text: "FMC Form backlog delays BI-Edicom data freshness", severity: "P0" },
              { icon: "⚠️", text: "XY API rate limit risks enrichment pipeline pause", severity: "P1" },
              { icon: "⚠️", text: "Taxonomy gap degrading WhatsApp routing accuracy", severity: "P1" },
            ].map((b, i) => (
              <div key={i} style={{
                display: "flex", gap: 8, padding: "8px 0",
                borderBottom: i < 3 ? "1px solid var(--border)" : "none",
              }}>
                <span style={{ fontSize: 12, flexShrink: 0, marginTop: 1 }}>{b.icon}</span>
                <div style={{ flex: 1, fontSize: 10.5, color: "var(--text-1)", lineHeight: 1.4 }}>{b.text}</div>
                <span style={{
                  fontSize: 8, fontWeight: 700, padding: "2px 5px", borderRadius: 4,
                  background: i < 2 ? "var(--crimson-dim)" : "var(--amber-dim)",
                  color: i < 2 ? "var(--crimson)" : "var(--amber)",
                  flexShrink: 0, alignSelf: "flex-start",
                }}>{b.severity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes flowDash { to { stroke-dashoffset: -26; } }`}</style>
    </div>
  );
}
