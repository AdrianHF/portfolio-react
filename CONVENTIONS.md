1. Stack
   - React 19.3.1
   - Routing: `react-router-dom` v7
   - Build Tool: Vite con `@vitejs/plugin-react`
   - Estilos: CSS modules dedicados por componente/página (ej. `HomeButton.css`, `TreeGraph.css`, `PythonPage.css`, `CvPage.css`)

2. Imports
   - Relativos exclusivamente (`./components/TreeGraph`, `../components/HomeButton`, `../data/treeData`). No se usan alias (`@/` o `~/`).
   - Importación de assets e iframes directamente desde la carpeta `/public` (ej. `/pdfs/Canva CV.pdf`, `/svgIcons/route53.svg`).
   - Uso de code splitting nativo con `lazy` y `Suspense` para las páginas principales en `App.jsx`.

3. Framework-specific
   - Integración de scripts de terceros mediante manipulación del DOM y `useRef` dentro de `useEffect` (visto en `TableauPage.jsx` cargando `https://public.tableau.com/javascripts/api/viz_v1.js`).
   - Manejo de estados locales complejos para alternar pestañas, visibilidad de bloques de código y portapapeles (`navigator.clipboard`) directamente en componentes de página (ej. `PythonPage.jsx`, `ShipPage.jsx`).

4. Contratos entre componentes
   - Props booleanas de estado o modificadores visuales usan prefijos descriptivos como `is` o `isOpen` (ej. `isDimmed`, `isOpen`, `collapsible`).
   - Callbacks de eventos internos manejados con funciones con prefijo `handle` (ej. `handleToggle`, `handleCopy`, `handleOpen`).

5. Organización
   - Estructura plana de carpetas dentro de `src/`:
     - `src/components/`: Componentes UI reutilizables y específicos con su respectivo archivo CSS.
     - `src/pages/`: Vistas completas asociadas a rutas con su propio archivo CSS.
     - `src/data/`: Archivos puramente estáticos con datos en crudo y constantes (ej. `treeData.js`, `pythonProjectsData.js`, `titanicData.js`).

6. Anti-patrones
   - Evitar estilos inline extensos; el proyecto prefiere hojas de estilo CSS dedicadas por componente, salvo propiedades dinámicas calculadas en runtime (como anchos/alturas de contenedores en `TableauPage.jsx`).

## Estilo de UI

Tailwind CSS: **NO USADO** en este proyecto.

NO uses clases Tailwind (`flex`, `absolute`, `top-4`, `bg-*`, `p-*`, `m-*`, `text-*`, `gap-*`, etc.) en `className` ni en atributos equivalentes.

Mecanismo detectado: **CSS por componente** (`import './Foo.css'` dentro de cada componente, donde `Foo` es el nombre del componente que lo importa).
Ejemplo en el proyecto: `src/pages/ExcelPage.jsx`.

Para componentes nuevos: importá un `.css` hermano SOLO si el plan lo lista o si el archivo ya existe en disco.

Evidencia de ausencia de Tailwind: sin `tailwind.config.*`, sin directiva `@tailwind` en CSS, sin `tailwindcss` en `package.json`.