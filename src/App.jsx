import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TreeGraph from './components/TreeGraph';

const CvPage = lazy(() => import('./pages/CvPage'));
const AwsPage = lazy(() => import('./pages/AwsPage'));
const ShipPage = lazy(() => import('./pages/ShipPage'));
const TableauPage = lazy(() => import('./pages/TableauPage'));
const ExcelPage = lazy(() => import('./pages/ExcelPage'));
const PythonPage = lazy(() => import('./pages/PythonPage'));
const WipPage = lazy(() => import('./pages/WipPage'));
const ReestructurasPage = lazy(() => import('./pages/ReestructurasPage'));
const DinerosPage = lazy(() => import('./pages/DinerosPage'));
const AgentesPage = lazy(() => import('./pages/AgentesPage'));


function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Oswald, sans-serif' }}>
      <h1>{title}</h1>
      <p>Aquí irá tu subpágina interactiva.</p>
      <Link to="/">← Volver al árbol</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{ padding: '2rem' }}>Cargando...</div>}>
        <Routes>
          <Route path="/" element={<TreeGraph />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="/python" element={<PythonPage />} />
          <Route path="/sql" element={<PlaceholderPage title="SQL" />} />
          <Route path="/tableau" element={<TableauPage />} />
          <Route path="/aws" element={<AwsPage />} />
          <Route path="/excel" element={<ExcelPage />} />
          <Route path="/ship" element={<ShipPage />} />
          <Route path="/money" element={<DinerosPage title="Money" />} />
          <Route path="/wip" element={<WipPage />} />
          <Route path="/agentes" element={<AgentesPage />} />
          <Route path="/reestructuras" element={<ReestructurasPage />} />
          <Route path="*" element={<WipPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}