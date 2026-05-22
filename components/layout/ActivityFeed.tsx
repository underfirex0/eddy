"use client";
import { useEffect, useState } from "react";
import { INITIAL_EVENTS, LIVE_EVENTS, type ActivityEvent } from "@/lib/data";

const TYPE_COLORS: Record<string, string> = {
  success: "var(--green)",
  warning: "var(--amber)",
  critical: "var(--coral)",
  info: "var(--accent)",
  ai: "var(--purple)",
};

export function ActivityFeed() {
  const [events, setEvents] = useState<ActivityEvent[]>(INITIAL_EVENTS);

  useEffect(() => {
    const interval = setInterval(() => {
      const template = LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)];
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const newEvent: ActivityEvent = {
        id: Date.now().toString(),
        type: template.type,
        text: template.text,
        system: template.system,
        time,
      };
      setEvents((prev) => [newEvent, ...prev].slice(0, 40));
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div style={{
        padding: "12px 14px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
      }}>
        <div style={{ fontFamily: "var(--font-syne)", fontSize: 11, fontWeight: 700, color: "var(--text-0)" }}>
          Live Activity
        </div>
        <div style={{
          fontSize: 8.5, fontWeight: 600, padding: "2px 6px", borderRadius: 99,
          background: "var(--green-dim)", color: "var(--green)",
          border: "1px solid rgba(62,207,142,0.2)", textTransform: "uppercase", letterSpacing: "0.4px",
        }}>
          Real-time
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "6px 8px" }}>
        {events.map((e, i) => (
          <div
            key={e.id}
            style={{
              display: "flex", gap: 8, padding: "7px 6px",
              borderBottom: "1px solid var(--border)",
              animation: i === 0 ? "slideIn 0.3s ease forwards" : undefined,
            }}
          >
            <div style={{
              width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
              background: TYPE_COLORS[e.type] || "var(--accent)", marginTop: 3,
            }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: "var(--text-1)", lineHeight: 1.4 }}>{e.text}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                <span style={{ fontSize: 8.5, color: "var(--text-3)" }}>{e.system}</span>
                <span style={{ fontSize: 8.5, color: "var(--text-3)", fontFamily: "var(--font-dm-mono)" }}>{e.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
