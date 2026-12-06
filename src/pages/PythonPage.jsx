import { useState } from 'react';
import { Link } from 'react-router-dom';
import HomeButton from '../components/HomeButton';
import { PYTHON_PROJECTS } from '../data/pythonProjectsData';
import './PythonPage.css';

function ProjectCard({ project }) {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedFileId, setSelectedFileId] = useState(project.files[0].id);
  const [copied, setCopied] = useState(false);

  const activeFile =
    project.files.find((f) => f.id === selectedFileId) || project.files[0];

  const lineCount = activeFile.code.split('\n').length;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="py-card">
      <div className="py-card-header">
        <div className="py-title-group">
          <span className="py-step">{project.step}</span>
          <div>
            <p className="py-category">{project.category}</p>
            <h2>{project.title}</h2>
          </div>
        </div>

        <div className="py-header-actions">
          {project.relatedRoute && (
            <Link to={project.relatedRoute} className="py-btn py-btn--ghost">
              {project.relatedLabel}
            </Link>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="py-btn py-btn--primary"
          >
            View on GitHub ↗
          </a>
          <button
            type="button"
            className="py-btn"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? 'Hide code' : 'View here'}
          </button>
        </div>
      </div>

      <p className="py-summary">{project.summary}</p>

      {isOpen && (
        <div className="py-explorer">
          {/* Lista de scripts (.py) */}
          <aside className="py-file-list" aria-label="Python scripts">
            {project.files.map((file, index) => (
              <button
                key={file.id}
                type="button"
                className={`py-file-item ${file.id === activeFile.id ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedFileId(file.id);
                  setCopied(false);
                }}
              >
                <span className="py-file-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="py-file-info">
                  <span className="py-file-name">{file.name}</span>
                  <span className="py-file-desc">{file.description}</span>
                </div>
              </button>
            ))}
          </aside>

          {/* Visor de código */}
          <div className="py-code-panel">
            <div className="py-code-toolbar">
              <div className="py-code-meta">
                <span className="py-code-filename">{activeFile.name}</span>
                <span className="py-code-lines">{lineCount} lines</span>
              </div>

              <button type="button" className="py-copy-btn" onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <pre className="py-code-pre">
              <code>{activeFile.code}</code>
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}

export default function PythonPage() {
  return (
    <div className="py-page">
      <HomeButton />

      <main className="py-content">
        <header className="py-header">
          <p className="py-eyebrow">CODE REPOSITORY · DATA SCIENCE & AUTOMATION</p>
          <h1>Python Code</h1>
          <p className="py-subtitle">
            Browse the Python scripts behind my projects directly in the browser or open the full
            repositories on GitHub.
          </p>
        </header>

        {PYTHON_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </main>
    </div>
  );
}