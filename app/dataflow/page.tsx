"use client";
import { useEffect, useRef } from "react";
import { Panel, PanelHeader, PanelTitle, PanelBody, ProgressBar } from "@/components/ui";

const PIPELINES = [
  {
    name: "Lead Processing Pipeline",
    color: "#FF6B6B",
    steps: [
      { name: "Business Pages", value: "1,847 visits", pct: 100, color: "#4F7EFF" },
      { name: "WhatsApp Contact", value: "423 (23%)", pct: 23, color: "#00D4AA" },
      { name: "AI Qualification", value: "144 (34%)", pct: 34, color: "#FF6B6B" },
      { name: "Lead Routing", value: "132 (31%)", pct: 31, color: "#F5A623" },
      { name: "Business Delivery", value: "89 (21%)", pct: 21, color: "#9B6DFF" },
      { name: "Marketplace", value: "67 (16%)", pct: 16, color: "#3ECF8E" },
    ],
  },
  {
    name: "AI Enrichment Pipeline",
    color: "#3ECF8E",
    steps: [
      { name: "Raw Business Data", value: "48,200", pct: 100, color: "#667095" },
      { name: "XY Map Verification", value: "38,078 (79%)", pct: 79, color: "#3ECF8E" },
      { name: "Taxonomy Classified", value: "27,960 (58%)", pct: 58, color: "#9B6DFF" },
      { name: "Website Detected", value: "5,210 (14%)", pct: 14, color: "#4F7EFF" },
      { name: "Fabricant Identified", value: "4,847 (10%)", pct: 10, color: "#F5A623" },
      { name: "Gold Profile", value: "3,200 (7%)", pct: 7, color: "#00D4AA" },
    ],
  },
  {
    name: "Commercial Appointment Pipeline",
    color: "#4F7EFF",
    steps: [
      { name: "Leads Contacted", value: "1,200", pct: 100, color: "#4F7EFF" },
      { name: "First Response", value: "936 (78%)", pct: 78, color: "#7BA3FF" },
      { name: "Qualified Interest", value: "744 (62%)", pct: 62, color: "#00D4AA" },
      { name: "Appointment Set", value: "576 (48%)", pct: 48, color: "#F5A623" },
      { name: "Confirmed RDV", value: "528 (44%)", pct: 44, color: "#3ECF8E" },
      { name: "Completed", value: "456 (38%)", pct: 38, color: "#3ECF8E" },
    ],
  },
];

const ORCHESTRATION = [
  { label: "Enrichment Pipeline", value: "Running — batch #847", pct: 68, color: "#00D4AA", status: "running" },
  { label: "AI Qualification Engine", value: "Degraded — 34% vs 60% target", pct: 34, color: "#FF6B6B", status: "critical" },
  { label: "RDV Assignment System", value: "Running — 94% confirm rate", pct: 94, color: "#3ECF8E", status: "running" },
  { label: "Taxonomy Classification", value: "Building — 58% coverage", pct: 58, color: "#9B6DFF", status: "building" },
  { label: "Map API Verification", value: "Throttled — 78% daily quota", pct: 78, color: "#F5A623", status: "warning" },
  { label: "Fabricant Detection ML", value: "Training — 62% dataset ready", pct: 62, color: "#A4AABE", status: "building" },
];

function DataFlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx;

    const W = canvas.offsetWidth || 800;
    const H = 200;
    canvas.width = W;
    canvas.height = H;

    const nodes = [
      { x: 0.06 * W, y: 100, label: "Raw Data", color: "#667095" },
      { x: 0.22 * W, y: 100, label: "XY Enrich", color: "#3ECF8E" },
      { x: 0.38 * W, y: 60, label: "Taxonomy", color: "#9B6DFF" },
      { x: 0.38 * W, y: 150, label: "BI-Edicom", color: "#00D4AA" },
      { x: 0.56 * W, y: 40, label: "Fabricant", color: "#F5A623" },
      { x: 0.56 * W, y: 120, label: "WhatsApp", color: "#FF6B6B" },
      { x: 0.74 * W, y: 100, label: "RDV", color: "#4F7EFF" },
      { x: 0.90 * W, y: 80, label: "Market", color: "#3ECF8E" },
    ];

    const flows = [
      { from: 0, to: 1, color: "#4F7EFF" },
      { from: 1, to: 2, color: "#00D4AA" },
      { from: 1, to: 3, color: "#00D4AA" },
      { from: 2, to: 4, color: "#9B6DFF" },
      { from: 2, to: 5, color: "#FF6B6B" },
      { from: 3, to: 6, color: "#00D4AA" },
      { from: 5, to: 6, color: "#F5A623" },
      { from: 6, to: 7, color: "#3ECF8E" },
    ];

    const particles: { flow: number; t: number; speed: number; size: number }[] = [];
    flows.forEach((_, fi) => {
      for (let i = 0; i < 3; i++) {
        particles.push({ flow: fi, t: i / 3, speed: 0.004 + Math.random() * 0.003, size: 2.5 + Math.random() * 2 });
      }
    });

    function draw() {
      c.clearRect(0, 0, W, H);

      // Draw flow lines
      flows.forEach((f) => {
        const a = nodes[f.from], b = nodes[f.to];
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 25;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.quadraticCurveTo(mx, my, b.x, b.y);
        c.strokeStyle = f.color + "25";
        c.lineWidth = 1;
        c.setLineDash([4, 4]);
        c.stroke();
        c.setLineDash([]);
      });

      // Animate particles
      particles.forEach((p) => {
        p.t += p.speed;
        if (p.t > 1) p.t = 0;
        const f = flows[p.flow];
        const a = nodes[f.from], b = nodes[f.to];
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 25;
        const t = p.t;
        const x = (1-t)*(1-t)*a.x + 2*(1-t)*t*mx + t*t*b.x;
        const y = (1-t)*(1-t)*a.y + 2*(1-t)*t*my + t*t*b.y;
        c.beginPath();
        c.arc(x, y, p.size, 0, Math.PI * 2);
        c.fillStyle = f.color + "CC";
        c.fill();
        c.beginPath();
        c.arc(x, y, p.size + 2, 0, Math.PI * 2);
        c.fillStyle = f.color + "30";
        c.fill();
      });

      // Draw nodes
      nodes.forEach((n) => {
        c.beginPath();
        c.arc(n.x, n.y, 18, 0, Math.PI * 2);
        c.fillStyle = n.color + "40";
        c.fill();
        c.strokeStyle = n.color + "90";
        c.lineWidth = 1.5;
        c.stroke();

        c.fillStyle = n.color;
        c.font = "600 9px DM Sans, sans-serif";
        c.textAlign = "center";
        c.fillText(n.label, n.x, n.y + 32);
      });

      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return <canvas ref={canvasRef} style={{ width: "100%", height: 200, display: "block" }} />;
}

export default function DataflowPage() {
  return (
    <div>
      {/* Animated canvas */}
      <Panel style={{ marginBottom: 14 } as React.CSSProperties}>
        <PanelHeader>
          <PanelTitle>Live Data Flow — Particle Visualization</PanelTitle>
          <span style={{ fontSize: 9, color: "var(--green)", fontWeight: 700, animation: "pulse 2s infinite" }}>⬤ STREAMING</span>
        </PanelHeader>
        <PanelBody style={{ padding: "16px" }}>
          <DataFlowCanvas />
        </PanelBody>
      </Panel>

      {/* Orchestration status */}
      <Panel style={{ marginBottom: 14 } as React.CSSProperties}>
        <PanelHeader><PanelTitle>Pipeline Orchestration Status</PanelTitle></PanelHeader>
        <PanelBody>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {ORCHESTRATION.map((o) => (
              <div key={o.label} style={{
                background: o.status === "critical" ? "var(--coral-dim)" :
                             o.status === "warning" ? "var(--amber-dim)" :
                             o.status === "running" ? "var(--green-dim)" : "var(--bg-3)",
                border: `1px solid ${o.status === "critical" ? "rgba(255,107,107,0.2)" :
                                      o.status === "warning" ? "rgba(245,166,35,0.2)" :
                                      o.status === "running" ? "rgba(62,207,142,0.2)" : "var(--border)"}`,
                borderRadius: 8, padding: "11px 12px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600,
                    color: o.status === "critical" ? "var(--coral)" :
                           o.status === "warning" ? "var(--amber)" :
                           o.status === "running" ? "var(--green)" : "var(--text-2)",
                  }}>
                    ● {o.label}
                  </span>
                  <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10, color: o.color }}>{o.pct}%</span>
                </div>
                <div style={{ fontSize: 9.5, color: "var(--text-2)", marginBottom: 6 }}>{o.value}</div>
                <ProgressBar value={o.pct} color={o.color} />
              </div>
            ))}
          </div>
        </PanelBody>
      </Panel>

      {/* Pipeline funnels */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {PIPELINES.map((pipeline) => (
          <Panel key={pipeline.name}>
            <PanelHeader>
              <PanelTitle style={{ color: pipeline.color } as React.CSSProperties}>
                {pipeline.name}
              </PanelTitle>
            </PanelHeader>
            <PanelBody>
              {pipeline.steps.map((step, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, marginBottom: 4 }}>
                    <span style={{ color: "var(--text-1)", fontWeight: 500 }}>{step.name}</span>
                    <span style={{ color: "var(--text-3)", fontFamily: "var(--font-dm-mono)" }}>{step.value}</span>
                  </div>
                  <div style={{ height: 18, background: "var(--bg-4)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: `${step.pct}%`,
                      background: step.color, opacity: 0.5, borderRadius: 3,
                      display: "flex", alignItems: "center", transition: "width 1.2s ease",
                    }} />
                  </div>
                </div>
              ))}
            </PanelBody>
          </Panel>
        ))}
      </div>
    </div>
  );
}
