/**
 * @file DinerosPage.jsx
 * @component DinerosPage
 * @description Muestra la página de presentación del proyecto Dinero$, detallando su arquitectura, funcionamiento y propósito como libro de contabilidad familiar.
 *
 * Funcionalidades Clave:
 * - Renderiza la cabecera con el enlace a la aplicación desplegada y captura de pantalla
 * - Detalla los conceptos financieros gestionados por la app (pagos, contribuciones y balances)
 * - Explica la arquitectura técnica basada en Netlify, el navegador y Supabase
 * - Ilustra el ciclo de vida de los datos al guardar transacciones
 *
 * @returns {JSX.Element} La página completa de presentación de Dinero$
 *
 * @public:  DinerosPage
 * @imports: ../components/HomeButton, ./DinerosPage.css
 */

import HomeButton from '../components/HomeButton';
import './DinerosPage.css';

// TODO: reemplazar con el link real de la app desplegada
const DINEROS_URL = 'https://dineross.netlify.app/';

/* ---------- Content ---------- */
const TRACKS = [
  {
    term: 'Monthly payments',
    body: 'Every payment the business and the family loans require, organized by month so nothing gets missed.',
  },
  {
    term: 'Family contributions',
    body: 'The money my family gives me to cover part of those payments, recorded as it arrives.',
  },
  {
    term: 'Balance',
    body: 'What is still owed or ahead, including what carries over from the previous month.',
  },
];

const NODES = [
  {
    key: 'netlify',
    title: 'Netlify',
    role: 'Delivers the app',
    items: [
      'Builds the React app from the repository on every push',
      'Serves the files from a global CDN over HTTPS',
      'Holds the Supabase URL and public key as environment variables',
      'Runs no server code and stores no data',
    ],
  },
  {
    key: 'browser',
    title: 'Browser',
    role: 'Runs the app',
    featured: true,
    items: [
      'Renders the month selector, transactions and balances',
      'Calculates monthly totals and carried-over balances',
      'Talks to Supabase directly through the supabase-js client',
    ],
  },
  {
    key: 'supabase',
    title: 'Supabase',
    role: 'Keeps the money records',
    items: [
      'Postgres database for transactions and family members',
      'Auth to identify who is signing in',
      'Row Level Security rules decide who can read or write each row',
      'An automatic API the browser calls over HTTPS',
    ],
  },
];

const LIFECYCLE = [
  {
    title: 'Open the app',
    body: 'Netlify’s CDN sends the built React files to the browser. No server is involved.',
  },
  {
    title: 'Sign in',
    body: 'Supabase Auth checks the credentials and returns a session token that the app attaches to every request.',
  },
  {
    title: 'Load the month',
    body: 'The app asks for that month’s transactions. Postgres returns only the rows the security rules allow this person to see.',
  },
  {
    title: 'Save a payment or contribution',
    body: 'The app inserts a new row. The database checks the same rules before accepting it.',
  },
  {
    title: 'Recalculate',
    body: 'The app refreshes totals and the running balance on screen with the new row included.',
  },
];

const DECISIONS = [
  {
    term: 'No server to maintain',
    body: 'Netlify and Supabase run the infrastructure, so there is nothing for me to patch or keep online.',
  },
  {
    term: 'A public key that is safe to expose',
    body:
      'The browser uses Supabase’s public (anon) key. It can only do what the Row Level Security ' +
      'rules allow, so the data stays protected. The private service key never goes in the frontend.',
  },
  {
    term: 'Deploys on every push',
    body: 'A push to the repository triggers a Netlify build. If a build fails, the live version stays untouched.',
  },
];

const SECTIONS = [
  { id: 'dn-tracks', label: 'What it keeps track of' },
  { id: 'dn-arch', label: 'How it works' },
  { id: 'dn-flow', label: 'Saving a payment' },
  { id: 'dn-why', label: 'Why this setup' },
];

// Desplaza sin cambiar la URL, para no interferir con el router
function goToSection(event, id) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView();
}

export default function DinerosPage() {
  return (
    <div className="dn-page">
      <HomeButton />

      <main className="dn-content">
        {/* Hero */}
        <header className="dn-hero">
          <div className="dn-hero-copy">
            <h1>Dinero$</h1>
            <p className="dn-lead">
              A private ledger for my family’s finances. We are starting a long-term family
              business and carry some loans together, so every payment, and every peso the
              family contributes, needs to be tracked.
            </p>
            <a
              className="dn-cta"
              href={DINEROS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Dineros in a new tab
            </a>
          </div>

        </header>

        <div className="dn-layout">
          <nav className="dn-toc" aria-label="Contents">
            <p className="dn-toc-title">Contents</p>
            <ol>
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} onClick={(e) => goToSection(e, section.id)}>
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="dn-body">
            <figure className="dn-figure">
              <img
                src="/images/DinerosAppSS.png"
                alt="Dinero$ app screenshot"
                className="dn-screenshot"
              />
              <figcaption>Figure 1. The Dinero$ app.</figcaption>
            </figure>

        {/* What it tracks */}
        <section id="dn-tracks" className="dn-section" aria-labelledby="dn-tracks-title">
          <h2 id="dn-tracks-title">What it keeps track of</h2>
          <dl className="dn-defs">
            {TRACKS.map((t) => (
              <div className="dn-def" key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Architecture */}
        <section id="dn-arch" className="dn-section" aria-labelledby="dn-arch-title">
          <h2 id="dn-arch-title">How it works: Netlify and Supabase</h2>
          <p className="dn-intro">
            Dineros has no server of its own. Netlify delivers the app, the browser does the
            work, and Supabase keeps the data.
          </p>

          <div className="dn-arch">
            {NODES.map((n, i) => (
              <div className="dn-arch-slot" key={n.key}>
                <article className={`dn-node ${n.featured ? 'dn-node-featured' : ''}`}>
                  <h3>{n.title}</h3>
                  <p className="dn-node-role">{n.role}</p>
                  <ul>
                    {n.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                {i === 0 && (
                  <div className="dn-wire" aria-hidden="true">
                    <span className="dn-wire-label">Static files: HTML, JS, CSS</span>
                    <span className="dn-wire-line" />
                  </div>
                )}
                {i === 1 && (
                  <div className="dn-wire dn-wire-both" aria-hidden="true">
                    <span className="dn-wire-label">Queries and inserts over HTTPS with the session token</span>
                    <span className="dn-wire-line" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Life of an entry */}
        <section id="dn-flow" className="dn-section" aria-labelledby="dn-flow-title">
          <h2 id="dn-flow-title">What happens when I save a payment</h2>
          <ol className="dn-steps">
            {LIFECYCLE.map((s) => (
              <li className="dn-step" key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Why this setup */}
        <section id="dn-why" className="dn-section" aria-labelledby="dn-why-title">
          <h2 id="dn-why-title">Why this setup</h2>
          <dl className="dn-defs">
            {DECISIONS.map((d) => (
              <div className="dn-def" key={d.term}>
                <dt>{d.term}</dt>
                <dd>{d.body}</dd>
              </div>
            ))}
          </dl>
        </section>

          </div>
        </div>

        <footer className="dn-footer">
          Built with React, Supabase and Netlify.
        </footer>
      </main>
    </div>
  );
}