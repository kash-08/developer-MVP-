import React, { useState } from "react";

const typeConfig = {
  good:    { icon: "✓", color: "var(--good)",    bg: "rgba(0,229,180,0.06)"  },
  neutral: { icon: "→", color: "var(--neutral)", bg: "rgba(91,143,255,0.06)" },
  warn:    { icon: "!", color: "var(--warn)",     bg: "rgba(255,200,87,0.06)" },
  bad:     { icon: "✕", color: "var(--bad)",      bg: "rgba(255,107,107,0.08)"},
};

export default function SignalFeed({ signals, actions }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div style={styles.wrap}>
      <button style={styles.header} onClick={() => setExpanded(e => !e)}>
        <span style={styles.headerTitle}>
          <span style={styles.pill}>AI</span>
          Metric Interpretation
        </span>
        <span style={{ color: "var(--muted)", fontSize: 12 }}>{expanded ? "▲ hide" : "▼ show"}</span>
      </button>

      {expanded && (
        <div style={styles.body}>
          <div style={styles.sectionLabel}>SIGNALS DETECTED</div>
          <div style={styles.signals}>
            {signals.map((s, i) => {
              const cfg = typeConfig[s.type] || typeConfig.neutral;
              return (
                <div key={i} style={{ ...styles.signal, background: cfg.bg, borderColor: cfg.color + "33" }}>
                  <span style={{ ...styles.icon, color: cfg.color }}>{cfg.icon}</span>
                  <div>
                    <span style={{ ...styles.metricTag, color: cfg.color }}>{s.metric}</span>
                    <p style={styles.msg}>{s.msg}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {actions.length > 0 && (
            <>
              <div style={{ ...styles.sectionLabel, marginTop: 20 }}>SUGGESTED NEXT STEPS</div>
              <div style={styles.actions}>
                {actions.map((a, i) => (
                  <div key={i} style={styles.action}>
                    <span style={styles.actionNum}>{String(i + 1).padStart(2, "0")}</span>
                    <p style={styles.actionText}>{a}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrap: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
  },
  header: {
    width: "100%",
    background: "none",
    border: "none",
    borderBottom: "1px solid var(--border)",
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: 13,
    padding: "14px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "pointer",
    textAlign: "left",
  },
  headerTitle: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 500,
  },
  pill: {
    background: "var(--accent)",
    color: "#000",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: "0.1em",
    padding: "2px 7px",
    borderRadius: 99,
    fontFamily: "var(--font-head)",
  },
  body: {
    padding: "20px",
  },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: "0.12em",
    color: "var(--muted)",
    marginBottom: 12,
  },
  signals: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  signal: {
    display: "flex",
    gap: 12,
    padding: "12px 14px",
    borderRadius: "var(--radius-sm)",
    border: "1px solid transparent",
    alignItems: "flex-start",
  },
  icon: {
    fontSize: 14,
    fontWeight: 700,
    flexShrink: 0,
    marginTop: 1,
    width: 16,
    textAlign: "center",
  },
  metricTag: {
    fontFamily: "var(--font-head)",
    fontWeight: 600,
    fontSize: 12,
    display: "block",
    marginBottom: 3,
  },
  msg: {
    color: "var(--muted)",
    fontSize: 13,
    lineHeight: 1.6,
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  action: {
    display: "flex",
    gap: 14,
    padding: "12px 14px",
    background: "rgba(0,229,180,0.04)",
    border: "1px solid rgba(0,229,180,0.15)",
    borderRadius: "var(--radius-sm)",
    alignItems: "flex-start",
  },
  actionNum: {
    fontFamily: "var(--font-head)",
    fontWeight: 700,
    fontSize: 11,
    color: "var(--accent)",
    flexShrink: 0,
    marginTop: 2,
  },
  actionText: {
    color: "var(--text)",
    fontSize: 13,
    lineHeight: 1.6,
  },
};
