import React from "react";

const healthConfig = {
  thriving:   { label: "Thriving",   color: "var(--good)",    bg: "rgba(0,229,180,0.1)"    },
  steady:     { label: "Steady",     color: "var(--neutral)", bg: "rgba(91,143,255,0.1)"   },
  "at-risk":  { label: "At Risk",    color: "var(--warn)",    bg: "rgba(255,200,87,0.1)"   },
  struggling: { label: "Struggling", color: "var(--bad)",     bg: "rgba(255,107,107,0.12)" },
};

const METRIC_META = {
  leadTime:     { label: "Lead Time",        unit: "d",  inverse: false },
  cycleTime:    { label: "Cycle Time",        unit: "d",  inverse: false },
  deployFreq:   { label: "Deploy Freq",      unit: "/mo",inverse: true  },
  prThroughput: { label: "PR Throughput",    unit: "/mo",inverse: true  },
  bugRate:      { label: "Bug Rate",          unit: "%",  inverse: false },
};

const BENCHMARKS = {
  leadTime:     { good: 3, warn: 7 },
  cycleTime:    { good: 4, warn: 8 },
  deployFreq:   { good: 6, warn: 3 },
  prThroughput: { good: 5, warn: 3 },
  bugRate:      { good: 0.1, warn: 0.3 },
};

function getStatus(key, value) {
  const b = BENCHMARKS[key];
  const inv = METRIC_META[key].inverse;
  if (inv) {
    if (value >= b.good) return "good";
    if (value >= b.warn) return "neutral";
    return "warn";
  } else {
    if (value <= b.good) return "good";
    if (value <= b.warn) return "neutral";
    return "warn";
  }
}

const statusColor = {
  good:    "var(--good)",
  neutral: "var(--neutral)",
  warn:    "var(--warn)",
  bad:     "var(--bad)",
};

function formatVal(key, value) {
  if (key === "bugRate") return `${(value * 100).toFixed(0)}%`;
  return `${value}`;
}

