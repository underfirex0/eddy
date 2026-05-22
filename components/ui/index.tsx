"use client";
import { ReactNode } from "react";
import { HEALTH_COLORS } from "@/lib/data";
import type { HealthGrade, SystemStatus } from "@/lib/data";

// ─── KPI Card ───────────────────────────────────────
interface KpiProps {
  label: string;
  value: string;
  delta?: string;
  up?: boolean;
  glowColor?: string;
  sub?: string;
}
export function KpiCard({ label, value, delta, up, glowColor, sub }: KpiProps) {
  return (
    <div
      style={{
        background: "var(--bg-2)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "16px",
        position: "relative",
        overflow: "hidden",
        transition: "border-color .2s, transform .2s",
      }}
      className="kpi-card-hover"
    >
      {glowColor && (
        <div
          style={{
            position: "absolute", top: -20, right: -20,
            width: 80, height: 80, borderRadius: "50%",
            background: glowColor, filter: "blur(30px)", opacity: 0.12,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ fontSize: 9, color: "var(--text-2)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--font-syne)", fontSize: 26, fontWeight: 700, letterSpacing: -1, color: "var(--text-0)", lineHeight: 1, marginBottom: 6 }}>
        {value}
        {sub && <span style={{ fontSize: 14, fontWeight: 400, opacity: 0.5, marginLeft: 2 }}>{sub}</span>}
      </div>
      {delta && (
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 3,
          fontSize: 9.5, padding: "2px 6px", borderRadius: 99, fontWeight: 500,
          background: up ? "var(--green-dim)" : "var(--coral-dim)",
          color: up ? "var(--green)" : "var(--coral)",
        }}>
          {up ? "↑" : "↓"} {delta}
        </div>
      )}
    </div>
  );
}

// ─── Panel ───────────────────────────────────────────
export function Panel({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={className}
      style={{
        background: "var(--bg-2)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "var(--shadow)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PanelHeader({ children }: { children: ReactNode }) {
  return (
    <div style={{
      padding: "12px 16px",
      borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
    }}>
      {children}
    </div>
  );
}

export function PanelTitle({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 600,
      color: "var(--text-0)", display: "flex", alignItems: "center", gap: 6,
      ...style,
    }}>
      {children}
    </div>
  );
}

export function PanelBody({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return <div style={{ padding: "14px 16px", ...style }}>{children}</div>;
}

// ─── Badge ───────────────────────────────────────────
const BADGE_STYLES = {
  live: { bg: "var(--green-dim)", color: "var(--green)", border: "rgba(62,207,142,0.2)" },
  building: { bg: "var(--amber-dim)", color: "var(--amber)", border: "rgba(245,166,35,0.2)" },
  critical: { bg: "var(--coral-dim)", color: "var(--coral)", border: "rgba(255,107,107,0.2)" },
  warning: { bg: "var(--amber-dim)", color: "var(--amber)", border: "rgba(245,166,35,0.2)" },
  paused: { bg: "var(--bg-4)", color: "var(--text-2)", border: "var(--border)" },
  ai: { bg: "var(--accent-glow)", color: "var(--accent-2)", border: "rgba(79,126,255,0.2)" },
  info: { bg: "var(--accent-glow)", color: "var(--accent-2)", border: "rgba(79,126,255,0.2)" },
  purple: { bg: "var(--purple-dim)", color: "var(--purple)", border: "rgba(155,109,255,0.2)" },
};

export function Badge({ type, children }: { type: keyof typeof BADGE_STYLES; children: ReactNode }) {
  const s = BADGE_STYLES[type] || BADGE_STYLES.info;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      fontSize: "8.5px", fontWeight: 600, padding: "2px 7px",
      borderRadius: 99, letterSpacing: "0.4px", textTransform: "uppercase",
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

// ─── Health Badge ─────────────────────────────────────
export function HealthBadge({ grade }: { grade: HealthGrade }) {
  return (
    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, fontWeight: 600, color: HEALTH_COLORS[grade] }}>
      {grade}
    </span>
  );
}

// ─── Status Badge ─────────────────────────────────────
export function StatusBadge({ status }: { status: SystemStatus }) {
  return <Badge type={status}>{status}</Badge>;
}

// ─── Progress Bar ─────────────────────────────────────
const PROGRESS_GRADIENTS: Record<string, string> = {
  blue: "linear-gradient(90deg, #4F7EFF, #9B6DFF)",
  teal: "linear-gradient(90deg, #00D4AA, #00A890)",
  amber: "linear-gradient(90deg, #F5A623, #E08B10)",
  coral: "linear-gradient(90deg, #FF6B6B, #FF4444)",
  green: "linear-gradient(90deg, #3ECF8E, #28B078)",
  purple: "linear-gradient(90deg, #9B6DFF, #7A4BF0)",
  gray: "linear-gradient(90deg, #A4AABE, #667095)",
};

export function ProgressBar({
  value, color = "blue", height = 3, style,
}: {
  value: number; color?: keyof typeof PROGRESS_GRADIENTS | string; height?: number; style?: React.CSSProperties;
}) {
  const gradient = PROGRESS_GRADIENTS[color] || `linear-gradient(90deg, ${color}, ${color})`;
  return (
    <div style={{ height, background: "var(--bg-5)", borderRadius: 99, overflow: "hidden", ...style }}>
      <div style={{
        height: "100%", borderRadius: 99,
        background: gradient,
        width: `${Math.min(100, Math.max(0, value))}%`,
        transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
      }} />
    </div>
  );
}

// ─── Section Header ───────────────────────────────────
export function SectionHeader({
  title, subtitle, action, onAction,
}: { title: string; subtitle?: string; action?: string; onAction?: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
      <div>
        <div style={{ fontFamily: "var(--font-syne)", fontSize: 14, fontWeight: 700, color: "var(--text-0)" }}>
          {title}
        </div>
        {subtitle && <div style={{ fontSize: 10, color: "var(--text-2)", marginTop: 2 }}>{subtitle}</div>}
      </div>
      {action && (
        <button onClick={onAction} style={{ fontSize: 10, color: "var(--accent)", background: "none", border: "none", cursor: "pointer" }}>
          {action} →
        </button>
      )}
    </div>
  );
}

// ─── Divider ─────────────────────────────────────────
export function Divider({ my = 14 }: { my?: number }) {
  return <div style={{ height: 1, background: "var(--border)", margin: `${my}px 0` }} />;
}

// ─── Avatar ───────────────────────────────────────────
export function Avatar({ initials, color, size = 26 }: { initials: string; color?: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: color || "linear-gradient(135deg, var(--accent), var(--purple))",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--font-syne)", fontSize: size * 0.35, fontWeight: 700, color: "#fff",
    }}>
      {initials}
    </div>
  );
}

