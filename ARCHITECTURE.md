# Documentación del proyecto

## Árbol del proyecto
```
portafolio-react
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

### `src/pages/AwsPage.css` (CONTEO DE LINEAS DE CODIGO: 303)

```css
/*
 * @file AwsPage.css
 * @description Estilos y diseño responsivo para la página de arquitectura AWS.
 *
 * Funcionalidades Clave:
 * - Estilos base y contenedores principales de la vista.
 * - Diagrama de arquitectura interactivo con nodos y conectores.
 * - Tarjetas de detalle dinámicas y transiciones de estado.
 * - Adaptación responsiva para dispositivos móviles.
 */
```

### `src/pages/AwsPage.jsx` (CONTEO DE LINEAS DE CODIGO: 261)

```jsx
/**
 * @file AwsPage.jsx
 * @component AwsPage
 * @description Muestra una vista interactiva de la arquitectura frontend y de infraestructura en AWS que soporta la aplicación.
 *
 * Funcionalidades Clave:
 * - Visualización interactiva de nodos tecnológicos (React, Route 53, CloudFront, S3, Vite, KMS)
 * - Tarjeta de detalles dinámicamente actualizada según el nodo seleccionado
 * - Navegación secuencial paso a paso a través de la infraestructura
 * - Diagrama de arquitectura responsivo que ilustra el flujo de entrega de la SPA
 *
 * @returns {JSX.Element} Componente de página con la arquitectura de AWS y React
 *
 * @public:  AwsPage
 * @imports: react, ../components/HomeButton, ./AwsPage.css
 */
```

### `src/pages/CvPage.css` (CONTEO DE LINEAS DE CODIGO: 32)

```css
#divContainer {
```