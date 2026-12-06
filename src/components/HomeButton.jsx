import { Link } from 'react-router-dom';
import { TREE_LINES, TREE_NODES } from '../data/treeData';
import './HomeButton.css';

const scaleX = (val) => parseFloat(val) * 1.6;
const scaleY = (val) => parseFloat(val);

export default function HomeButton() {
  return (
    <Link to="/" className="home-btn" aria-label="Go back to portfolio tree">
      <svg
        className="home-btn-tree"
        viewBox="26 7 98 95"
        fill="none"
        aria-hidden="true"
      >
{/* Ramas completas (más finas y sutiles) */}
        {TREE_LINES.map((line) => (
          <line
            key={line.id}
            x1={scaleX(line.x1)}
            y1={scaleY(line.y1)}
            x2={scaleX(line.x2)}
            y2={scaleY(line.y2)}
            stroke="currentColor"
            strokeWidth="0.45"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
        ))}

        {/* Nodo raíz */}
        <circle
          cx={scaleX('50%')}
          cy={scaleY('88%')}
          r="2.6"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="0.55"
        />

        {/* Todos los nodos del árbol */}
        {TREE_NODES.map((node) => (
          <circle
            key={node.id}
            cx={scaleX(node.cx)}
            cy={scaleY(node.cy)}
            r="2.4"
            fill="#ffffff"
            stroke="currentColor"
            strokeWidth="0.55"
          />
        ))}
      </svg>

      <span className="home-btn-divider" />

      <span className="home-btn-label">
        <span className="home-btn-arrow">←</span> GO BACK
      </span>
    </Link>
  );
}