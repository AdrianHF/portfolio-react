# Documentación del proyecto

## Árbol del proyecto
```
portfolio-react
├── public
│   ├── pdfs
│   └── svgIcons
│       ├── aws.svg
│       ├── banana.svg
│       ├── cloudfrontIcon.svg
│       ├── cv.svg
│       ├── excel.svg
│       ├── excelIconBW.svg
│       ├── expand.svg
│       ├── f.svg
│       ├── github.svg
│       ├── kaggle.svg
│       ├── kmsIcon.svg
│       ├── linkedin.svg
│       ├── moneySign.svg
│       ├── numberOne.svg
│       ├── person.svg
│       ├── phone.svg
│       ├── powerbi.svg
│       ├── python.svg
│       ├── react-seeklogo.svg
│       ├── rightArrow.svg
│       ├── route53.svg
│       ├── s3Icon.svg
│       ├── sadFace.svg
│       ├── ship.svg
│       ├── sql.svg
│       ├── square.svg
│       ├── tableauIcon.svg
│       ├── tableauIconBW.svg
│       ├── treeIcon.svg
│       └── underConstruction.svg
├── src
│   ├── components
│   │   ├── AboutBox.css
│   │   ├── AboutBox.jsx
│   │   ├── HomeButton.css
│   │   ├── HomeButton.jsx
│   │   ├── SpecialIcons.jsx
│   │   ├── TreeGraph.css
│   │   └── TreeGraph.jsx
│   ├── data
│   │   ├── pythonProjectsData.js
│   │   ├── titanicData.js
│   │   └── treeData.js
│   ├── pages
│   │   ├── AwsPage.css
│   │   ├── AwsPage.jsx
│   │   ├── CvPage.css
│   │   ├── CvPage.jsx
│   │   ├── ExcelPage.css
│   │   ├── ExcelPage.jsx
│   │   ├── PythonPage.css
│   │   ├── PythonPage.jsx
│   │   ├── ReestructurasPage.css
│   │   ├── ReestructurasPage.jsx
│   │   ├── ShipPage.css
│   │   ├── ShipPage.jsx
│   │   ├── TableauPage.css
│   │   ├── TableauPage.jsx
│   │   ├── WipPage.css
│   │   └── WipPage.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── CONVENTIONS.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Módulos

### `src/components/TreeGraph.css` (CONTEO DE LINEAS DE CODIGO: 244)

```css
/*
 * @file TreeGraph.css
 * @component TreeGraph
 * @description Estilos y animaciones para el componente de visualización de grafo de árbol interactivo.
 *
 * Funcionalidades Clave:
 * - Lienzo SVG responsivo con patrón de fondo texturizado y tipografía personalizada.
 * - Estilos y animaciones de pulso para el nodo raíz interactivo y sus símbolos de expansión.
 * - Definición visual para nodos activos y estados de construcción (WIP) con efectos hover.
 * - Maquetación de la ficha técnica flotante (inspector) y el colofón técnico inferior.
 */
```

### `src/components/TreeGraph.jsx` (CONTEO DE LINEAS DE CODIGO: 213)

```jsx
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
```

### `src/index.css` (CONTEO DE LINEAS DE CODIGO: 96)

```css
/*
 * @file index.css
 * @description Estilos globales y clases de utilidad para la aplicación, incluyendo configuraciones tipográficas y efectos de interacción visual.
 *
 * Funcionalidades Clave:
 * - Configura el layout raíz de la aplicación con dimensiones completas y color de fondo predeterminado.
 * - Define familias tipográficas personalizadas como "Bebas Neue" y "Oswald".
 * - Proporciona clases de utilidad para prevenir la selección de texto (.no-select) y gestionar interactividad (.clickable).
 * - Implementa transiciones y efectos de "hover" para elementos gráficos y SVG.
 * - Gestiona estados visuales específicos para la primera visita de la página.
 */
```

### `src/pages/AwsPage.css` (CONTEO DE LINEAS DE CODIGO: 304)

```css
/*
 * @file AwsPage.css
 * @description Estilos y diseño responsivo para la página de arquitectura y despliegue en AWS.
 *
 * Funcionalidades Clave:
 * - Define el diseño visual y la paleta de colores de la interfaz de AWS.
 * - Estiliza el diagrama de arquitectura interactivo y sus nodos.
 * - Configura conectores visuales horizontales y verticales para relacionar componentes.
 * - Da formato a la tarjeta de detalle y sus elementos dinámicos.
 * - Incorpora adaptaciones responsivas para dispositivos móviles.
 */
```

### `src/pages/AwsPage.jsx` (CONTEO DE LINEAS DE CODIGO: 261)

```jsx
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
```

### `src/pages/PythonPage.css` (CONTEO DE LINEAS DE CODIGO: 315)

```css
/*
 * @file PythonPage.css
 * @description Estilos y diseño visual para la página de Python, incluyendo componentes de tarjetas, explorador de scripts y paneles de código.
 *
 * Funcionalidades Clave:
 * - Estilos tipográficos y de color temáticos para Python.
 * - Diseño de tarjetas de proyectos y contenedores responsivos.
 * - Estilos interactivos para el explorador de archivos y elementos activos.
 * - Panel de código con barra de herramientas, controles de copia y scroll personalizado.
 * - Adaptabilidad responsive mediante media queries para dispositivos móviles.
 */
```

### `src/pages/ReestructurasPage.css` (CONTEO DE LINEAS DE CODIGO: 345)

```css
/*
@file ReestructurasPage.css
@description Estilos para la página de reestructuras con diseño tipo dashboard y estructura modular

Funcionalidades Clave:
- Layout principal estructurado con tipografía tipográfica y colores corporativos
- Componentes visuales responsivos incluyendo KPI strips, flujos y tarjetas de sección
- Estilos personalizados para elementos de llamada a la acción (CTA) y etiquetas informativas
 */
```

### `src/pages/ReestructurasPage.jsx` (CONTEO DE LINEAS DE CODIGO: 183)

```jsx
/**
 * @file ReestructurasPage.jsx
 * @component ReestructurasPage
 * @description Muestra la página informativa y de aterrizaje para la aplicación de reestructuración de rutas comerciales.
 *
 * Funcionalidades Clave:
 * - Presenta los KPIs y flujo operativo de la plataforma de rutas
 * - Muestra tarjetas informativas detallando la arquitectura y seguridad client-side
 * - Proporciona accesos interactivos para descarga de datos de prueba y enlace al despliegue
 *
 * @returns {JSX.Element} La estructura de la página de reestructuras
 *
 * @public:  ReestructurasPage
 * @imports: react, ../components/HomeButton, ./ReestructurasPage.css
 */
```

### `src/pages/ShipPage.css` (CONTEO DE LINEAS DE CODIGO: 387)

```css
/*
 * @file ShipPage.css
 * @description Estilos CSS para la vista ShipPage con temática editorial y naval.
 *
 * Funcionalidades Clave:
 * - Estilos de layout principal y contenedor de secciones navales
 * - Componentes de tarjetas, tablas de datasets con soporte scroll y pestañas interactivas
 * - Bloques de código con sintaxis diferenciada y métricas KPI de instrumentación
 */
```