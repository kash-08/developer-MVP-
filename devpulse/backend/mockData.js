// Simulated source tables (as described in the workbook)

const developers = [
  { id: "dev_01", name: "Aanya Sharma",  team: "Platform", role: "Senior Engineer", avatar: "AS" },
  { id: "dev_02", name: "Marcus Liu",    team: "Growth",   role: "Mid Engineer",    avatar: "ML" },
  { id: "dev_03", name: "Priya Nair",    team: "Platform", role: "Junior Engineer", avatar: "PN" },
  { id: "dev_04", name: "Jordan Hayes",  team: "Growth",   role: "Senior Engineer", avatar: "JH" },
];

// Jira-like issues
const issues = [
  { id: "ISS-101", dev_id: "dev_01", in_progress_at: "2025-04-01", done_at: "2025-04-03", type: "feature" },
  { id: "ISS-102", dev_id: "dev_01", in_progress_at: "2025-04-05", done_at: "2025-04-06", type: "feature" },
  { id: "ISS-103", dev_id: "dev_01", in_progress_at: "2025-04-08", done_at: "2025-04-14", type: "feature" },
  { id: "ISS-104", dev_id: "dev_01", in_progress_at: "2025-04-15", done_at: "2025-04-16", type: "feature" },
  { id: "ISS-105", dev_id: "dev_01", in_progress_at: "2025-04-18", done_at: "2025-04-22", type: "feature" },

  { id: "ISS-201", dev_id: "dev_02", in_progress_at: "2025-04-01", done_at: "2025-04-08", type: "feature" },
  { id: "ISS-202", dev_id: "dev_02", in_progress_at: "2025-04-10", done_at: "2025-04-19", type: "feature" },
  { id: "ISS-203", dev_id: "dev_02", in_progress_at: "2025-04-21", done_at: "2025-04-27", type: "feature" },

  { id: "ISS-301", dev_id: "dev_03", in_progress_at: "2025-04-02", done_at: "2025-04-04", type: "feature" },
  { id: "ISS-302", dev_id: "dev_03", in_progress_at: "2025-04-07", done_at: "2025-04-11", type: "feature" },
  { id: "ISS-303", dev_id: "dev_03", in_progress_at: "2025-04-14", done_at: "2025-04-18", type: "feature" },
  { id: "ISS-304", dev_id: "dev_03", in_progress_at: "2025-04-21", done_at: "2025-04-26", type: "feature" },
  { id: "ISS-305", dev_id: "dev_03", in_progress_at: "2025-04-28", done_at: "2025-04-30", type: "feature" },

  { id: "ISS-401", dev_id: "dev_04", in_progress_at: "2025-04-01", done_at: "2025-04-02", type: "feature" },
  { id: "ISS-402", dev_id: "dev_04", in_progress_at: "2025-04-03", done_at: "2025-04-04", type: "feature" },
  { id: "ISS-403", dev_id: "dev_04", in_progress_at: "2025-04-07", done_at: "2025-04-08", type: "feature" },
  { id: "ISS-404", dev_id: "dev_04", in_progress_at: "2025-04-10", done_at: "2025-04-11", type: "feature" },
  { id: "ISS-405", dev_id: "dev_04", in_progress_at: "2025-04-14", done_at: "2025-04-15", type: "feature" },
  { id: "ISS-406", dev_id: "dev_04", in_progress_at: "2025-04-17", done_at: "2025-04-18", type: "feature" },
  { id: "ISS-407", dev_id: "dev_04", in_progress_at: "2025-04-21", done_at: "2025-04-22", type: "feature" },
];

