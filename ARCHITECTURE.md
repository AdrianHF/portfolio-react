# Documentación del proyecto

## Árbol del proyecto
```
portfolio-react
├── public
│   ├── images
│   │   └── DinerosAppSS.png
│   ├── pdfs
│   │   └── Felix_Hernandez_CV.pdf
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
│       ├── gmail.svg
│       ├── kaggle.svg
│       ├── kmsIcon.svg
│       ├── linkedin.svg
│       ├── moneySign.svg
│       ├── numberOne.svg
│       ├── person.svg
│       ├── phone.svg
│       ├── portfolio.svg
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
│   │   ├── AgentesPage.css
│   │   ├── AgentesPage.jsx
│   │   ├── AwsPage.css
│   │   ├── AwsPage.jsx
│   │   ├── CvPage.css
│   │   ├── CvPage.jsx
│   │   ├── DinerosPage.css
│   │   ├── DinerosPage.jsx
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

### `src/components/AboutBox.css` (CONTEO DE LINEAS DE CODIGO: 144)

```css
/*
 * @file AboutBox.css
 * @description Estilos y animaciones para el componente AboutBox de información personal y biografía.
 *
 * Funcionalidades Clave:
 * - Posicionamiento fijo responsivo en la esquina superior de la interfaz.
 * - Estilos tipográficos personalizados utilizando fuentes Oswald y Bebas Neue.
 * - Transiciones de opacidad y estados atenuados para la tarjeta de presentación.
 * - Diseño del botón colapsable/desplegable con líneas divisorias interactivas.
 * - Animación de entrada suave (fade-in) para la sección de biografía.
 */
```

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

### `src/pages/AgentesPage.css` (CONTEO DE LINEAS DE CODIGO: 578)

```css
/*
 * @file AgentesPage.css
 * @description Estilos y diseño responsivo para la página de presentación de BASE-AGENTES.
 *
 * Funcionalidades Clave:
 * - Reutiliza la paleta crema y las tipografías Oswald y Bebas Neue de la página de AWS
 * - Estiliza el diagrama interactivo del pipeline y sus conectores horizontales y verticales
 * - Da formato a la tarjeta de detalle, los módulos involucrados y las cifras clave
 * - Define las listas de guardas y las tarjetas de herramientas, con adaptación a móvil
 */
```

### `src/pages/AgentesPage.jsx` (CONTEO DE LINEAS DE CODIGO: 382)

```jsx
/**
 * @file AgentesPage.jsx
 * @component AgentesPage
 * @description Página de presentación de BASE-AGENTES, una plantilla de agentes en LangGraph que modifica proyectos de software con aprobación humana.
 *
 * Funcionalidades Clave:
 * - Presenta el proyecto y sus cifras clave (roles de LLM, proveedores, puerta de aprobación, pruebas)
 * - Diagrama interactivo del pipeline: contexto, planner, aprobación, coder, documentador y QA
 * - Tarjeta de detalle por etapa con descripción, puntos clave y módulos involucrados
 * - Explica las guardas deterministas del coder y las herramientas que rodean al grafo
 *
 * @returns {JSX.Element} La estructura de la página de BASE-AGENTES
 *
 * @public:  AgentesPage
 * @imports: react, ../components/HomeButton, ./AgentesPage.css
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

### `src/pages/CvPage.css` (CONTEO DE LINEAS DE CODIGO: 185)

```css
/*
 * @file CvPage.css
 * @component CvPage
 * @description Estilos y diseño responsivo para la página del currículum vitae con tipografía editorial.
 *
 * Funcionalidades Clave:
 * - Diseño de dos columnas con índice lateral flotante y sección de contenido principal
 * - Adaptación responsiva con barra de navegación inferior en dispositivos móviles
 * - Tipografía institucional con fuentes Playfair Display y Source Sans 3
 * - Componentes estilizados para experiencia laboral, estadísticas y áreas de enfoque
 *
 * @returns {void} Hoja de estilos CSS
 */
```

### `src/pages/CvPage.jsx` (CONTEO DE LINEAS DE CODIGO: 244)

```jsx
/**
 * @file CvPage.jsx
 * @component CvPage
 * @description Muestra el curriculum vitae interactivo del perfil profesional con enfoque en datos e IA.
 *
 * Funcionalidades Clave:
 * - Visualización de datos de perfil, experiencia laboral, métricas KPI e información de contacto
 * - Navegación interna dinámica con indicador de sección activa mediante hook personalizado
 * - Funcionalidad de descarga del CV en formato PDF
 *
 * @returns {JSX.Element} La página completa del currículum vitae con diseño responsivo
 *
 * @public:  CvPage
 * @imports: react, ../components/HomeButton, ./CvPage.css
 */
```

### `src/pages/DinerosPage.css` (CONTEO DE LINEAS DE CODIGO: 171)

```css
/*
 * @file DinerosPage.css
 * @description Estilos de la página de Dineros: documento formal con navegación web
 *
 * Funcionalidades Clave:
 * - Encabezado a todo el ancho e índice lateral fijo
 * - Secciones numeradas, tipografía serif y reglas finas
 * - Diagrama de arquitectura vertical y diseño adaptable a móvil
 */
```

### `src/pages/DinerosPage.jsx` (CONTEO DE LINEAS DE CODIGO: 268)

```jsx
/**
 * @file DinerosPage.jsx
 * @component DinerosPage
 * @description Muestra la página de presentación del proyecto Dinero$, detallando su arquitectura, funcionamiento y propósito como libro de contabilidad familiar.
 *
 * Funcionalidades Clave:
 * - Renderiza la cabecera con el enlace a la aplicación desplegada y captura de pantalla
 * - Detalla los conceptos financieros gestionados por la app (pagos, contribuciones y balances)
 * - Explica la arquitectura técnica basada en Netlify, el navegador y Supabase
 * - Ilustra el ciclo de vida de los datos al guardar transacciones
 *
 * @returns {JSX.Element} La página completa de presentación de Dinero$
 *
 * @public:  DinerosPage
 * @imports: ../components/HomeButton, ./DinerosPage.css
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