/**
 * @file AwsPage.jsx
 * @component AwsPage
 * @description Muestra una vista interactiva de la arquitectura de infraestructura AWS y el frontend en React.
 *
 * Funcionalidades Clave:
 * - Visualización interactiva de nodos que componen la arquitectura serverless.
 * - Detalle paso a paso de los servicios involucrados (React, Route 53, CloudFront, S3, Vite, KMS).
 * - Navegación secuencial y selección directa de componentes desde un diagrama visual.
 * - Renderizado dinámico de iconos y relaciones técnicas por cada nodo de infraestructura.
 *
 * @returns {JSX.Element} Componente de página con el diagrama de arquitectura y detalles de despliegue.
 *
 * @public:  AwsPage
 * @imports: react, ../components/HomeButton, ./AwsPage.css
 */

import { useState } from 'react';
import HomeButton from '../components/HomeButton';
import './AwsPage.css';

function ReactMiniIcon() {
  return (
    <svg width="28" height="28" viewBox="-11.5 -10.23 23 20.46" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="#22333b" />
      <g stroke="#22333b" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function ViteMiniIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#22333b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

const SERVICES = {
  react: {
    id: 'react',
    step: '06',
    name: 'React SPA (Client)',
    role: 'UI & Client Routing',
    tag: 'FRONTEND',
    relation: 'Runs the bundle in the browser → navigates without reloads',
    description:
      'Once downloaded, React takes over in the browser. React Router handles navigation between portfolio nodes client-side, while React.lazy loads interactive subpages on demand to keep initial load times minimal.',
  },
  route53: {
    id: 'route53',
    step: '05',
    name: 'Amazon Route 53',
    role: 'DNS & Routing',
    tag: 'AWS',
    icon: '/svgIcons/route53.svg',
    relation: 'Resolves the domain → points to CloudFront',
    description:
      'Acts as the DNS provider. It handles domain registration and resolves the domain name to the CloudFront distribution, routing requests to the fastest available endpoint.',
  },
  cloudfront: {
    id: 'cloudfront',
    step: '04',
    name: 'Amazon CloudFront',
    role: 'CDN & SPA Fallback',
    tag: 'AWS',
    icon: '/svgIcons/cloudfrontIcon.svg',
    relation: 'Serves from the edge via HTTPS → routes SPA paths to index.html',
    description:
      'Caches the React build at global edge locations for low latency and enforces HTTPS/SSL. Custom error rules map 403/404 responses back to /index.html (HTTP 200) so direct visits or page refreshes on routes like /aws or /cv work seamlessly.',
  },
  s3: {
    id: 's3',
    step: '02',
    name: 'Amazon S3',
    role: 'Static Origin',
    tag: 'AWS',
    icon: '/svgIcons/s3Icon.svg',
    relation: 'Hosts the compiled dist/ → encrypted at rest by KMS',
    description:
      'Stores the compiled static assets (index.html, code-split JS/CSS chunks, SVGs, and PDFs) inside a low-cost bucket. Because React runs client-side, no backend servers (EC2) are required.',
  },
  vite: {
    id: 'vite',
    step: '01',
    name: 'Vite Build Pipeline',
    role: 'Bundler & Code Split',
    tag: 'BUILD',
    relation: 'Builds React (npm run build) → outputs dist/ for S3',
    description:
      'Bundles JSX, CSS, and assets into optimized static files inside dist/. It automatically splits lazy-loaded subpages into separate chunks before deploying to S3.',
  },
  kms: {
    id: 'kms',
    step: '03',
    name: 'AWS KMS',
    role: 'Encryption at Rest',
    tag: 'AWS',
    icon: '/svgIcons/kmsIcon.svg',
    relation: 'Manages encryption keys → protects objects inside S3',
    description:
      'Manages the cryptographic keys used for server-side encryption (SSE-KMS) on the S3 bucket, ensuring all stored static assets remain encrypted at rest.',
  },
};

const FLOW_ORDER = ['vite','s3','kms','cloudfront', 'route53', 'react'];

export default function AwsPage() {
  const [selectedId, setSelectedId] = useState('vite');
  const active = SERVICES[selectedId];

  const handleNext = () => {
    const idx = FLOW_ORDER.indexOf(selectedId);
    setSelectedId(FLOW_ORDER[(idx + 1) % FLOW_ORDER.length]);
  };

  const renderIcon = (service) => {
    if (service.id === 'react') return <ReactMiniIcon />;
    if (service.id === 'vite') return <ViteMiniIcon />;
    return <img src={service.icon} alt={service.name} />;
  };

  return (
    <div className="aws-page">
      <HomeButton />

      <main className="aws-content">
        <header className="aws-header">
          <p className="aws-eyebrow">INFRASTRUCTURE & FRONTEND</p>
          <h1>React + AWS Architecture</h1>
          <p className="aws-subtitle">
            Click any node to inspect how the React SPA is built, delivered globally, and secured with zero servers.
          </p>
        </header>

        {/* Tarjeta de detalle del nodo seleccionado */}
        <section className="detail-card">
          <div className="detail-header">
            <div className="detail-title-group">
              <span className="detail-step">{active.step}</span>
              <div className="detail-icon">{renderIcon(active)}</div>
              <div>
                <h2>{active.name}</h2>
                <p className="detail-relation">{active.relation}</p>
              </div>
            </div>

            <button type="button" className="next-step-btn" onClick={handleNext}>
              Next step →
            </button>
          </div>

          <p className="detail-description">{active.description}</p>
        </section>

        {/* Diagrama de relaciones */}
        <section className="arch-diagram" aria-label="React and AWS Architecture Flow">
          <div className="arch-main-row">
            {/* Columna vertical: Vite Build -> S3 <- KMS (Origen al inicio) */}
            <div className="arch-origin-column">
              <button
                type="button"
                className={`arch-node arch-node--secondary ${selectedId === 'vite' ? 'is-active' : ''}`}
                onClick={() => setSelectedId('vite')}
              >
                <span className="node-badge">BUILD</span>
                <ViteMiniIcon />
                <span className="node-title">Vite Build</span>
                <span className="node-role">{SERVICES.vite.role}</span>
              </button>

              <div className="arch-vertical-connector">
                <div className="vertical-line" />
                <span className="connector-label">dist/</span>
              </div>

              <button
                type="button"
                className={`arch-node ${selectedId === 's3' ? 'is-active' : ''}`}
                onClick={() => setSelectedId('s3')}
              >
                <span className="node-badge">AWS</span>
                <img src={SERVICES.s3.icon} alt="Amazon S3" />
                <span className="node-title">Amazon S3</span>
                <span className="node-role">{SERVICES.s3.role}</span>
              </button>

              <div className="arch-vertical-connector">
                <div className="vertical-line" />
                <span className="connector-label">SSE-KMS</span>
              </div>

              <button
                type="button"
                className={`arch-node arch-node--secondary ${selectedId === 'kms' ? 'is-active' : ''}`}
                onClick={() => setSelectedId('kms')}
              >
                <span className="node-badge">SECURITY</span>
                <img src={SERVICES.kms.icon} alt="AWS KMS" />
                <span className="node-title">AWS KMS</span>
                <span className="node-role">{SERVICES.kms.role}</span>
              </button>
            </div>

            <div className="arch-connector">
              <span className="connector-label">ORIGIN</span>
              <div className="connector-line" />
            </div>

            <button
              type="button"
              className={`arch-node ${selectedId === 'cloudfront' ? 'is-active' : ''}`}
              onClick={() => setSelectedId('cloudfront')}
            >
              <span className="node-badge">AWS</span>
              <img src={SERVICES.cloudfront.icon} alt="CloudFront" />
              <span className="node-title">CloudFront</span>
              <span className="node-role">{SERVICES.cloudfront.role}</span>
            </button>

            <div className="arch-connector">
              <span className="connector-label">HTTPS</span>
              <div className="connector-line" />
            </div>

            <button
              type="button"
              className={`arch-node ${selectedId === 'route53' ? 'is-active' : ''}`}
              onClick={() => setSelectedId('route53')}
            >
              <span className="node-badge">AWS</span>
              <img src={SERVICES.route53.icon} alt="Route 53" />
              <span className="node-title">Route 53</span>
              <span className="node-role">{SERVICES.route53.role}</span>
            </button>

            <div className="arch-connector">
              <span className="connector-label">DNS</span>
              <div className="connector-line" />
            </div>

            <button
              type="button"
              className={`arch-node ${selectedId === 'react' ? 'is-active' : ''}`}
              onClick={() => setSelectedId('react')}
            >
              <span className="node-badge">CLIENT</span>
              <ReactMiniIcon />
              <span className="node-title">React SPA</span>
              <span className="node-role">{SERVICES.react.role}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}