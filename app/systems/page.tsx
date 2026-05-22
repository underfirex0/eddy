"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SYSTEMS, STATUS_COLORS } from "@/lib/data";
import { Badge, ProgressBar, SectionHeader, Sparkline, HealthBadge, StatusBadge } from "@/components/ui";

type Filter = "all" | "live" | "building" | "critical" | "warning";

export default function SystemsRegistry() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<"health" | "progress" | "name">("progress");

  const filtered = SYSTEMS
    .filter((s) => filter === "all" || s.status === filter)
    .sort((a, b) => {
      if (sort === "progress") return b.progress - a.progress;
      if (sort === "name") return a.name.localeCompare(b.name);
      const grades = ["A+","A","B+","B","B-","C+","C","D"];
      return grades.indexOf(a.health) - grades.indexOf(b.health);
    });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 18 }}>
        <div>
          <SectionHeader
            title="Systems Registry"
            subtitle="7 operational systems · Click any card for full operational detail"
          />
          <div style={{ display: "flex", gap: 6 }}>
            {(["all","live","building","critical","warning"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "3px 10px", borderRadius: 99, border: "1px solid var(--border-2)",
                  background: filter === f ? "var(--accent)" : "transparent",
                  color: filter === f ? "#fff" : "var(--text-2)",
                  fontSize: 10, cursor: "pointer", textTransform: "capitalize",
                  fontFamily: "inherit", transition: "all .15s",
                }}
              >
                {f === "all" ? `All (${SYSTEMS.length})` : f}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            style={{
              padding: "4px 10px", borderRadius: 6, border: "1px solid var(--border-2)",
              background: "var(--bg-2)", color: "var(--text-1)", fontSize: 11, cursor: "pointer",
            }}
          >
            <option value="progress">Sort by Progress</option>
            <option value="health">Sort by Health</option>
            <option value="name">Sort by Name</option>
          </select>
          <button style={{
            padding: "4px 12px", borderRadius: 6, border: "none",
            background: "var(--accent)", color: "#fff", fontSize: 11, cursor: "pointer",
          }}>+ Add System</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {filtered.map((s) => (
          <div
            key={s.id}
            onClick={() => router.push(`/systems/${s.id}`)}
            style={{
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: 14, padding: 18, cursor: "pointer",
              transition: "all .2s", position: "relative", overflow: "hidden",
            }}
          >
            {/* Color accent top bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: `linear-gradient(90deg, ${s.color}, transparent)`,
            }} />
            {/* Glow bg */}
            <div style={{
              position: "absolute", top: -20, right: -20, width: 100, height: 100,
              borderRadius: "50%", background: s.color, filter: "blur(40px)", opacity: 0.05,
            }} />

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: 13, fontWeight: 700, color: "var(--text-0)", marginBottom: 2 }}>{s.name}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>{s.type}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <StatusBadge status={s.status} />
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: `${s.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                }}>{s.icon}</div>
              </div>
            </div>

            {/* Progress */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: "var(--text-2)", marginBottom: 5 }}>
                <span>Progress</span>
                <span style={{
                  fontFamily: "var(--font-dm-mono)", fontWeight: 600,
                  color: s.progress < 50 ? "var(--coral)" : "var(--text-0)",
                }}>{s.progress}%</span>
              </div>
              <ProgressBar value={s.progress} color={s.color} />
            </div>

            {/* Metrics */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 12 }}>
              {s.metrics.map((m) => (
                <div key={m.label}>
                  <div style={{ fontFamily: "var(--font-syne)", fontSize: 16, fontWeight: 700, color: "var(--text-0)", letterSpacing: -0.5 }}>{m.value}</div>
                  <div style={{ fontSize: 8.5, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* AI Note */}
            <div style={{
              background: s.aiNoteType === "critical" ? "var(--crimson-dim)" : s.aiNoteType === "warning" ? "var(--amber-dim)" : "var(--bg-3)",
              border: `1px solid ${s.aiNoteType === "critical" ? "rgba(255,69,103,0.2)" : s.aiNoteType === "warning" ? "rgba(245,166,35,0.2)" : "var(--border)"}`,
              borderRadius: 6, padding: "7px 9px",
              fontSize: 9.5, color: s.aiNoteType === "critical" ? "var(--crimson)" : s.aiNoteType === "warning" ? "var(--amber)" : "var(--text-2)",
              lineHeight: 1.45, marginBottom: 12,
            }}>
              {s.aiNoteType === "critical" ? "🔴" : s.aiNoteType === "warning" ? "⚠️" : "✦"} {s.aiNote}
            </div>

            {/* Sparkline */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 9, color: "var(--text-3)" }}>7-day activity</div>
              <Sparkline data={s.weeklyActivity} color={s.color} />
            </div>

            {/* Footer */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                  background: `${s.color}30`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 7, fontWeight: 700, color: s.color,
                }}>{s.ownerInitials}</div>
                <span style={{ fontSize: 9.5, color: "var(--text-3)" }}>{s.owner}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <HealthBadge grade={s.health} />
                <span style={{ fontSize: 9, color: "var(--text-3)" }}>{s.lastActivity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
