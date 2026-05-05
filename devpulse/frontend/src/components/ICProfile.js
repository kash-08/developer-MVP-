import React from "react";
import MetricCard from "./MetricCard";
import SignalFeed from "./SignalFeed";

const healthConfig = {
  thriving:   { label: "Thriving",   color: "var(--good)",    bg: "rgba(0,229,180,0.1)",    icon: "◆" },
  steady:     { label: "Steady",     color: "var(--neutral)", bg: "rgba(91,143,255,0.1)",   icon: "◈" },
  "at-risk":  { label: "At Risk",    color: "var(--warn)",    bg: "rgba(255,200,87,0.1)",   icon: "◉" },
  struggling: { label: "Struggling", color: "var(--bad)",     bg: "rgba(255,107,107,0.12)", icon: "◌" },
};

export default function ICProfile({ data }) {
  if (!data) return <div style={styles.loading}>Loading profile…</div>;

  const { name, team, role, avatar, metrics, reasoning } = data;
  const hc = healthConfig[reasoning.health] || healthConfig.steady;

  return (
    <div style={styles.wrap}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.avatar}>{avatar}</div>
          <div>
            <div style={styles.name}>{name}</div>
            <div style={styles.sub}>{role} · {team}</div>
          </div>
        </div>
        <div style={{ ...styles.healthBadge, color: hc.color, background: hc.bg }}>
          <span>{hc.icon}</span>
          <span>{hc.label}</span>
        </div>
      </div>

      {/* Period indicator */}
      <div style={styles.period}>
        <span style={styles.periodDot}></span>
        Metrics for April 2025 · 5 indicators tracked
      </div>

      {/* Metric grid */}
      <div style={styles.metricsGrid}>
        {Object.entries(metrics).map(([key, value]) => (
          <MetricCard key={key} metricKey={key} value={value} />
        ))}
      </div>

      {/* Reasoning layer */}
      <SignalFeed signals={reasoning.signals} actions={reasoning.actions} />

      {/* SDLC flow hint */}
      <div style={styles.sdlc}>
        <div style={styles.sdlcLabel}>SDLC COVERAGE</div>
        <div style={styles.sdlcFlow}>
          {["Plan","Build","Review","Deploy","Monitor"].map((step, i) => (
            <React.Fragment key={step}>
              <span style={styles.sdlcStep}>{step}</span>
              {i < 4 && <span style={styles.sdlcArrow}>→</span>}
            </React.Fragment>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>
          Cycle Time covers Build→Review. Lead Time covers Review→Deploy.
          Bug Rate reflects Monitor health.
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    maxWidth: 860,
    animation: "fadeIn 0.3s ease",
  },
  loading: {
    color: "var(--muted)",
    padding: 40,
    fontFamily: "var(--font-mono)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: "50%",
    background: "var(--surface2)",
    border: "2px solid var(--accent)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-head)",
    fontWeight: 700,
    fontSize: 16,
    color: "var(--accent)",
  },
  name: {
    fontFamily: "var(--font-head)",
    fontWeight: 700,
    fontSize: 22,
    lineHeight: 1.2,
  },
  sub: {
    color: "var(--muted)",
    fontSize: 13,
    marginTop: 2,
  },
  healthBadge: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 14px",
    borderRadius: 99,
    fontFamily: "var(--font-head)",
    fontWeight: 600,
    fontSize: 13,
  },
  period: {
    fontSize: 11,
    color: "var(--muted)",
    letterSpacing: "0.06em",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  periodDot: {
    display: "inline-block",
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "var(--accent)",
    animation: "pulse 2s infinite",
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: 12,
  },
  sdlc: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "16px 20px",
  },
  sdlcLabel: {
    fontSize: 9,
    letterSpacing: "0.14em",
    color: "var(--muted)",
    marginBottom: 10,
  },
  sdlcFlow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  sdlcStep: {
    fontFamily: "var(--font-head)",
    fontWeight: 600,
    fontSize: 13,
    color: "var(--text)",
    background: "var(--surface2)",
    padding: "4px 10px",
    borderRadius: "var(--radius-sm)",
    border: "1px solid var(--border)",
  },
  sdlcArrow: {
    color: "var(--muted)",
    fontSize: 12,
  },
};
