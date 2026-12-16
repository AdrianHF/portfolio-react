/**
 * @file DinerosPage.jsx
 * @component DinerosPage
 * @description Muestra la página informativa de la aplicación Dineros, un libro de cuentas familiar desplegado en Netlify con datos en Supabase.
 *
 * Funcionalidades Clave:
 * - Explica qué registra la app (pagos mensuales, aportaciones familiares y saldo)
 * - Muestra un libro contable de ejemplo con saldo acumulado calculado
 * - Detalla la arquitectura Netlify + Supabase con un diagrama y el recorrido de un registro
 * - Abre la app desplegada en una pestaña nueva mediante un botón
 *
 * @returns {JSX.Element} La estructura de la página de Dineros
 *
 * @public:  DinerosPage
 * @imports: ../components/HomeButton, ./DinerosPage.css
 */

import HomeButton from '../components/HomeButton';
import './DinerosPage.css';

// TODO: reemplazar con el link real de la app desplegada
const DINEROS_URL = 'https://dineross.netlify.app/';

/* ---------- Sample ledger (illustrative data, not real) ---------- */
const OPENING_BALANCE = -1500;

const ENTRIES = [
  { date: 'Nov 03', concept: 'Family contribution', income: 8000 },
  { date: 'Nov 05', concept: 'Loan installment',    expense: 5200 },
  { date: 'Nov 12', concept: 'Supplier payment',    expense: 2400 },
  { date: 'Nov 15', concept: 'Family contribution', income: 3000 },
  { date: 'Nov 20', concept: 'Equipment payment',   expense: 4100 },
];

let running = OPENING_BALANCE;
const ROWS = ENTRIES.map((entry) => {
  running += (entry.income || 0) - (entry.expense || 0);
  return { ...entry, balance: running };
});

const formatAmount = (n) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatBalance = (n) => (n < 0 ? `−$${formatAmount(Math.abs(n))}` : `$${formatAmount(n)}`);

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

export default function DinerosPage() {
  return (
    <div className="dn-page">
      <HomeButton />

      <main className="dn-content">
        {/* Hero */}
        <header className="dn-hero">
          <div className="dn-hero-copy">
            <h1>Dineros</h1>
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

          <figure className="dn-ledger">
            <div className="dn-ledger-head">
              <span className="dn-ledger-month">November</span>
              <span className="dn-ledger-note">Sample data</span>
            </div>
            <div className="dn-ledger-scroll">
              <table className="dn-ledger-table">
                <caption className="dn-sr-only">Sample ledger for one month</caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Concept</th>
                    <th scope="col" className="dn-num">In</th>
                    <th scope="col" className="dn-num">Out</th>
                    <th scope="col" className="dn-num">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="dn-row dn-row-carry" style={{ '--i': 0 }}>
                    <td></td>
                    <td>Balance carried over from October</td>
                    <td className="dn-num"></td>
                    <td className="dn-num"></td>
                    <td className={`dn-num ${OPENING_BALANCE < 0 ? 'dn-owed' : ''}`}>
                      {formatBalance(OPENING_BALANCE)}
                    </td>
                  </tr>
                  {ROWS.map((r, i) => (
                    <tr className="dn-row" key={r.date + r.concept} style={{ '--i': i + 1 }}>
                      <td>{r.date}</td>
                      <td>{r.concept}</td>
                      <td className="dn-num dn-in">{r.income ? formatAmount(r.income) : ''}</td>
                      <td className="dn-num">{r.expense ? formatAmount(r.expense) : ''}</td>
                      <td className={`dn-num dn-balance ${r.balance < 0 ? 'dn-owed' : ''}`}>
                        {formatBalance(r.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        </header>

        {/* What it tracks */}
        <section className="dn-section" aria-labelledby="dn-tracks-title">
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
        <section className="dn-section" aria-labelledby="dn-arch-title">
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
        <section className="dn-section" aria-labelledby="dn-flow-title">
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
        <section className="dn-section" aria-labelledby="dn-why-title">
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

        <footer className="dn-footer">
          Built with React, Supabase and Netlify.
        </footer>
      </main>
    </div>
  );
}