// Pull requests
const pullRequests = [
  { id: "PR-101", dev_id: "dev_01", opened_at: "2025-04-01", merged_at: "2025-04-03", deployed_at: "2025-04-04" },
  { id: "PR-102", dev_id: "dev_01", opened_at: "2025-04-05", merged_at: "2025-04-06", deployed_at: "2025-04-07" },
  { id: "PR-103", dev_id: "dev_01", opened_at: "2025-04-08", merged_at: "2025-04-15", deployed_at: "2025-04-16" },
  { id: "PR-104", dev_id: "dev_01", opened_at: "2025-04-15", merged_at: "2025-04-17", deployed_at: "2025-04-18" },
  { id: "PR-105", dev_id: "dev_01", opened_at: "2025-04-18", merged_at: "2025-04-23", deployed_at: "2025-04-24" },

  { id: "PR-201", dev_id: "dev_02", opened_at: "2025-04-02", merged_at: "2025-04-09", deployed_at: "2025-04-10" },
  { id: "PR-202", dev_id: "dev_02", opened_at: "2025-04-12", merged_at: "2025-04-21", deployed_at: "2025-04-22" },
  { id: "PR-203", dev_id: "dev_02", opened_at: "2025-04-22", merged_at: "2025-04-28", deployed_at: "2025-04-29" },

  { id: "PR-301", dev_id: "dev_03", opened_at: "2025-04-02", merged_at: "2025-04-04", deployed_at: "2025-04-05" },
  { id: "PR-302", dev_id: "dev_03", opened_at: "2025-04-07", merged_at: "2025-04-12", deployed_at: "2025-04-13" },
  { id: "PR-303", dev_id: "dev_03", opened_at: "2025-04-14", merged_at: "2025-04-19", deployed_at: "2025-04-20" },
  { id: "PR-304", dev_id: "dev_03", opened_at: "2025-04-21", merged_at: "2025-04-27", deployed_at: "2025-04-28" },
  { id: "PR-305", dev_id: "dev_03", opened_at: "2025-04-28", merged_at: "2025-04-30", deployed_at: null },

  { id: "PR-401", dev_id: "dev_04", opened_at: "2025-04-01", merged_at: "2025-04-02", deployed_at: "2025-04-02" },
  { id: "PR-402", dev_id: "dev_04", opened_at: "2025-04-03", merged_at: "2025-04-04", deployed_at: "2025-04-04" },
  { id: "PR-403", dev_id: "dev_04", opened_at: "2025-04-07", merged_at: "2025-04-08", deployed_at: "2025-04-08" },
  { id: "PR-404", dev_id: "dev_04", opened_at: "2025-04-10", merged_at: "2025-04-11", deployed_at: "2025-04-11" },
  { id: "PR-405", dev_id: "dev_04", opened_at: "2025-04-14", merged_at: "2025-04-15", deployed_at: "2025-04-15" },
  { id: "PR-406", dev_id: "dev_04", opened_at: "2025-04-17", merged_at: "2025-04-18", deployed_at: "2025-04-18" },
  { id: "PR-407", dev_id: "dev_04", opened_at: "2025-04-21", merged_at: "2025-04-22", deployed_at: "2025-04-22" },
];

// Bugs escaped to production
const bugs = [
  { id: "BUG-01", dev_id: "dev_01", found_at: "2025-04-10" },
  { id: "BUG-02", dev_id: "dev_01", found_at: "2025-04-20" },
  { id: "BUG-03", dev_id: "dev_02", found_at: "2025-04-15" },
  { id: "BUG-04", dev_id: "dev_02", found_at: "2025-04-25" },
  { id: "BUG-05", dev_id: "dev_02", found_at: "2025-04-28" },
  { id: "BUG-06", dev_id: "dev_03", found_at: "2025-04-22" },
];

// Compute metrics per developer
function daysBetween(a, b) {
  return (new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24);
}

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

function computeMetrics(devId) {
  const devPRs     = pullRequests.filter(p => p.dev_id === devId);
  const devIssues  = issues.filter(i => i.dev_id === devId);
  const devBugs    = bugs.filter(b => b.dev_id === devId);

  // Lead Time: PR opened → deployed (only deployed PRs)
  const deployedPRs = devPRs.filter(p => p.deployed_at);
  const leadTimes   = deployedPRs.map(p => daysBetween(p.opened_at, p.deployed_at));
  const leadTime    = parseFloat(avg(leadTimes).toFixed(1));

  // Cycle Time: issue in_progress → done
  const cycleTimes  = devIssues.map(i => daysBetween(i.in_progress_at, i.done_at));
  const cycleTime   = parseFloat(avg(cycleTimes).toFixed(1));

  // Deployment Frequency: count of successful deploys in month
  const deployFreq  = deployedPRs.length;

  // PR Throughput: merged PRs
  const prThroughput = devPRs.filter(p => p.merged_at).length;

  // Bug Rate: bugs / issues completed
  const bugRate = devIssues.length > 0
    ? parseFloat((devBugs.length / devIssues.length).toFixed(2))
    : 0;

  return { leadTime, cycleTime, deployFreq, prThroughput, bugRate };
}

// Benchmarks (team medians — used for interpretation)
const benchmarks = {
  leadTime:      { good: 3,   warn: 7   },  // days
  cycleTime:     { good: 4,   warn: 8   },  // days
  deployFreq:    { good: 6,   warn: 3   },  // count (higher = better)
  prThroughput:  { good: 5,   warn: 3   },  // count
  bugRate:       { good: 0.1, warn: 0.3 },  // ratio (lower = better)
};

