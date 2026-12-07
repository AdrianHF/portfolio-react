# Documentación del proyecto

## Árbol del proyecto
```
portfolio-react
├── public
│   ├── pdfs
│   ├── svgIcons
│   │   ├── aws.svg
│   │   ├── banana.svg
│   │   ├── cloudfrontIcon.svg
│   │   ├── cv.svg
│   │   ├── excel.svg
│   │   ├── excelIconBW.svg
│   │   ├── expand.svg
│   │   ├── f.svg
│   │   ├── github.svg
│   │   ├── kaggle.svg
│   │   ├── kmsIcon.svg
│   │   ├── linkedin.svg
│   │   ├── moneySign.svg
│   │   ├── numberOne.svg
│   │   ├── person.svg
│   │   ├── phone.svg
│   │   ├── powerbi.svg
│   │   ├── python.svg
│   │   ├── react-seeklogo.svg
│   │   ├── rightArrow.svg
│   │   ├── route53.svg
│   │   ├── s3Icon.svg
│   │   ├── sadFace.svg
│   │   ├── ship.svg
│   │   ├── sql.svg
│   │   ├── square.svg
│   │   ├── tableauIcon.svg
│   │   ├── tableauIconBW.svg
│   │   ├── treeIcon.svg
│   │   └── underConstruction.svg
│   ├── favicon.svg
│   └── icons.svg
├── src
│   ├── assets
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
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

### `src/pages/CvPage.css` (CONTEO DE LINEAS DE CODIGO: 32)

```css
#divContainer {
```