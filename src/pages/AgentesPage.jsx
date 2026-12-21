/**
 * @file AgentesPage.jsx
 * @component AgentesPage
 * @description Página de presentación de BASE-AGENTES, una plantilla de agentes en LangGraph que modifica proyectos de software con aprobación humana.
 *
 * Funcionalidades Clave:
 * - Presenta el proyecto y sus cifras clave (roles de LLM, proveedores, puerta de aprobación, pruebas)
 * - Diagrama interactivo del pipeline: contexto, planner, aprobación, coder, documentador y QA
 * - Tarjeta de detalle por etapa con descripción, puntos clave y módulos involucrados
 * - Explica las guardas deterministas del coder y las herramientas que rodean al grafo
 *
 * @returns {JSX.Element} La estructura de la página de BASE-AGENTES
 *
 * @public:  AgentesPage
 * @imports: react, ../components/HomeButton, ./AgentesPage.css
 */

import { useState } from 'react';
import HomeButton from '../components/HomeButton';
import './AgentesPage.css';

/* ---------- Icons (inline, same stroke as the AWS page) ---------- */
function StepIcon({ id, size = 28 }) {
  const paths = {
    context: (
      <>
        <circle cx="5" cy="6" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <line x1="7.2" y1="7.2" x2="10.4" y2="15.8" />
        <line x1="16.8" y1="7.2" x2="13.6" y2="15.8" />
        <line x1="7.5" y1="6" x2="16.5" y2="6" />
      </>
    ),
    planner: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="9" y1="12" x2="15" y2="12" />
        <line x1="9" y1="16" x2="13" y2="16" />
      </>
    ),
    approval: (
      <>
        <circle cx="12" cy="12" r="9" />
        <polyline points="8 12 11 15 16 9" />
      </>
    ),
    coder: (
      <>
        <polyline points="8 6 2 12 8 18" />
        <polyline points="16 6 22 12 16 18" />
      </>
    ),
    documenter: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <polyline points="14 3 14 8 19 8" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="15" y2="17" />
      </>
    ),
    qa: (
      <>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#22333b"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}

/* ---------- Content ---------- */
const STATS = [
  { value: '4', label: 'independent LLM roles' },
  { value: '3', label: 'model providers' },
  { value: '1', label: 'human approval gate' },
  { value: '20+', label: 'regression test modules' },
];

const STEPS = [
  {
    id: 'context',
    step: '01',
    name: 'Project context',
    role: 'Navigator + CodeGraph',
    tag: 'No LLM',
    out: 'snapshot',
    relation: 'Reads your request and the repo → picks only the files that matter',
    description:
      'Before any model is called, the app parses the project into a dependency graph. Files cited in the request become anchors, and their neighbors are added by following imports in both directions. A language model is only used if the heuristics find no anchor at all.',
    points: [
      'Python is parsed with the AST, JS/TS with regex, and the graph is cached on disk by path, mtime and size',
      'Each neighbor is recorded with the reason it was included, like “imported by X”',
      'A token and file cap keeps the snapshot inside the model’s budget',
    ],
    files: ['navigator.py', 'code_graph/', 'doc_selector.py', 'project_snapshot.py'],
  },
  {
    id: 'planner',
    step: '02',
    name: 'Planner',
    role: 'Plan as structured data',
    tag: 'LLM',
    out: 'plan',
    relation: 'Receives the snapshot → returns a validated, file-by-file plan',
    description:
      'The planner turns the request into a Pydantic plan: which files change, how, and why. Before the plan is shown to anyone it is checked. Paths must be safe, every claim in the diagnosis must quote the real code, and a rename must list every file that contains the old name.',
    points: [
      'Detects documentation-only requests and renames from the user’s wording',
      'A diagnosis without a literal quote triggers a second pass with the full files',
      'On a retry, the failure report is added to the planner’s context',
    ],
    files: ['orchestrator/node.py', 'schemas.py', 'validation.py', 'intent.py'],
  },
  {
    id: 'approval',
    step: '03',
    name: 'Human approval',
    role: 'Interrupt and resume',
    tag: 'Human',
    out: 'approved',
    relation: 'Pauses the graph → resumes only when a person accepts the plan',
    description:
      'The graph stops with LangGraph’s interrupt(). The CLI prints the plan, and the desktop app opens a dialog. Nothing is written to the project until a person approves. A rejected plan goes back to the planner.',
    points: [
      'Same graph for the CLI and the UI; only the way of asking changes',
      'After approval, documentation-only plans skip the coders entirely',
    ],
    files: ['human_approval_node', 'ui/app/plan_flow.py', 'cli.py'],
  },
  {
    id: 'coder',
    step: '04',
    name: 'Coder',
    role: 'One session per file',
    tag: 'LLM × N',
    out: 'diffs',
    relation: 'Fans out with Send → edits each file in parallel behind guards',
    description:
      'Each file in the plan gets its own coder session. It prefers surgical JSON edits and falls back to a full rewrite, always with a backup. Before anything is saved, deterministic checks look for the kinds of breakage that compile fine but fail at runtime.',
    points: [
      'Cannot delete public API that other files still call',
      'Checks JSX props against what the child component destructures',
      'Checks argument counts on calls to project functions',
      'A rewrite that changes nothing is reported as an error, not a success',
    ],
    files: ['coder.py', 'jsx_contracts.py', 'js_arity.py'],
  },
  {
    id: 'documenter',
    step: '05',
    name: 'Documenter',
    role: 'Headers and ARCHITECTURE.md',
    tag: 'LLM × N',
    out: 'headers',
    relation: 'Reads each modified file → writes its header comment',
    description:
      'Another fan-out, one session per modified file. The header replaces the old one instead of stacking on top, and it is wrapped in the right comment syntax for the language. Plain code then gathers all headers into a hierarchical ARCHITECTURE.md, writing only the documents that changed.',
    points: [
      'The @public and @imports lines come from static analysis, not from the model',
      'Folder summaries are cached by hash, so unchanged folders cost no tokens',
    ],
    files: ['documenter.py', 'doc_builder.py', 'doc_state.py', 'summarizer.py'],
  },
  {
    id: 'qa',
    step: '06',
    name: 'QA',
    role: 'Run, read, retry',
    tag: 'Commands + LLM',
    relation: 'Runs your commands → a model explains failures and decides whether to retry',
    description:
      'QA runs the commands configured for the project. If something fails, a model condenses the output into an actionable report. The router then ends the run or sends it back for another attempt, up to a retry limit. Every attempt is logged as its own section of the run log.',
    points: [
      'Each attempt is labeled initial, QA retry or human retry',
      'The run log is a self-contained Markdown made to paste into an LLM for diagnosis',
    ],
    files: ['qa.py', 'ui/run_log.py'],
  },
];

const GUARDS = [
  {
    term: 'Public surface',
    body: 'The coder cannot remove a method or function that another file still calls, even if that file never imports it directly.',
  },
  {
    term: 'JSX contracts',
    body: 'A component that receives distancePoints while the child expects measurementPoints is caught before it ships. Builds and compile-only QA both miss it.',
  },
  {
    term: 'Call arity',
    body: 'Calling a project function with two arrays when it takes four numbers is flagged. Only new calls are checked, so old bugs never block unrelated edits.',
  },
  {
    term: 'No-op detection',
    body: 'If the model returns the file unchanged, the run reports an error instead of a green check that documents and tests nothing.',
  },
  {
    term: 'Quoted diagnosis',
    body: 'A planner claim about the code has to quote it. Unverified claims send the planner back with the full files.',
  },
];

const AROUND = [
  {
    title: 'Desktop app',
    body: 'Built with Flet. A live diagram colors each node as it runs, with sub-nodes per file, token counters, a console and the approval dialog. The graph runs on a worker thread so the UI never freezes.',
  },
  {
    title: 'Generated docs',
    body: 'ARCHITECTURE.md is assembled from module headers, and CONVENTIONS.md is bootstrapped once per project from its dependencies, tooling configs and most central files.',
  },
  {
    title: 'Refactor Audit',
    body: 'A rule engine with no LLM that finds files likely to trip the pipeline, such as oversized or tangled ones. The refactor mode classifies the findings and lets a person choose the scope.',
  },
];

const FLOW_ORDER = STEPS.map((s) => s.id);

export default function AgentesPage() {
  const [selectedId, setSelectedId] = useState('context');
  const active = STEPS.find((s) => s.id === selectedId);

  const handleNext = () => {
    const idx = FLOW_ORDER.indexOf(selectedId);
    setSelectedId(FLOW_ORDER[(idx + 1) % FLOW_ORDER.length]);
  };

  return (
    <div className="ag-page">
      <HomeButton />

      <main className="ag-content">
        {/* Hero */}
        <header className="ag-header">
          <h1>BASE-AGENTES</h1>
          <p className="ag-subtitle">
            A LangGraph template that plans, edits, documents and tests changes in a codebase,
            and waits for a person to approve before touching a file.
          </p>
          <p className="ag-example">
            <code>python cli.py --project-root ./my-app "add a /health endpoint"</code>
          </p>
        </header>

        {/* Stats */}
        <ul className="ag-stats">
          {STATS.map((s) => (
            <li className="ag-stat" key={s.label}>
              <span className="ag-stat-value">{s.value}</span>
              <span className="ag-stat-label">{s.label}</span>
            </li>
          ))}
        </ul>

        {/* Detail card */}
        <section className="ag-detail" aria-live="polite">
          <div className="ag-detail-header">
            <div className="ag-detail-title-group">
              <span className="ag-detail-step">{active.step}</span>
              <div className="ag-detail-icon">
                <StepIcon id={active.id} size={32} />
              </div>
              <div>
                <h2>{active.name}</h2>
                <p className="ag-detail-relation">{active.relation}</p>
              </div>
            </div>

            <button type="button" className="ag-next-btn" onClick={handleNext}>
              Next step
            </button>
          </div>

          <p className="ag-detail-description">{active.description}</p>

          <ul className="ag-points">
            {active.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div className="ag-files" aria-label="Modules involved">
            {active.files.map((f) => (
              <code className="ag-file" key={f}>{f}</code>
            ))}
          </div>
        </section>

        {/* Pipeline diagram */}
        <section className="ag-diagram" aria-label="BASE-AGENTES pipeline">
          <div className="ag-row">
            {STEPS.map((s, i) => (
              <div className="ag-slot" key={s.id}>
                <button
                  type="button"
                  className={`ag-node ${s.tag === 'Human' ? 'ag-node--human' : ''} ${
                    selectedId === s.id ? 'is-active' : ''
                  }`}
                  aria-pressed={selectedId === s.id}
                  onClick={() => setSelectedId(s.id)}
                >
                  <span className="ag-node-badge">{s.tag}</span>
                  <StepIcon id={s.id} />
                  <span className="ag-node-title">{s.name}</span>
                  <span className="ag-node-role">{s.role}</span>
                </button>

                {i < STEPS.length - 1 && (
                  <div className="ag-connector" aria-hidden="true">
                    <span className="ag-connector-label">{s.out}</span>
                    <div className="ag-connector-line" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="ag-retry">
            <span className="ag-retry-line" aria-hidden="true" />
            <p>
              If QA fails or the plan is rejected, the run goes back to the planner with the
              error report as extra context.
            </p>
          </div>
        </section>

        {/* Guards */}
        <section className="ag-section" aria-labelledby="ag-guards-title">
          <h2 id="ag-guards-title">Guards that came from real bugs</h2>
          <p className="ag-intro">
            Most checks around the models are plain code. Each one exists because a run once
            produced code that compiled and still broke, and each has a regression test.
          </p>
          <dl className="ag-defs">
            {GUARDS.map((g) => (
              <div className="ag-def" key={g.term}>
                <dt>{g.term}</dt>
                <dd>{g.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Around the graph */}
        <section className="ag-section" aria-labelledby="ag-around-title">
          <h2 id="ag-around-title">Around the graph</h2>
          <div className="ag-around">
            {AROUND.map((a) => (
              <article className="ag-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="ag-footer">
          Built with Python, LangGraph, LangChain and Flet. Works with Gemini, DeepSeek and OpenAI models.
        </footer>
      </main>
    </div>
  );
}