// Rule-based reasoning engine
function interpret(metrics) {
  const signals = [];
  const actions = [];

  const { leadTime, cycleTime, deployFreq, prThroughput, bugRate } = metrics;

  // Lead time analysis
  if (leadTime > benchmarks.leadTime.warn) {
    signals.push({ type: "warn", metric: "Lead Time", msg: `${leadTime}d avg — PRs are sitting a long time before reaching production. This often means review delays or CI bottlenecks.` });
    actions.push("Break PRs into smaller units. A PR under 200 lines gets reviewed ~3× faster. Try tagging a reviewer within 2 hours of opening.");
  } else if (leadTime <= benchmarks.leadTime.good) {
    signals.push({ type: "good", metric: "Lead Time", msg: `${leadTime}d avg — Strong. Changes are flowing to production quickly.` });
  } else {
    signals.push({ type: "neutral", metric: "Lead Time", msg: `${leadTime}d avg — Moderate. Some friction in the review-to-deploy pipeline.` });
  }

  // Cycle time vs lead time relationship
  if (cycleTime > leadTime * 1.5) {
    signals.push({ type: "warn", metric: "Cycle Time", msg: `${cycleTime}d avg cycle vs ${leadTime}d lead — issues are taking longer to complete than PRs take to ship. Work may be getting stuck before code is even written (planning, blocked dependencies).` });
    actions.push("Review your issue board: are tickets blocked waiting on someone else? Consider splitting large issues at planning.");
  } else if (cycleTime <= benchmarks.cycleTime.good) {
    signals.push({ type: "good", metric: "Cycle Time", msg: `${cycleTime}d avg — Work items are moving through quickly.` });
  } else {
    signals.push({ type: "neutral", metric: "Cycle Time", msg: `${cycleTime}d avg — Issues are taking a bit longer to complete than ideal.` });
  }

  // Deploy frequency
  if (deployFreq < benchmarks.deployFreq.warn) {
    signals.push({ type: "warn", metric: "Deploy Frequency", msg: `${deployFreq} deploys — Low frequency suggests batching or manual gate-keeping. Larger batches increase risk per deploy.` });
    actions.push("Aim for at least one deploy every 2 days. Small, frequent releases reduce rollback complexity and get user feedback faster.");
  } else if (deployFreq >= benchmarks.deployFreq.good) {
    signals.push({ type: "good", metric: "Deploy Frequency", msg: `${deployFreq} deploys — Healthy cadence. Continuous delivery is working.` });
  } else {
    signals.push({ type: "neutral", metric: "Deploy Frequency", msg: `${deployFreq} deploys — Moderate. Room to increase release cadence.` });
  }

  // PR throughput vs deploy frequency mismatch
  if (prThroughput > deployFreq * 1.5) {
    signals.push({ type: "warn", metric: "PR Throughput", msg: `${prThroughput} PRs merged but only ${deployFreq} deploys — PRs are merging faster than they're shipping. A deploy queue may be building up.` });
    actions.push("Check if merged branches are waiting on a deploy pipeline or approval step. Unblock the deploy path to avoid a backlog.");
  } else {
    signals.push({ type: "good", metric: "PR Throughput", msg: `${prThroughput} PRs merged — Good output velocity.` });
  }

  // Bug rate
  if (bugRate > benchmarks.bugRate.warn) {
    signals.push({ type: "bad", metric: "Bug Rate", msg: `${(bugRate * 100).toFixed(0)}% bug rate — More than 1 in 4 issues shipped with an escaped bug. This points to gaps in test coverage or insufficient review depth.` });
    actions.push("Add one integration test per feature PR. High bug rates often trace to missing edge-case coverage, not code style issues.");
  } else if (bugRate <= benchmarks.bugRate.good) {
    signals.push({ type: "good", metric: "Bug Rate", msg: `${(bugRate * 100).toFixed(0)}% bug rate — Quality is solid. Bugs are being caught before production.` });
  } else {
    signals.push({ type: "neutral", metric: "Bug Rate", msg: `${(bugRate * 100).toFixed(0)}% bug rate — Acceptable, but worth watching. A few more escaped bugs could indicate coverage gaps.` });
  }

  // Derive an overall health label
  const bads  = signals.filter(s => s.type === "bad" || s.type === "warn").length;
  const goods = signals.filter(s => s.type === "good").length;
  let health;
  if (bads === 0 && goods >= 3)          health = "thriving";
  else if (bads <= 1 && goods >= 2)      health = "steady";
  else if (bads === 2 || goods === 1)    health = "at-risk";
  else                                   health = "struggling";

  return { signals, actions: [...new Set(actions)], health };
}

module.exports = { developers, computeMetrics, interpret };
