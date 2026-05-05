import React from "react";

const healthConfig = {
  thriving:  { color: "var(--good)",    label: "Thriving"  },
  steady:    { color: "var(--neutral)", label: "Steady"    },
  "at-risk": { color: "var(--warn)",    label: "At Risk"   },
  struggling:{ color: "var(--bad)",     label: "Struggling"},
};

export default function DevSidebar({ developers, selected, onSelect, teamMode, onTeamMode }) {
  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <span style={styles.logoMark}>⬡</span>
        <span style={styles.logoText}>DevPulse</span>
      </div>

      <div style={styles.navLabel}>VIEWS</div>
      <button
        style={{ ...styles.teamBtn, ...(teamMode ? styles.teamBtnActive : {}) }}
        onClick={onTeamMode}
      >
        <span style={styles.avatarTeam}>TM</span>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Team Overview</div>
          <div style={{ fontSize: 11, color: "var(--muted)" }}>{developers?.length || 0} members</div>
        </div>
      </button>

      <div style={{ ...styles.navLabel, marginTop: 20 }}>INDIVIDUAL</div>

      {developers?.map(dev => {
        const active = !teamMode && selected === dev.id;
        return (
          <button
            key={dev.id}
            style={{ ...styles.devBtn, ...(active ? styles.devBtnActive : {}) }}
            onClick={() => onSelect(dev.id)}
          >
            <div style={styles.avatar}>{dev.avatar}</div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <div style={{ fontSize: 13, fontWeight: active ? 600 : 400 }}>{dev.name}</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>{dev.team} · {dev.role}</div>
            </div>
          </button>
        );
      })}

      <div style={styles.footer}>
        <div style={styles.footerLine}>April 2025</div>
        <div style={styles.footerLine}>Sample Data</div>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 220,
    flexShrink: 0,
    background: "var(--surface)",
    borderRight: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    padding: "0 0 20px",
    overflow: "auto",
    height: "100vh",
    position: "sticky",
    top: 0,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "22px 20px 18px",
    borderBottom: "1px solid var(--border)",
    marginBottom: 14,
  },
  logoMark: {
    fontSize: 20,
    color: "var(--accent)",
  },
  logoText: {
    fontFamily: "var(--font-head)",
    fontWeight: 800,
    fontSize: 18,
    letterSpacing: "-0.02em",
    color: "var(--text)",
  },
  navLabel: {
    fontSize: 9,
    letterSpacing: "0.14em",
    color: "var(--muted)",
    padding: "0 16px",
    marginBottom: 6,
  },
  teamBtn: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 16px",
    background: "none",
    border: "none",
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    cursor: "pointer",
    width: "100%",
    borderRadius: "var(--radius-sm)",
    margin: "0 0 2px",
    transition: "background 0.1s",
  },
  teamBtnActive: {
    background: "rgba(0,229,180,0.08)",
  },
  avatarTeam: {
    width: 32,
    height: 32,
    borderRadius: "var(--radius-sm)",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    fontWeight: 700,
    color: "var(--muted)",
    flexShrink: 0,
  },
  devBtn: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 16px",
    background: "none",
    border: "none",
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    cursor: "pointer",
    width: "100%",
    borderRadius: "var(--radius-sm)",
    margin: "0 0 1px",
    transition: "background 0.1s",
  },
  devBtnActive: {
    background: "rgba(0,229,180,0.08)",
    color: "var(--accent)",
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    fontWeight: 600,
    color: "var(--accent)",
    flexShrink: 0,
  },
  footer: {
    marginTop: "auto",
    padding: "16px 16px 0",
    borderTop: "1px solid var(--border)",
  },
  footerLine: {
    fontSize: 10,
    color: "var(--muted)",
    letterSpacing: "0.06em",
    lineHeight: 1.8,
  },
};
