import React, { useState } from "react";
import DevSidebar from "./components/DevSidebar";
import ICProfile from "./components/ICProfile";
import TeamOverview from "./components/TeamOverview";
import { useDevelopers, useDeveloper, useTeam } from "./hooks/useApi";

export default function App() {
  const [selectedId, setSelectedId] = useState("dev_01");
  const [teamMode, setTeamMode]     = useState(false);

  const { data: developers } = useDevelopers();
  const { data: devData }    = useDeveloper(!teamMode ? selectedId : null);
  const { data: teamData }   = useTeam();

  function handleSelectDev(id) {
    setSelectedId(id);
    setTeamMode(false);
  }

  return (
    <div style={styles.app}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
        button:hover { filter: brightness(1.05); }
      `}</style>

      <DevSidebar
        developers={developers}
        selected={selectedId}
        onSelect={handleSelectDev}
        teamMode={teamMode}
        onTeamMode={() => setTeamMode(true)}
      />

      <main style={styles.main}>
        <div style={styles.content}>
          {/* Page heading */}
          <div style={styles.topBar}>
            <div style={styles.breadcrumb}>
              <span style={styles.breadHome}>DevPulse</span>
              <span style={styles.breadSep}>›</span>
              <span style={styles.breadCurrent}>
                {teamMode ? "Team Overview" : (devData?.name || "Loading…")}
              </span>
            </div>
            <div style={styles.badge}>April 2025</div>
          </div>

          {teamMode
            ? <TeamOverview data={teamData} onSelectDev={handleSelectDev} />
            : <ICProfile data={devData} />
          }
        </div>
      </main>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "var(--bg)",
  },
  main: {
    flex: 1,
    overflow: "auto",
    minHeight: "100vh",
  },
  content: {
    padding: "32px 40px",
    maxWidth: 1000,
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontFamily: "var(--font-mono)",
    fontSize: 13,
  },
  breadHome: {
    color: "var(--muted)",
  },
  breadSep: {
    color: "var(--muted)",
  },
  breadCurrent: {
    color: "var(--text)",
    fontWeight: 500,
  },
  badge: {
    fontSize: 11,
    fontFamily: "var(--font-mono)",
    color: "var(--muted)",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    padding: "4px 12px",
    borderRadius: 99,
    letterSpacing: "0.06em",
  },
};
