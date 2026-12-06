import { useState } from 'react';
import HomeButton from '../components/HomeButton';
import './ExcelPage.css';

const EXCEL_PROJECTS = [
  {
    id: 'courses-analysis',
    step: '01',
    title: 'Online Courses Company Analysis',
    category: 'KAGGLE DATASET · EXCEL DASHBOARD',
    description:
      'Quick exploratory and business analysis built in Excel using a Kaggle dataset from a company that sells online courses.',
    embedUrl:
      'https://1drv.ms/x/c/29f2115569b93fc2/IQTxxGSuqQw_RbE6Yol8rEX_AbV99gI-pz2TP_j2l7V0GR4?em=2&wdHideGridlines=True&wdHideHeaders=True&wdDownloadButton=True&wdInConfigurator=True',
  },
  // Cuando agregues más libros de Excel, solo añade otro objeto aquí
];

export default function ExcelPage() {
  const [activeId, setActiveId] = useState(EXCEL_PROJECTS[0].id);
  const activeProject =
    EXCEL_PROJECTS.find((p) => p.id === activeId) || EXCEL_PROJECTS[0];

  return (
    <div className="excel-page">
      <HomeButton />

      <main className="excel-content">
        <header className="excel-header">
          <p className="excel-eyebrow">SPREADSHEET MODELING · BUSINESS ANALYTICS</p>
          <h1>Excel Notebook</h1>
          <p className="excel-subtitle">
            Interactive workbooks and quick business analyses built in Microsoft Excel.
          </p>
        </header>

        {EXCEL_PROJECTS.length > 1 && (
          <nav className="excel-tabs" aria-label="Excel Projects">
            {EXCEL_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className={`excel-tab ${project.id === activeProject.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(project.id)}
              >
                <span className="excel-tab-step">{project.step}</span>
                <span>{project.title}</span>
              </button>
            ))}
          </nav>
        )}

        <section className="excel-card">
          <div className="excel-card-header">
            <div className="excel-title-group">
              <span className="excel-step">{activeProject.step}</span>
              <div>
                <p className="excel-category">{activeProject.category}</p>
                <h2>{activeProject.title}</h2>
              </div>
            </div>

            <a
              href={activeProject.embedUrl}
              target="_blank"
              rel="noreferrer"
              className="excel-action-link"
            >
              Open in Excel Online ↗
            </a>
          </div>

          <p className="excel-description">{activeProject.description}</p>

          <div className="excel-embed-box">
            <iframe
              key={activeProject.id}
              title={activeProject.title}
              src={activeProject.embedUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
            />
          </div>
        </section>
      </main>
    </div>
  );
}