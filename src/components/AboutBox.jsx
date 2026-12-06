import { useState } from 'react';
import './AboutBox.css';

const ROLES = ['Data Science', 'Artificial Intelligence', 'Data Analysis'];

export default function AboutBox({ isDimmed = false }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className={`about-box ${isDimmed ? 'is-dimmed' : ''}`}>
      <p className="about-eyebrow">PORTFOLIO</p>
      <h1 className="about-name">Félix Hernández</h1>

      <div className="about-roles">
        {ROLES.map((role, index) => (
          <span key={role} className="about-role-item">
            {role}
            {index < ROLES.length - 1 && <span className="about-sep">·</span>}
          </span>
        ))}
      </div>

      <button
        type="button"
        className={`about-toggle ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="about-toggle-line" />
        <span className="about-toggle-label">{isOpen ? 'CLOSE' : 'ABOUT'}</span>
        <span className="about-toggle-line" />
      </button>

      {isOpen && (
        <div className="about-bio">
          <p>
            Highly interested in Data Science and Artificial Intelligence, with a strong focus on
            understanding organizational foundations to enhance efficiency and performance.
            Self-motivated and dedicated to continuous learning, whether independently or through
            formal education and training.
          </p>
        </div>
      )}
    </aside>
  );
}