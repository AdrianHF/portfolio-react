import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import HomeButton from '../components/HomeButton';
import {
  TRAIN_COLUMNS,
  TRAIN_ROWS,
  TEST_COLUMNS,
  TEST_ROWS,
  CODE_SNIPPETS,
} from '../data/titanicData';
import './ShipPage.css';

function CodeBlock({ title, code, variant = 'python', collapsible = false }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(!collapsible);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`code-card code-card--${variant}`}>
      <div className="code-header">
        <span className="code-lang">{title}</span>
        <div className="code-actions">
          {collapsible && (
            <button
              type="button"
              className="code-btn"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? 'Collapse' : 'Expand code'}
            </button>
          )}
          {variant === 'python' && (
            <button type="button" className="code-btn" onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <pre className="code-pre">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

function TableauEmbed() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const vizElement = container.getElementsByTagName('object')[0];
    if (vizElement) {
      vizElement.style.width = '100%';
      vizElement.style.height = `${Math.max(container.offsetWidth * 0.75, 520)}px`;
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
  }, []);

  return (
    <div className="tableau-wrapper" ref={containerRef}>
      <object className="tableauViz" style={{ display: 'none' }}>
        <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
        <param name="embed_code_version" value="3" />
        <param name="site_root" value="" />
        <param
          name="name"
          value="TitanicDataVisualization_17512853832550/TitanicDataVisualization"
        />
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

export default function ShipPage() {
  const [showDatasets, setShowDatasets] = useState(true);
  const [activeDataset, setActiveDataset] = useState('train');

  const columns = activeDataset === 'train' ? TRAIN_COLUMNS : TEST_COLUMNS;
  const rows = activeDataset === 'train' ? TRAIN_ROWS : TEST_ROWS;

  return (
    <div className="ship-page">
      <HomeButton />

      <main className="ship-content">
        {/* Header */}
        <header className="ship-header">
          <p className="ship-eyebrow">KAGGLE COMPETITION · MACHINE LEARNING</p>
          <h1>Titanic — Machine Learning from Disaster</h1>
          <p className="ship-subtitle">
            Building a survival prediction pipeline from scratch: data cleaning, regex feature
            engineering, CatBoost age imputation, and Tableau visualization.
          </p>
        </header>

        {/* 01 · Datasets */}
        <section className="ship-card">
          <div className="section-header">
            <div className="section-title-group">
              <span className="section-step">01</span>
              <div>
                <h2>Context & Datasets</h2>
                <p className="section-meta">891 training rows · 418 test rows</p>
              </div>
            </div>

            <button
              type="button"
              className="ship-btn"
              onClick={() => setShowDatasets((prev) => !prev)}
            >
              {showDatasets ? 'Hide tables' : 'Show tables'}
            </button>
          </div>

          <p className="ship-text">
            Since this was my first project using Artificial Intelligence, I wanted to see how far I
            could go without following a specific tutorial. The objective is to predict whether a
            passenger survived the Titanic disaster using attributes like age, sex, fare, cabin, and
            embarkation point.
          </p>

          {showDatasets && (
            <div className="dataset-panel">
              <div className="dataset-tabs">
                <button
                  type="button"
                  className={`tab-btn ${activeDataset === 'train' ? 'is-active' : ''}`}
                  onClick={() => setActiveDataset('train')}
                >
                  train.csv <span className="tab-count">891 rows</span>
                </button>
                <button
                  type="button"
                  className={`tab-btn ${activeDataset === 'test' ? 'is-active' : ''}`}
                  onClick={() => setActiveDataset('test')}
                >
                  test.csv <span className="tab-count">418 rows</span>
                </button>
              </div>

              <div className="table-scroll">
                <table className="ship-table">
                  <thead>
                    <tr>
                      {columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cellIdx) => (
                          <td key={cellIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* 02 · Data Cleaning & Feature Engineering */}
        <section className="ship-card">
          <div className="section-header">
            <div className="section-title-group">
              <span className="section-step">02</span>
              <div>
                <h2>Data Cleaning & Feature Engineering</h2>
                <p className="section-meta">Handling nulls · Extracting Title & Ticket groups</p>
              </div>
            </div>
          </div>

          <p className="ship-text">
            Higher-quality data leads to more reliable conclusions. First, we import the required
            libraries and inspect missing values across the training dataset.
          </p>

          <CodeBlock title="PYTHON · IMPORTS" code={CODE_SNIPPETS.imports} />
          <CodeBlock title="PYTHON · CHECK MISSING VALUES" code={CODE_SNIPPETS.checkNulls} />
          <CodeBlock title="OUTPUT" code={CODE_SNIPPETS.nullsOutput} variant="output" />

          <p className="ship-text">
            Out of 891 rows, <strong>Cabin</strong> is missing 687 values, so we drop it. For{' '}
            <strong>Embarked</strong>, only 2 values are missing, so we impute them with the mode (
            <code>'S'</code>).
          </p>

          <CodeBlock title="PYTHON · DROP CABIN" code={CODE_SNIPPETS.dropCabin} />
          <CodeBlock title="PYTHON · FILL EMBARKED" code={CODE_SNIPPETS.fillEmbarked} />
          <CodeBlock title="OUTPUT" code={CODE_SNIPPETS.nullsAfterOutput} variant="output" />

          <p className="ship-text">
            With 177 missing values remaining in <strong>Age</strong>, we prepare categorical
            features before training an imputation model: extracting passenger titles from{' '}
            <code>Name</code> via regex and grouping unstructured <code>Ticket</code> strings into
            clean categories.
          </p>

          <CodeBlock title="PYTHON · EXTRACT TITLE" code={CODE_SNIPPETS.extractTitle} />
          <CodeBlock
            title="PYTHON · STANDARDIZE TICKET PREFIXES"
            code={CODE_SNIPPETS.cleanTickets}
            collapsible
          />
        </section>

        {/* 03 · Age Imputation Model */}
        <section className="ship-card">
          <div className="section-header">
            <div className="section-title-group">
              <span className="section-step">03</span>
              <div>
                <h2>Age Prediction with CatBoost</h2>
                <p className="section-meta">Feature selection · Regression evaluation · Imputation</p>
              </div>
            </div>
          </div>

          <p className="ship-text">
            Using <strong>CatBoostRegressor</strong> (which handles categorical features natively),
            we train an initial model, inspect feature importance, and refine it to the strongest
            predictors.
          </p>

          <div className="metrics-grid">
            <div className="metric-box">
              <span className="metric-label">MAE</span>
              <span className="metric-value">7.72 yrs</span>
              <span className="metric-desc">Average prediction error</span>
            </div>
            <div className="metric-box">
              <span className="metric-label">RMSE</span>
              <span className="metric-value">9.85</span>
              <span className="metric-desc">Root mean squared error</span>
            </div>
            <div className="metric-box">
              <span className="metric-label">R² SCORE</span>
              <span className="metric-value">47.69%</span>
              <span className="metric-desc">Variance explained</span>
            </div>
          </div>

          <CodeBlock
            title="PYTHON · CATBOOST TRAINING & FEATURE SELECTION"
            code={CODE_SNIPPETS.trainModel}
            collapsible
          />
          <CodeBlock title="OUTPUT · EVALUATION" code={CODE_SNIPPETS.evalOutput} variant="output" />

          <p className="ship-text">
            Finally, we retrain on all available age records, impute the 177 missing entries, and
            export both the model (<code>AgeRegressor.cbm</code>) and the cleaned CSV. The
            remaining survival-classification notebook is available on the{' '}
            <Link to="/python" className="inline-link">
              Python Page
            </Link>
            .
          </p>

          <CodeBlock title="PYTHON · RETRAIN & EXPORT" code={CODE_SNIPPETS.retrainSave} />
        </section>

        {/* 04 · Tableau Visualization */}
        <section className="ship-card">
          <div className="section-header">
            <div className="section-title-group">
              <span className="section-step">04</span>
              <div>
                <h2>Interactive Visualization</h2>
                <p className="section-meta">Tableau Public Dashboard</p>
              </div>
            </div>
          </div>

          <p className="ship-text">
            Explore the cleaned Titanic dataset and survival patterns interactively below.
          </p>

          <TableauEmbed />
        </section>
      </main>
    </div>
  );
}