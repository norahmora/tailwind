# Cumbre — versión Tailwind

Web con Express que muestra un header, un listado de tarjetas y un footer, maquetada con Tailwind. La versión con Bootstrap está en otro repositorio.

## Tecnologías

- Node.js y Express (estructura creada con Express Generator)
- Plantillas EJS con partials
- HTML5 semántico
- Tailwind
- Vanilla JavaScript

## Instalación

Clona el repositorio e instala las dependencias:

    npm install

## Ejecución

    npm start

`npm start` compila antes el CSS de Tailwind (`npm run build:css`), que genera `public/stylesheets/tailwind.css` a partir de `entrada.css`.

La aplicación estará disponible en `http://localhost:3000`.

## Estructura del proyecto

    proyecto/
    ├── app.js              # Configuración de Express y middlewares globales
    ├── bin/www             # Punto de entrada que crea y arranca el servidor HTTP
    ├── routes/index.js     # Rutas de la aplicación (controladores)
    ├── data/               # Módulo de acceso a datos y archivo JSON (proporcionados)
    ├── views/              # Plantillas EJS
    │   └── partials/       # Cabecera, pie y componentes reutilizables
    ├── public/             # Archivos estáticos (CSS, JS del cliente, imágenes)
    └── README.md

## Rutas principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Redirige a `/tailwind` |
| GET | `/tailwind` | Header, tarjetas y footer maquetados con Tailwind |

## Historias de usuario

- [x] HU1: `GET /tailwind` renderiza `tailwind.ejs` con los datos
- [x] HU2: tarjetas en 3 columnas (escritorio), 2 (tablet) y 1 (móvil)

## CSS propio

Ninguna línea. `public/stylesheets/entrada.css` solo contiene `@import "tailwindcss";`, que es la entrada que necesita el compilador de Tailwind.

## Comparativa Bootstrap vs Tailwind

- **Tailwind** me resultó más cómodo para hacer el diseño. Todo se escribe en la misma línea del HTML, sin cambiar de archivo, y el resultado es más compacto.
- A cambio, las etiquetas se llenan de clases y la vista se ensucia mucho, lo que dificulta leerla y mantenerla.
- Además, frente al CSS vanilla hay cosas que no se pueden hacer con una clase o que obligan a escribir clases muy largas, así que en algunos casos limita.
- **Bootstrap** fue más cómodo para empezar rápido: con `card`, `row` o `col-md-6` la estructura ya sale hecha.
- La diferencia es que las **clases utilitarias** (Tailwind) aplican una sola propiedad cada una y el diseño se construye combinándolas.
- Los **componentes** (Bootstrap) traen un diseño completo con un solo nombre: escribes menos, pero todas las webs se parecen y personalizarlas cuesta más.
