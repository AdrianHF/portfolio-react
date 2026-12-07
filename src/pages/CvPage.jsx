import HomeButton from '../components/HomeButton';
import './CvPage.css';

// Reemplaza esta ruta cuando coloques tu PDF en la carpeta public/docs/
const CV_PDF_PATH = '/docs/Felix_Hernandez_CV.pdf';

const KPI_CARDS = [
  { label: 'DELIVERY COST', value: '~$0.50', sub: 'DeepSeek API testing · Near-zero infra' },
  { label: 'CORE STACK', value: 'PYTHON + REACT', sub: 'Pandas · Agentic AI · Netlify' },
  { label: 'REPORTING', value: 'NO MACROS', sub: 'Automated Python data pipelines' },
  { label: 'LOCATION', value: 'GDL · MX', sub: 'Guadalajara, Jalisco, Mexico' },
];

const CONTACT_LINKS = [
  { label: 'EMAIL', value: 'Felixadrianhdez@gmail.com', href: 'mailto:Felixadrianhdez@gmail.com', external: false },
  { label: 'LINKEDIN', value: 'linkedin.com/in/felixhh', href: 'https://www.linkedin.com/in/felixhh/', external: true },
  { label: 'GITHUB', value: 'github.com/AdrianHF', href: 'https://github.com/AdrianHF', external: true },
  { label: 'PORTFOLIO', value: 'Felixhh.com', href: 'https://felixhh.com', external: true },
];

const CORE_DIMENSIONS = [
  { name: 'Data Cleaning & Validation', level: 95 },
  { name: 'Agentic AI & Web Scraping', level: 90 },
  { name: 'React Data Visualization', level: 85 },
  { name: 'Python Automation (Excel)', level: 95 },
];

const IMPACT_ROWS = [
  {
    id: '01',
    tag: 'DATA',
    text: 'Clean, transform, and validate datasets using Python and Pandas to support reliable analysis and reporting.',
  },
  {
    id: '02',
    tag: 'AGENTIC AI',
    text: 'Build agentic AI-powered automation tools for web scraping and data acquisition, reducing manual data collection effort.',
  },
  {
    id: '03',
    tag: 'WEB VIZ',
    text: 'Apply agentic programming to develop React-based data visualization tools deployed on Netlify, along with supporting data-processing utilities.',
  },
  {
    id: '04',
    tag: 'TOOLING',
    text: 'Develop a custom Harness application to support web development workflows.',
  },
  {
    id: '05',
    tag: 'AUTOMATION',
    text: 'Automated Excel reporting by replacing macros with Python-based data processing, improving repeatability and maintainability.',
  },
  {
    id: '06',
    tag: 'EFFICIENCY',
    text: 'Delivered all solutions at near-zero cost, using only approximately $0.50 in DeepSeek API testing.',
  },
];

export default function CvPage() {
  return (
    <div className="cv-page">
      <HomeButton />

      <main className="cv-dashboard">
        {/* Encabezado tipo Dashboard */}
        <header className="cv-dash-header">
          <div className="cv-dash-title">
            <p className="cv-eyebrow">CURRICULUM VITAE · ANALYTICAL OVERVIEW</p>
            <h1>FÉLIX ADRIÁN HERNÁNDEZ HERNÁNDEZ</h1>
          </div>

          <a
            href={CV_PDF_PATH}
            download="Felix_Adrian_Hernandez_CV.pdf"
            className="cv-download-btn"
          >
            Export PDF ↓
          </a>
        </header>

        {/* Fila de KPIs */}
        <section className="cv-kpi-grid" aria-label="Key metrics">
          {KPI_CARDS.map((kpi) => (
            <div key={kpi.label} className="cv-kpi-card">
              <span className="cv-kpi-label">{kpi.label}</span>
              <strong className="cv-kpi-value">{kpi.value}</strong>
              <span className="cv-kpi-sub">{kpi.sub}</span>
            </div>
          ))}
        </section>

        {/* Cuerpo principal en 2 columnas (Sidebar + Worksheet) */}
        <div className="cv-main-grid">
          {/* Panel izquierdo: Contacto y Dimensiones */}
          <aside className="cv-sidebar">
            <section className="cv-panel">
              <div className="cv-panel-header">
                <h2>DIMENSIONS · CONTACT</h2>
              </div>
              <ul className="cv-contact-list">
                {CONTACT_LINKS.map((item) => (
                  <li key={item.label} className="cv-contact-row">
                    <span className="cv-contact-key">{item.label}</span>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                    >
                      {item.value} {item.external ? '↗' : ''}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-panel">
              <div className="cv-panel-header">
                <h2>FOCUS AREAS</h2>
              </div>
              <div className="cv-bars-list">
                {CORE_DIMENSIONS.map((dim) => (
                  <div key={dim.name} className="cv-bar-item">
                    <div className="cv-bar-label-row">
                      <span>{dim.name}</span>
                    </div>
                    <div className="cv-bar-track">
                      <div
                        className="cv-bar-fill"
                        style={{ width: `${dim.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>

          {/* Panel derecho: Worksheet de Experiencia e Impacto */}
          <section className="cv-panel cv-worksheet">
            <div className="cv-panel-header cv-panel-header--spread">
              <h2>EXPERIENCE & TECHNICAL IMPACT</h2>
              <span className="cv-record-count">6 RECORDS</span>
            </div>

            <div className="cv-table">
              <div className="cv-table-head">
                <span>#</span>
                <span>CATEGORY</span>
                <span>DELIVERABLE / IMPACT</span>
              </div>

              {IMPACT_ROWS.map((row) => (
                <div key={row.id} className="cv-table-row">
                  <span className="cv-cell-id">{row.id}</span>
                  <span className="cv-cell-tag">
                    <span className="cv-tag-pill">{row.tag}</span>
                  </span>
                  <p className="cv-cell-text">{row.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}