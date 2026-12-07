/**
 * @file TreeGraph.jsx
 * @component TreeGraph
 * @description Renderiza un grafo interactivo en forma de árbol genealógico/de proyectos con nodos navegables y estados expandibles.
 *
 * Funcionalidades Clave:
 * - Control de expansión y colapso del árbol interactivo mediante un nodo raíz animado.
 * - Renderizado dinámico de conexiones (líneas) y nodos geolocalizados en SVG.
 * - Soporte para enlaces internos de React Router y enlaces externos en una nueva pestaña.
 * - Inspector flotante de metadatos para visualizar información detallada de cada nodo al hacer hover.
 *
 * @returns {JSX.Element} Elemento raíz que contiene el lienzo SVG y los componentes de interfaz del árbol.
 *
 * @public:  TreeGraph
 * @imports: react, react-router-dom, ../data/treeData, ./SpecialIcons, ./AboutBox, ./TreeGraph.css
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TREE_LINES, TREE_NODES } from '../data/treeData';
import SpecialIcon from './SpecialIcons';
import AboutBox from './AboutBox';
import './TreeGraph.css';

const adjustPercent = (value, delta) => `${parseFloat(value) + delta}%`;

function UnderConstructionIcon({ x, y }) {
  return (
    <svg className="wip-icon" x={x} y={y} width="3.6%" height="3.6%" viewBox="0 0 256 256">
      <circle cx="114.5" cy="42.7" r="21.7" />
      <path d="M34.9,152.5l-0.2-0.2l0,0c-0.9-0.6-1.7-1.1-2.4-1.9l2.4,27.5L4.5,220.7c-4.3,6.2-2.8,14.6,3.2,18.9 c6.2,4.3,14.6,2.8,18.9-3.2l32.6-47c1.7-2.4,2.8-5.6,2.4-8.8l-1.1-13.3L34.9,152.5z" />
      <path d="M124.6,242h129.4l-24.2-75.5c0,0-13.7,3.4-40.8,32.2c-0.6,0.6-1.3,1.3-1.9,1.9l-65.4-37.8 c1.1-2.1,1.3-4.5,0.9-7.1l-23.2-86c-1.9-8.4-9.4-14.8-18.2-14.8H37.9c-3.2,0-6.4,1.7-8.2,4.5L8.1,96.9c-2.8,4.5-1.1,10.3,3.4,12.9 l24.2,13.9l-3.2,5.4c-3.9,6.4-1.7,14.6,4.9,18.2l54.3,31.3v49.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5v-56.6l60.1,34.8 c-12.4,7.1-26.6,8.4-36.7,14.4C129.7,228.2,124.6,242,124.6,242z M40.3,115.8l-15.9-9.2l0,0L43.3,74h21.2L40.3,115.8z M75.2,136 l15-26.2l11.2,41.2L75.2,136z" />
    </svg>
  );
}

export default function TreeGraph() {
  const [isActive, setIsActive] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);

  const handleToggle = () => {
    setIsActive((prev) => {
      const next = !prev;
      if (!next) setHoveredNode(null);
      return next;
    });
  };

  return (
    <div className="tree-canvas">
      <AboutBox />

      <svg id="wholePageSvg" className="tree-svg" width="100%" height="100%">
        {/* Líneas del árbol */}
        {TREE_LINES.map((line) => (
          <line
            key={line.id}
            id={line.id}
            className="tree-line"
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
          />
        ))}

        {/* Nodo raíz (botón principal) */}
        {!isActive && (
          <>
            <circle className="root-pulse" cx="50%" cy="88%" r="1.5%" />
            <text className="root-hint" x="50%" y="93.5%" textAnchor="middle">
              CLICK TO EXPLORE
            </text>
          </>
        )}

        {/* Nodo raíz (botón principal + / -) */}
        <g
          id="root-toggle-btn"
          className={`root-toggle-group ${isActive ? 'is-active' : ''}`}
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          aria-label={isActive ? 'Collapse portfolio tree' : 'Expand portfolio tree'}
        >
          <circle cx="50%" cy="88%" r="1.5%" fill="#fcf8ee" stroke="#0a0908" strokeWidth="1" />
          <circle
            className="root-inner-circle"
            cx="50%"
            cy="88%"
            r="1.05%"
            fill="#fcf8ee"
            stroke="#0a0908"
            strokeWidth="1"
          />

          {/* Barra horizontal (siempre visible, forma el '-' cuando se activa) */}
          <line
            className="root-symbol-line"
            x1="49.45%"
            y1="88%"
            x2="50.55%"
            y2="88%"
          />

          {/* Barra vertical (se colapsa en el centro para pasar de '+' a '-') */}
          <line
            className={`root-symbol-line root-symbol-vertical ${isActive ? 'is-collapsed' : ''}`}
            x1="50%"
            y1="87.15%"
            x2="50%"
            y2="88.85%"
          />
        </g>

        {/* Nodos e íconos */}
        <g className="enlargeCircles">
          {TREE_NODES.map((node) => {
            const isWip = node.status === 'wip';

            const content = (
              <g
                className="node-group"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => isActive && setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <circle
                  id={node.id}
                  className={`node-circle ${isWip ? 'node-circle--wip' : 'node-circle--active'}`}
                  cx={node.cx}
                  cy={node.cy}
                  r={isActive ? '2%' : '1%'}
                />

                <g className={`node-icon-wrapper ${isActive ? 'is-visible' : ''}`}>
                  {/* Texto CV */}
                  {node.type === 'cv' && (
                    <text
                      x="40%"
                      y="78.27%"
                      className="cvText no-select cvFont"
                      fontSize="200%"
                      fill="#E6AB00"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      CV
                    </text>
                  )}

                  {/* Íconos especiales (SQL, Python, Tableau, etc.) */}
                  {node.icon && (
                    <SpecialIcon type={node.type} {...node.icon} />
                  )}

                  {/* Ícono de Under Construction para nodos WIP */}
                  {isWip && (
                    <UnderConstructionIcon
                      x={adjustPercent(node.cx, -1.7)}
                      y={adjustPercent(node.cy, -2.1)}
                    />
                  )}
                </g>
              </g>
            );

            if (node.external) {
              return (
                <a key={node.id} href={node.to} target="_blank" rel="noreferrer">
                  {content}
                </a>
              );
            }

            return (
              <Link key={node.id} to={node.to}>
                {content}
              </Link>
            );
          })}
        </g>
      </svg>
{/* Metadatos de plano técnico (no interactivo) */}
      <div className="tree-colophon" aria-hidden="true">
        <p className="colophon-eyebrow">
          {isActive ? 'TREE · EXPANDED' : 'TREE · COLLAPSED'}
        </p>
        <p className="colophon-meta">
          11 ACTIVE <span className="colophon-sep">/</span> 20 UPCOMING
        </p>
      </div>
      {/* Ficha técnica flotante al hacer hover (esquina inferior derecha) */}
      {hoveredNode && (
        <div className="node-inspector" key={hoveredNode.id}>
          <p className="inspector-eyebrow">
            {hoveredNode.status === 'wip'
              ? 'STATUS · IN PROGRESS'
              : `NODE ${hoveredNode.step} · ${hoveredNode.external ? 'EXTERNAL' : 'INTERACTIVE'}`}
          </p>
          <h2 className="inspector-title">
            {hoveredNode.status === 'wip' ? 'Upcoming Project' : hoveredNode.title}
          </h2>
          <p className="inspector-meta">
            {hoveredNode.status === 'wip'
              ? 'Placeholder branch reserved for future work'
              : hoveredNode.meta}
          </p>
        </div>
      )}
    </div>
  );
}