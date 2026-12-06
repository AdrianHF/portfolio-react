import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import HomeButton from '../components/HomeButton';
import './TableauPage.css';

const TABLEAU_PROJECTS = [
  {
    id: 'titanic',
    step: '01',
    title: 'Titanic Data Visualization',
    category: 'EXPLORATORY DATA ANALYSIS',
    description:
      'Interactive breakdown of the cleaned Titanic dataset, exploring survival rates across passenger class, sex, age groups, and fare distributions.',
    vizName: 'TitanicDataVisualization_17512853832550/TitanicDataVisualization',
    relatedRoute: '/ship',
    relatedLabel: 'Read full ML case study →',
  },
  // Cuando tengas más tableros en Tableau Public, solo agrega otro objeto aquí
];

function TableauViz({ vizName }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const vizElement = container.getElementsByTagName('object')[0];
    if (vizElement) {
      vizElement.style.width = '100%';
      vizElement.style.height = `${Math.max(container.offsetWidth * 0.72, 560)}px`;
    }

    const script = document.createElement('script');
    script.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';
    script.async = true;
    container.appendChild(script);

    return () => {
      if (container.contains(script)) {
        container.removeChild(script);
      }
    };
  }, [vizName]);

  return (
    <div className="tableau-embed-box" ref={containerRef}>
      <object className="tableauViz" style={{ display: 'none' }}>
        <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
        <param name="embed_code_version" value="3" />
        <param name="site_root" value="" />
        <param name="name" value={vizName} />
        <param name="tabs" value="no" />
        <param name="toolbar" value="yes" />
        <param name="animate_transition" value="yes" />
        <param name="display_static_image" value="yes" />
        <param name="display_spinner" value="yes" />
        <param name="display_overlay" value="yes" />
        <param name="display_count" value="yes" />
        <param name="language" value="en-US" />
        <param name="filter" value="publish=yes" />
      </object>
    </div>
  );
}

export default function TableauPage() {
  const [activeId, setActiveId] = useState(TABLEAU_PROJECTS[0].id);
  const activeProject = TABLEAU_PROJECTS.find((p) => p.id === activeId) || TABLEAU_PROJECTS[0];

  return (
    <div className="tableau-page">
      <HomeButton />

      <main className="tableau-content">
        <header className="tableau-header">
          <p className="tableau-eyebrow">DATA VISUALIZATION · BI DASHBOARDS</p>
          <h1>Tableau Projects</h1>
          <p className="tableau-subtitle">
            Interactive dashboards built in Tableau Public to explore patterns, distributions, and
            model outputs.
          </p>
        </header>

        {/* Selector de proyectos (se vuelve pestañas automáticamente al agregar más) */}
        {TABLEAU_PROJECTS.length > 1 && (
          <nav className="tableau-tabs" aria-label="Tableau Dashboards">
            {TABLEAU_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className={`tableau-tab ${project.id === activeProject.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(project.id)}
              >
                <span className="tableau-tab-step">{project.step}</span>
                <span>{project.title}</span>
              </button>
            ))}
          </nav>
        )}

        {/* Tarjeta del tablero activo */}
        <section className="tableau-card">
          <div className="tableau-card-header">
            <div className="tableau-title-group">
              <span className="tableau-step">{activeProject.step}</span>
              <div>
                <p className="tableau-category">{activeProject.category}</p>
                <h2>{activeProject.title}</h2>
              </div>
            </div>

            {activeProject.relatedRoute && (
              <Link to={activeProject.relatedRoute} className="tableau-action-link">
                {activeProject.relatedLabel}
              </Link>
            )}
          </div>

          <p className="tableau-description">{activeProject.description}</p>

          <TableauViz key={activeProject.vizName} vizName={activeProject.vizName} />
        </section>
      </main>
    </div>
  );
}