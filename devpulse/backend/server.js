const express = require("express");
const cors = require("cors");
const { developers, computeMetrics, interpret } = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// GET /api/developers — list all devs
app.get("/api/developers", (req, res) => {
  const list = developers.map(d => ({
    id: d.id,
    name: d.name,
    team: d.team,
    role: d.role,
    avatar: d.avatar,
  }));
  res.json(list);
});

// GET /api/developer/:id — full profile with metrics + interpretation
app.get("/api/developer/:id", (req, res) => {
  const dev = developers.find(d => d.id === req.params.id);
  if (!dev) return res.status(404).json({ error: "Developer not found" });

  const metrics = computeMetrics(dev.id);
  const reasoning = interpret(metrics);

  res.json({ ...dev, metrics, reasoning });
});

// GET /api/team — aggregated team summary
app.get("/api/team", (req, res) => {
  const all = developers.map(d => {
    const metrics = computeMetrics(d.id);
    const reasoning = interpret(metrics);
    return { ...d, metrics, reasoning };
  });

  // Team averages
  const avg = key => parseFloat(
    (all.reduce((s, d) => s + d.metrics[key], 0) / all.length).toFixed(1)
  );

  const summary = {
    developers: all,
    teamAvg: {
      leadTime:     avg("leadTime"),
      cycleTime:    avg("cycleTime"),
      deployFreq:   avg("deployFreq"),
      prThroughput: avg("prThroughput"),
      bugRate:      parseFloat(avg("bugRate").toFixed(2)),
    },
    healthCounts: all.reduce((acc, d) => {
      acc[d.reasoning.health] = (acc[d.reasoning.health] || 0) + 1;
      return acc;
    }, {}),
  };

  res.json(summary);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`DevPulse API running on http://localhost:${PORT}`));
