# DevPulse — Developer Productivity MVP

A full-stack React MVP that helps developers move from raw DORA-style metrics to **understanding** and **action**.

---

## What this builds

| Layer | What it does |
|-------|-------------|
| **Backend** | Express API that loads mock source tables (Jira issues, PRs, CI/CD deploys, bugs) and computes 5 metrics per developer |
| **Reasoning engine** | Rule-based interpreter that reads metric combinations and produces contextual signals + next steps |
| **Frontend** | React app — IC Profile view (metrics + interpretation) and Team Overview (manager summary) |

---

## The 5 metrics (per the assignment)

| Metric | Definition used |
|--------|----------------|
| Lead Time | Avg days: PR opened → production deployment |
| Cycle Time | Avg days: issue moved to In Progress → Done |
| Bug Rate | Escaped production bugs ÷ issues completed |
| Deployment Frequency | Count of successful deploys in the month |
| PR Throughput | Count of merged PRs in the month |

---

## Project structure

```
devpulse/
├── backend/
│   ├── server.js       # Express API — /api/developers, /api/developer/:id, /api/team
│   ├── mockData.js     # Source tables + metric computation + reasoning engine
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js / index.css
    │   ├── hooks/
    │   │   └── useApi.js
    │   └── components/
    │       ├── DevSidebar.js
    │       ├── ICProfile.js
    │       ├── MetricCard.js
    │       ├── SignalFeed.js
    │       └── TeamOverview.js
    └── package.json
```

---

## Quick start

### 1. Install and run the backend

```bash
cd backend
npm install
npm start
# API now running at http://localhost:4000
```

### 2. Install and run the frontend

```bash
cd frontend
npm install
npm start
# App now running at http://localhost:3000
```

> The frontend proxies API calls to `localhost:4000` via the `"proxy"` field in `package.json`.

---

## API endpoints

| Endpoint | Returns |
|----------|---------|
| `GET /api/developers` | List of all developers |
| `GET /api/developer/:id` | Full profile: metrics + reasoning signals + actions |
| `GET /api/team` | Team averages, health counts, all developer summaries |

---

## Reasoning layer design

The reasoning engine in `mockData.js → interpret()` works by:

1. Comparing each metric against defined benchmarks (good / warn thresholds)
2. Detecting **cross-metric patterns** — e.g. when cycle time ≫ lead time, the bottleneck is likely pre-code (planning/blocking) not review
3. Detecting **volume mismatches** — e.g. many merged PRs but few deploys → deploy queue building up
4. Assigning an overall health label: Thriving / Steady / At Risk / Struggling
5. Generating specific, actionable next steps (not generic advice)

This layer is intentionally rule-based and transparent — each signal traces to a specific metric condition, making it explainable and defensible.

---

## Design decisions

- **Mock data over live DB** — keeps the MVP self-contained; the data shapes mirror real Jira/GitHub/CI tables
- **Rule-based reasoning over ML** — interpretable, no training data needed, easy to audit
- **Metric combinations > individual thresholds** — the most useful signals come from comparing metrics to each other, not just to a benchmark
- **IC view first** — developers are the primary users; the manager view is additive
