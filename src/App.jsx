import { useMemo, useState } from 'react';
import { projectAssets, workflowQueue, projectMetrics } from './state/projectState.js';
import { postAuthLogin, postUploads, postFilesUpload, getStudyPlan, postStudyPlan, postSummaries } from './lib/api.js';

const projectTitle = "StudyPilot";
const idea = "A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard.";
const features = [
  "User authentication",
  "dashboard with study stats",
  "create/edit/delete tasks",
  "study session timer",
  "weekly progress charts",
  "dark mode",
  "Implement stage: database",
  "Implement stage: backend"
];
const advancedFeatures = [
  "Authenticated workspace",
  "Operational dashboard",
  "Generated project evidence log"
];
const personas = [
  "Primary user",
  "Admin or operator"
];
const userFlows = [
  {
    "step": "1",
    "screen": "Study Workspace",
    "action": "Sign in and upload lecture notes for parsing",
    "api": "POST /api/files/upload"
  },
  {
    "step": "2",
    "screen": "Study Planner",
    "action": "Generate a weekly plan from deadlines, weak topics, and uploaded notes",
    "api": "POST /api/study-plan"
  },
  {
    "step": "3",
    "screen": "AI Review Studio",
    "action": "Generate summaries, quizzes, and flashcards from the notes",
    "api": "POST /api/quizzes"
  },
  {
    "step": "4",
    "screen": "Exam Prep Dashboard",
    "action": "Review spaced repetition tasks, progress tracking, and personalized exam readiness",
    "api": "GET /api/progress"
  }
];
const apiRoutes = [
  "POST /api/auth/login",
  "POST /api/uploads",
  "POST /api/files/upload",
  "GET /api/study-plan",
  "POST /api/study-plan",
  "POST /api/summaries",
  "POST /api/quizzes",
  "GET /api/flashcards/review",
  "GET /api/progress",
  "GET /api/dashboard"
];
const tabs = ["Workspace", "Generate", "Review", "Dashboard"];
const collectionRoute = "/api/uploads";
const primaryFeature = "User authentication";
const primaryAction = "postAuthLogin";
const refreshAction = "getStudyPlan";

export default function App() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [session, setSession] = useState({ name: personas[0], role: "owner" });
  const [workflowInput, setWorkflowInput] = useState("Example input for User authentication: describe the user goal, constraints, and expected outcome.");
  const [workflowResult, setWorkflowResult] = useState(null);
  const [status, setStatus] = useState('Ready');
  const metrics = useMemo(() => projectMetrics, []);

  async function handlePrimaryAction() {
    setStatus(`Running ${primaryFeature}`);
    const payload = { title: primaryFeature, content: workflowInput, route: collectionRoute, idea };
    const runner = { postAuthLogin };
    const result = await runner[primaryAction](payload);
    setWorkflowResult({ action: primaryFeature, result });
    setStatus(`Completed ${primaryFeature}`);
  }

  async function handleRefresh() {
    setStatus('Refreshing project data');
    const loader = { postAuthLogin, postUploads, postFilesUpload, getStudyPlan, postStudyPlan, postSummaries };
    const result = await loader[refreshAction]();
    setWorkflowResult((current) => ({ ...(current || {}), refresh: result }));
    setStatus('Data refreshed');
  }

  return (
    <main className="appShell">
      <header className="topbar">
        <div>
          <p className="eyebrow">"StudyPilot" — generated product</p>
          <h1>{projectTitle}</h1>
          <p className="lede">{idea}</p>
        </div>
        <div className="sessionCard">
          <span>Signed in</span>
          <strong>{session.name}</strong>
          <button type="button" onClick={() => setSession({ name: personas[1] || 'Operator', role: 'admin' })}>Switch role</button>
        </div>
      </header>
      <nav className="tabs">{tabs.map((tab) => <button key={tab} type="button" className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}</nav>
      {activeTab === tabs[0] && <section className="grid"><ProjectBrief personas={personas} features={features} apiRoutes={apiRoutes} idea={idea} /><Metrics metrics={metrics} /></section>}
      {activeTab === tabs[1] && <section className="workspace"><h2>{primaryFeature}</h2><textarea value={workflowInput} onChange={(event) => setWorkflowInput(event.target.value)} rows={8} /><div className="actions"><button type="button" onClick={handlePrimaryAction}>Save plan</button><button type="button" onClick={handleRefresh}>Reload data</button></div><p className="status">{status}</p></section>}
      {activeTab === tabs[2] && <section className="grid"><WorkflowResult result={workflowResult} queue={workflowQueue} /><Advanced features={advancedFeatures} /></section>}
      {activeTab === tabs[3] && <section className="dashboard"><FlowList flows={userFlows} /><AssetTable assets={projectAssets} /></section>}
    </main>
  );
}

function ProjectBrief({ personas, features, apiRoutes, idea }) {
  return <article className="panel"><h2>Product scope</h2><p>{idea}</p><p>Built for {personas.join(', ')}.</p><ul>{features.slice(0, 8).map((feature) => <li key={feature}>{feature}</li>)}</ul><h3>API routes</h3><ul>{apiRoutes.map((route) => <li key={route}>{route}</li>)}</ul></article>;
}

function Metrics({ metrics }) {
  return <article className="panel metrics"><h2>Project metrics</h2>{metrics.map((metric) => <div key={metric.label} className="metric"><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.detail}</small></div>)}</article>;
}

function WorkflowResult({ result, queue }) {
  const items = result?.result ? [result.result] : queue;
  return <article className="panel"><h2>Workflow output</h2><ul>{items.map((item, index) => <li key={item.id || item.route || index}>{JSON.stringify(item)}</li>)}</ul></article>;
}

function Advanced({ features }) {
  return <article className="panel"><h2>Extended capabilities</h2><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul></article>;
}

function FlowList({ flows }) {
  return <article className="panel"><h2>User flows</h2>{flows.map((flow) => <div key={flow.step} className="flow"><strong>{flow.screen}</strong><span>{flow.action}</span><code>{flow.api || 'UI'}</code></div>)}</article>;
}

function AssetTable({ assets }) {
  return <article className="panel"><h2>Project records</h2>{assets.map((asset) => <div key={asset.id} className="asset"><span>{asset.type}</span><strong>{asset.title}</strong><em>{asset.status}</em></div>)}</article>;
}