// ─── Alert Card ───────────────────────────────────────
const ALERT_STYLES = {
  critical: {
    bg: "var(--crimson-dim)", border: "rgba(255,69,103,0.3)",
    accent: "var(--crimson)", titleColor: "var(--crimson)",
  },
  warning: {
    bg: "var(--amber-dim)", border: "rgba(245,166,35,0.25)",
    accent: "var(--amber)", titleColor: "var(--amber)",
  },
  info: {
    bg: "var(--bg-3)", border: "var(--border)",
    accent: "transparent", titleColor: "var(--text-0)",
  },
  success: {
    bg: "var(--green-dim)", border: "rgba(62,207,142,0.2)",
    accent: "var(--green)", titleColor: "var(--green)",
  },
};

export function AlertCard({
  type, title, body, meta, icon, onClick,
}: {
  type: keyof typeof ALERT_STYLES; title: string; body?: string; meta?: string; icon?: string; onClick?: () => void;
}) {
  const s = ALERT_STYLES[type];
  return (
    <div
      onClick={onClick}
      style={{
        background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8,
        padding: "10px 12px", marginBottom: 8, cursor: onClick ? "pointer" : "default",
        display: "flex", gap: 10, alignItems: "flex-start",
        position: "relative", overflow: "hidden",
        transition: "border-color .15s",
      }}
    >
      {s.accent !== "transparent" && (
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: s.accent }} />
      )}
      <div style={{ paddingLeft: s.accent !== "transparent" ? 4 : 0, flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: s.titleColor, marginBottom: 2 }}>
          {icon && <span style={{ marginRight: 5 }}>{icon}</span>}{title}
        </div>
        {body && <div style={{ fontSize: 10, color: "var(--text-2)", lineHeight: 1.45 }}>{body}</div>}
        {meta && <div style={{ fontSize: 9, color: "var(--text-3)", marginTop: 4, fontFamily: "var(--font-dm-mono)" }}>{meta}</div>}
      </div>
    </div>
  );
}

// ─── Funnel ───────────────────────────────────────────
export function Funnel({ steps }: { steps: { name: string; count: string; pct: number; color: string }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {steps.map((step, i) => (
        <div key={i}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 4 }}>
            <span style={{ color: "var(--text-1)", fontWeight: 500 }}>{step.name}</span>
            <span style={{ color: "var(--text-2)", fontFamily: "var(--font-dm-mono)" }}>{step.count}</span>
          </div>
          <div style={{ height: 24, background: "var(--bg-4)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${step.pct}%`,
              background: step.color, opacity: 0.35, borderRadius: 4,
              display: "flex", alignItems: "center", paddingLeft: 8,
              transition: "width 1.2s ease",
            }}>
              <div style={{ height: "100%", width: "100%", background: step.color, opacity: 0.6, borderRadius: 4 }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Stat Row ─────────────────────────────────────────
export function StatRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
      <span style={{ fontSize: 10.5, color: "var(--text-2)" }}>{label}</span>
      <span style={{ fontSize: 11, fontFamily: "var(--font-dm-mono)", fontWeight: 500, color: color || "var(--text-0)" }}>{value}</span>
    </div>
  );
}

// ─── Mini Sparkline ──────────────────────────────────
export function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80, h = 28;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" opacity={0.8} />
    </svg>
  );
}

// ─── Btn ──────────────────────────────────────────────
export function Btn({
  children, onClick, primary, small, style,
}: {
  children: ReactNode; onClick?: () => void; primary?: boolean; small?: boolean; style?: React.CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        padding: small ? "3px 8px" : "4px 10px",
        borderRadius: 6,
        border: primary ? "none" : "1px solid var(--border-2)",
        background: primary ? "var(--accent)" : "transparent",
        color: primary ? "#fff" : "var(--text-2)",
        fontSize: small ? 10 : 11, cursor: "pointer",
        transition: "all .15s", fontFamily: "inherit",
        fontWeight: primary ? 500 : 400,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
