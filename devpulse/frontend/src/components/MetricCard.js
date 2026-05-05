import React from "react";

const LABELS = {
  leadTime:     { label: "Lead Time",          unit: "days", inverse: false },
  cycleTime:    { label: "Cycle Time",          unit: "days", inverse: false },
  deployFreq:   { label: "Deploy Frequency",   unit: "/ mo", inverse: true  },
  prThroughput: { label: "PR Throughput",      unit: "/ mo", inverse: true  },
  bugRate:      { label: "Bug Rate",            unit: "%",    inverse: false },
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
  const inv = LABELS[key].inverse;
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

const statusColor = { good: "var(--good)", neutral: "var(--neutral)", warn: "var(--warn)", bad: "var(--bad)" };
const statusDot   = { good: "●", neutral: "◐", warn: "▲", bad: "✕" };

export default function MetricCard({ metricKey, value }) {
  const meta   = LABELS[metricKey];
  const status = getStatus(metricKey, value);
  const color  = statusColor[status];
  const display = metricKey === "bugRate"
    ? `${(value * 100).toFixed(0)}${meta.unit}`
    : `${value} ${meta.unit}`;

  return (
    <div style={styles.card}>
      <div style={{ ...styles.statusBar, background: color }} />
      <div style={styles.inner}>
        <span style={{ ...styles.dot, color }}>{statusDot[status]}</span>
        <div style={styles.label}>{meta.label}</div>
        <div style={{ ...styles.value, color }}>{display}</div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "row",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  statusBar: {
    width: 3,
    flexShrink: 0,
    opacity: 0.8,
  },
  inner: {
    padding: "16px 18px",
    flex: 1,
  },
  dot: {
    fontSize: 10,
    letterSpacing: 1,
  },
  label: {
    fontSize: 11,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginTop: 4,
    fontFamily: "var(--font-mono)",
  },
  value: {
    fontFamily: "var(--font-head)",
    fontWeight: 700,
    fontSize: 26,
    marginTop: 6,
    lineHeight: 1,
  },
};
