/**
 * @file CvPage.jsx
 * @component CvPage
 * @description Muestra el curriculum vitae interactivo del perfil profesional con enfoque en datos e IA.
 *
 * Funcionalidades Clave:
 * - Visualización de datos de perfil, experiencia laboral, métricas KPI e información de contacto
 * - Navegación interna dinámica con indicador de sección activa mediante hook personalizado
 * - Funcionalidad de descarga del CV en formato PDF
 *
 * @returns {JSX.Element} La página completa del currículum vitae con diseño responsivo
 *
 * @public:  CvPage
 * @imports: react, ../components/HomeButton, ./CvPage.css
 */

import { useEffect, useRef, useState } from 'react';
import HomeButton from '../components/HomeButton';
import './CvPage.css';

// Reemplaza esta ruta cuando coloques tu PDF en la carpeta public/docs/
const CV_PDF_PATH = '/pdfs/Felix_Hernandez_CV.pdf';
function getAge() {
  const today = new Date();
  const hadBirthday =
    today.getMonth() > 8 || (today.getMonth() === 8 && today.getDate() >= 16);
  return today.getFullYear() - 1999 - (hadBirthday ? 0 : 1);
}
const KPI_CARDS = [

  { label: 'Languages', items: [
  { name: 'Spanish', level: 'native' },
  { name: 'English', level: 'C1' },
] },
{ label: 'Date of birth', value: '16 Sep 1999', sub: `${getAge()} years old` },
  { label: 'Core stack', value: 'Python + React', sub: 'Pandas · Agentic AI · Netlify' },
  { label: 'Location', value: 'Guadalajara, MX', sub: 'Guadalajara, Jalisco, Mexico' },
];

const CONTACT_LINKS = [
  { label: 'email', value: 'felixadrianhdez@gmail.com', href: 'mailto:felixadrianhdez@gmail.com', external: false, icon: '/svgIcons/gmail.svg' },
  { label: 'LinkedIn', value: 'linkedin.com/in/felixhh', href: 'https://www.linkedin.com/in/felixhh/', external: true, icon: '/svgIcons/linkedin.svg' },
  { label: 'GitHub', value: 'github.com/AdrianHF', href: 'https://github.com/AdrianHF', external: true, icon: '/svgIcons/github.svg' },
  { label: 'Portfolio', value: 'felixhh.com', href: 'https://felixhh.com', external: true, icon: '/svgIcons/portfolio.svg' },
];

const CORE_DIMENSIONS = [
  { name: 'Data Cleaning & Validation', level: 95 },
  { name: 'Agentic AI & Web Scraping', level: 90 },
  { name: 'React Data Visualization', level: 85 },
  { name: 'Python Automation', level: 95 },
];

const IMPACT_ROWS = [
  {
    id: '01',
    tag: 'Data',
    text: 'Clean, transform, and validate datasets using Python and Pandas to support reliable analysis and reporting.',
  },
  {
    id: '02',
    tag: 'Agentic AI',
    text: 'Build agentic AI-powered automation tools for web scraping and data acquisition, reducing manual data collection effort.',
  },
  {
    id: '03',
    tag: 'Web visualization',
    text: 'Apply agentic programming to develop React-based data visualization tools deployed on Netlify, along with supporting data-processing utilities.',
  },
  {
    id: '04',
    tag: 'Tooling',
    text: 'Develop a custom Harness application to support web development workflows.',
  },
  {
    id: '05',
    tag: 'Automation',
    text: 'Automated Excel reporting by replacing macros with Python-based data processing, improving repeatability and maintainability.',
  },
  {
    id: '06',
    tag: 'Efficiency',
    text: 'Delivered all solutions at near-zero cost, using only approximately $0.50 in DeepSeek API testing.',
  },
];

const SECTIONS = [
  { id: 'cv-summary', label: 'Summary' },
  { id: 'cv-experience', label: 'Experience and impact' },
  { id: 'cv-focus', label: 'Focus areas' },
];

// Desplaza sin cambiar la URL, para no interferir con el router
function goToSection(event, id) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView();
}

// Devuelve la sección visible dentro del contenedor con scroll
function useActiveSection(containerRef) {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const container = containerRef.current;
    const update = () => {
      const { top } = container.getBoundingClientRect();
      const offset = 104;
      const line = top + offset;
      const atEnd =
        container.scrollTop > 0 &&
        container.scrollTop + container.clientHeight >= container.scrollHeight - 2;

      let current = SECTIONS[0].id;
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
          const elTop = el.getBoundingClientRect().top;
          if (elTop <= line) current = id;
        }
      });
      setActive(atEnd ? SECTIONS[SECTIONS.length - 1].id : current);
    };

    update();
    container.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      container.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [containerRef]);

  return active;
}

export default function CvPage() {
  const pageRef = useRef(null);
  const activeId = useActiveSection(pageRef);

  return (
    <div className="cv-page" ref={pageRef}>
      <HomeButton />

      <header className="cv-header">
        <h1>Félix Adrián Hernández Hernández</h1>
        <p className="cv-subtitle">Curriculum vitae</p>
        <ul className="cv-contact">
          {CONTACT_LINKS.map((item) => (
            <li key={item.label}>
              <span>
                {item.icon && <img src={item.icon} alt="" className="cv-contact-icon" />}
                {item.label}
              </span>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                {item.value}
              </a>
            </li>
          ))}
        </ul>
        <a href={CV_PDF_PATH} download="Felix_Adrian_Hernandez_CV.pdf" className="cv-download">
          Export as PDF
        </a>
      </header>

      <div className="cv-layout">
        <nav className="cv-toc" aria-label="Contents">
          <ol>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={activeId === section.id ? 'location' : undefined}
                  onClick={(e) => goToSection(e, section.id)}>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <main className="cv-body">
          <section id="cv-summary" className="cv-section" style={{ scrollMarginTop: '6.5rem' }}>
            <h2>Summary</h2>
            <p className="cv-summary-text">
              Highly interested in Data Science and Artificial Intelligence, with a strong focus on
              understanding organizational foundations to enhance efficiency and performance.
              Self-motivated and dedicated to continuous learning, whether independently or through
              formal education and training.
            </p>
            <dl className="cv-stats">
              {KPI_CARDS.map((kpi) => (
                <div key={kpi.label} className="cv-stat">
                  <dt>{kpi.label}</dt>
           <dd>
  {(kpi.items ?? [{ name: kpi.value, level: kpi.sub }]).map((item) => (
    <div key={item.name}>
      <strong>{item.name}</strong>
      <span>{item.level}</span>
    </div>
  ))}
</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="cv-experience" className="cv-section" style={{ scrollMarginTop: '6.5rem' }}>
            <h2>Experience and technical impact</h2>
            <div className="cv-company-block">
              <div className="cv-company-header">
                <div className="cv-company-title-group">
                  <h3>SUMMA VANGUARDIA</h3>
                  <p className="cv-company-subtitle">Data Analyst</p>
                </div>
                <span>05 Feb 2026 – Present</span>
              </div>
              <dl>
                {IMPACT_ROWS.map((row) => (
                  <div key={row.id} className="cv-row">
                    <dt>{row.tag}</dt>
                    <dd>{row.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section id="cv-focus" className="cv-section" style={{ scrollMarginTop: '6.5rem' }}>
            <h2>Focus areas</h2>
            <ul className="cv-focus">
              {CORE_DIMENSIONS.map((dim) => (
                <li key={dim.name}>{dim.name}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}