export default function TeamOverview({ data, onSelectDev }) {
  if (!data) return <div style={styles.loading}>Loading team data…</div>;

  const { developers, teamAvg, healthCounts } = data;
  const totalDevs = developers.length;

  // Team-level signals
  const teamSignals = [];
  if (teamAvg.bugRate > 0.25) teamSignals.push({ type: "warn", msg: "Team bug rate is elevated. Consider a quality sprint or test coverage review." });
  if (teamAvg.leadTime > 6)   teamSignals.push({ type: "warn", msg: "Average lead time exceeds 6 days. Review queue may be a systemic bottleneck." });
  if (teamAvg.deployFreq < 4) teamSignals.push({ type: "warn", msg: "Low deployment frequency across the team — batch sizes may be too large." });
  if ((healthCounts["at-risk"] || 0) + (healthCounts["struggling"] || 0) >= 2)
    teamSignals.push({ type: "warn", msg: "Multiple team members flagged at-risk. Consider 1:1 unblocking sessions." });
  if (teamSignals.length === 0)
    teamSignals.push({ type: "good", msg: "Team metrics are broadly healthy this month. Keep the momentum." });

  return (
    <div style={styles.wrap}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <div style={styles.title}>Team Overview</div>
          <div style={styles.sub}>April 2025 · {totalDevs} engineers tracked</div>
        </div>
      </div>

      {/* Health distribution */}
      <div style={styles.healthRow}>
        {Object.entries(healthConfig).map(([key, cfg]) => (
          <div key={key} style={{ ...styles.healthCard, background: cfg.bg, borderColor: cfg.color + "33" }}>
            <div style={{ ...styles.healthNum, color: cfg.color }}>{healthCounts[key] || 0}</div>
            <div style={{ ...styles.healthLabel, color: cfg.color }}>{cfg.label}</div>
          </div>
        ))}
      </div>

      {/* Team averages */}
      <div style={styles.section}>
        <div style={styles.sectionLabel}>TEAM AVERAGES</div>
        <div style={styles.avgGrid}>
          {Object.entries(METRIC_META).map(([key, meta]) => {
            const val = teamAvg[key];
            const status = getStatus(key, val);
            const color = statusColor[status];
            return (
              <div key={key} style={styles.avgCard}>
                <div style={{ ...styles.avgBar, background: color }} />
                <div style={styles.avgInner}>
                  <div style={styles.avgLabel}>{meta.label}</div>
                  <div style={{ ...styles.avgVal, color }}>{formatVal(key, val)} <span style={styles.avgUnit}>{meta.unit}</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team signals */}
      <div style={styles.section}>
        <div style={styles.sectionLabel}>TEAM-LEVEL SIGNALS</div>
        <div style={styles.signals}>
          {teamSignals.map((s, i) => (
            <div key={i} style={{
              ...styles.signal,
              borderColor: s.type === "good" ? "rgba(0,229,180,0.2)" : "rgba(255,200,87,0.2)",
              background:  s.type === "good" ? "rgba(0,229,180,0.05)" : "rgba(255,200,87,0.05)",
            }}>
              <span style={{ color: s.type === "good" ? "var(--good)" : "var(--warn)", fontSize: 14, flexShrink: 0 }}>
                {s.type === "good" ? "✓" : "!"}
              </span>
              <p style={styles.signalMsg}>{s.msg}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Developer table */}
      <div style={styles.section}>
        <div style={styles.sectionLabel}>INDIVIDUAL BREAKDOWN</div>
        <div style={styles.table}>
          <div style={styles.tableHead}>
            <span>Developer</span>
            <span>Lead Time</span>
            <span>Cycle Time</span>
            <span>Deploys</span>
            <span>PRs</span>
            <span>Bug Rate</span>
            <span>Health</span>
          </div>
          {developers.map(dev => {
            const m  = dev.metrics;
            const hc = healthConfig[dev.reasoning.health] || healthConfig.steady;
            return (
              <button
                key={dev.id}
                style={styles.tableRow}
                onClick={() => onSelectDev(dev.id)}
              >
                <span style={styles.devName}>
                  <span style={styles.miniAvatar}>{dev.avatar}</span>
                  {dev.name}
                </span>
                <span style={{ color: statusColor[getStatus("leadTime",     m.leadTime)]     }}>{m.leadTime}d</span>
                <span style={{ color: statusColor[getStatus("cycleTime",    m.cycleTime)]    }}>{m.cycleTime}d</span>
                <span style={{ color: statusColor[getStatus("deployFreq",   m.deployFreq)]   }}>{m.deployFreq}</span>
                <span style={{ color: statusColor[getStatus("prThroughput", m.prThroughput)] }}>{m.prThroughput}</span>
                <span style={{ color: statusColor[getStatus("bugRate",      m.bugRate)]      }}>{(m.bugRate * 100).toFixed(0)}%</span>
                <span style={{ ...styles.healthPill, color: hc.color, background: hc.bg }}>{hc.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    maxWidth: 900,
    animation: "fadeIn 0.3s ease",
  },
  loading: {
    color: "var(--muted)",
    padding: 40,
    fontFamily: "var(--font-mono)",
  },
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  title: {
    fontFamily: "var(--font-head)",
    fontWeight: 800,
    fontSize: 24,
  },
  sub: {
    color: "var(--muted)",
    fontSize: 13,
    marginTop: 3,
  },
  healthRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
  },
  healthCard: {
    border: "1px solid",
    borderRadius: "var(--radius)",
    padding: "16px 20px",
    textAlign: "center",
  },
  healthNum: {
    fontFamily: "var(--font-head)",
    fontWeight: 800,
    fontSize: 32,
    lineHeight: 1,
  },
  healthLabel: {
    fontFamily: "var(--font-head)",
    fontWeight: 600,
    fontSize: 12,
    marginTop: 6,
    letterSpacing: "0.04em",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  sectionLabel: {
    fontSize: 9,
    letterSpacing: "0.14em",
    color: "var(--muted)",
  },
  avgGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: 10,
  },
  avgCard: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "row",
  },
  avgBar: {
    width: 3,
    flexShrink: 0,
    opacity: 0.8,
  },
  avgInner: {
    padding: "12px 14px",
  },
  avgLabel: {
    fontSize: 10,
    color: "var(--muted)",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  avgVal: {
    fontFamily: "var(--font-head)",
    fontWeight: 700,
    fontSize: 22,
    marginTop: 4,
    lineHeight: 1,
  },
  avgUnit: {
    fontSize: 13,
    fontWeight: 400,
    opacity: 0.7,
  },
  signals: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  signal: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "12px 14px",
    border: "1px solid",
    borderRadius: "var(--radius-sm)",
  },
  signalMsg: {
    fontSize: 13,
    color: "var(--text)",
    lineHeight: 1.6,
  },
  table: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
  },
  tableHead: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1.2fr",
    padding: "10px 18px",
    fontSize: 10,
    letterSpacing: "0.1em",
    color: "var(--muted)",
    borderBottom: "1px solid var(--border)",
    textTransform: "uppercase",
    gap: 8,
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1.2fr",
    padding: "12px 18px",
    fontSize: 13,
    color: "var(--text)",
    borderBottom: "1px solid var(--border)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-mono)",
    textAlign: "left",
    gap: 8,
    alignItems: "center",
    transition: "background 0.1s",
    borderBottom: "1px solid var(--border)",
    width: "100%",
  },
  devName: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 500,
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 9,
    fontWeight: 700,
    color: "var(--accent)",
    flexShrink: 0,
  },
  healthPill: {
    fontSize: 11,
    fontFamily: "var(--font-head)",
    fontWeight: 600,
    padding: "3px 10px",
    borderRadius: 99,
    display: "inline-block",
    whiteSpace: "nowrap",
  },
};
