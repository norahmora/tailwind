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

## Comparativa Bootstrap vs Tailwind

[Pendiente: 5-8 líneas sobre qué resultó más cómodo en cada framework y la diferencia entre clases utilitarias y componentes.]
