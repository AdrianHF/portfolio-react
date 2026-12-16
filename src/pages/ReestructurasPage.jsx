/**
 * @file ReestructurasPage.jsx
 * @component ReestructurasPage
 * @description Muestra la página informativa y de aterrizaje para la aplicación de reestructuración de rutas comerciales.
 *
 * Funcionalidades Clave:
 * - Presenta los KPIs y flujo operativo de la plataforma de rutas
 * - Muestra tarjetas informativas detallando la arquitectura y seguridad client-side
 * - Proporciona accesos interactivos para descarga de datos de prueba y enlace al despliegue
 *
 * @returns {JSX.Element} La estructura de la página de reestructuras
 *
 * @public:  ReestructurasPage
 * @imports: react, ../components/HomeButton, ./ReestructurasPage.css
 */

import { Fragment, useState } from 'react';
import HomeButton from '../components/HomeButton';
import './ReestructurasPage.css';

const KPI = [
  { value: '0',         label: 'Databases'   },
  { value: '100%',      label: 'Client-side' },
  { value: 'CSV · XLSX', label: 'Ingest'     },
  { value: 'Netlify',   label: 'Deploy'      },
];

const FLOW = ['Ingest', 'Map', 'Edit', 'Metrics', 'Export'];

const MODULES = [
  {
    step: '01',
    title: 'Route Restructuring',
    meta: 'What it does · MyMaps + Excel replacement',
    body:
      'Replaces the MyMaps + Excel workflow: load points (CSV / XLSX), visualize them on an ' +
      'interactive map, reassign routes in bulk, calculate distances, workload and ' +
      'effectiveness, and export changes with metrics already injected.',
    tags: ['MAP', 'BULK EDIT', 'EXPORT'],
  },
  {
    step: '02',
    title: 'Security by Design',
    meta: 'Client-side processing · No database',
    body:
      'Processing happens entirely in the browser. No database connection, no third-party ' +
      'APIs: stores, promoters and routes stay on the user\'s machine. The input and output ' +
      'files are the only artifacts, locally versionable and auditable.',
    tags: ['ZERO-DB', 'CLIENT-SIDE', 'FILE-BASED'],
  },
  {
    step: '03',
    title: 'Deploy Pipeline',
    meta: 'Netlify · Global CDN · Auto-builds',
    body:
      'The frontend is published on Netlify to accelerate the delivery cycle: automatic ' +
      'builds from the repository, global CDN and HTTPS by default. Every merge to the main ' +
      'branch produces a deploy in minutes, without provisioning servers.',
    tags: ['NETLIFY', 'CDN', 'HTTPS'],
  },
  {
    step: '04',
    title: 'Agent Harness',
    meta: 'Development workflow · Automated iteration',
    body:
      'New features and fixes are implemented through a proprietary development agent ' +
      'harness: specialized agents that analyze, propose and validate changes to the code ' +
      'before integration, reducing iteration time and standardizing quality.',
    tags: ['HARNESS', 'AGENTS', 'CI-READY'],
    link: {
      label: 'Explore the agent harness',
      href: '#', // TODO: replace with the real harness URL
    },
  },
];

export default function ReestructurasPage() {
  const [isDownloadBoxOpen, setIsDownloadBoxOpen] = useState(false);
  return (
    <div className="rp-page">
      <HomeButton />

      <main className="rp-content">
        {/* Hero */}
        <header className="rp-header">
          <p className="rp-eyebrow">OPERATIONS PLATFORM · ROUTE OPS</p>
          <h1>Reestructuras App</h1>
          <p className="rp-subtitle">
            Internal tool to restructure commercial routes on an interactive map, with automatic
            calculation of operational metrics and enriched export — no database, and no data
            leaving the team.
          </p>

          <div className="rp-actions">
            {!isDownloadBoxOpen && (
              <button
                type="button"
                className="rp-cta"
                onClick={() => setIsDownloadBoxOpen(true)}
              >
                Try it
              </button>
            )}
            {isDownloadBoxOpen && (
              <div className="rp-download-box">
                <p className="rp-text">You will need to download some data to get the app working as intended</p>
                <a className="rp-cta" href="#" onClick={(e) => e.preventDefault()}>
                  Download CSV
                </a>
                <a
                  className="rp-cta"
                  href="https://reestructuras.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Go to the app
                </a>
              </div>
            )}
          </div>

          {/* Route-style flow strip */}
          <div className="rp-flow" aria-label="Operational flow">
            {FLOW.map((step, i) => (
              <Fragment key={step}>
                <span className="rp-flow-step">
                  <span className="rp-flow-dot" />
                  <span className="rp-flow-label">{step}</span>
                </span>
                {i < FLOW.length - 1 && <span className="rp-flow-connector" />}
              </Fragment>
            ))}
          </div>

          {/* KPIs */}
          <div className="rp-kpi-strip" role="list">
            {KPI.map((k) => (
              <div className="rp-kpi" role="listitem" key={k.label}>
                <span className="rp-kpi-value">{k.value}</span>
                <span className="rp-kpi-label">{k.label}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Numbered section cards */}
        <section className="rp-modules" aria-label="Project summary">
          {MODULES.map((m) => (
            <article className="rp-section" key={m.step}>
              <div className="rp-section-header">
                <div className="rp-section-title-group">
                  <span className="rp-section-step">{m.step}</span>
                  <div>
                    <h2>{m.title}</h2>
                    <p className="rp-section-meta">{m.meta}</p>
                  </div>
                </div>
              </div>

              <p className="rp-text">{m.body}</p>

              <div className="rp-tags">
                {m.tags.map((t) => (
                  <span className="rp-tag" key={t}>{t}</span>
                ))}
              </div>

              {m.link && (
                <a className="rp-link" href={m.link.href}>
                  {m.link.label} →
                </a>
              )}
            </article>
          ))}
        </section>

        <footer className="rp-footer">
          FILE-BASED · CLIENT-SIDE · NETLIFY · AGENT-DRIVEN
        </footer>
      </main>
    </div>
  );
}