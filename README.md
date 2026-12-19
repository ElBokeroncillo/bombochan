# BomboChan

Web de información sobre anime en español: géneros, estrenos, noticias, tendencias y enlaces de merchandising. Proyecto SEO · Fase II del módulo de Posicionamiento y Optimización Web (1.º DAM · IES Barajas · curso 2026/2027). Grupo 01.

**Nicho:** anime. La web ofrece información sobre series de anime organizadas por género, noticias y tendencias del sector, y una tienda con enlaces de merchandising (figuras, pósters y ropa). Público objetivo: aficionados al anime, principalmente de 15 a 35 años, que leen en castellano.

**Dominio previsto:** https://bombochan.es.vercel.app (es el dominio que se usa en las URLs del `sitemap.xml`).

**Integrantes:** Jorge, Noelia e Ivan.

**Stack:** Node.js + Vite 8 (plantilla vanilla) + Tailwind CSS 4 (`@tailwindcss/vite`). Las fuentes (Dela Gothic One y Nunito Sans) se sirven desde el propio proyecto con `@fontsource`, sin cargarlas desde servidores externos. HTML5 semántico: todo el contenido está en el HTML.

## Comandos

```
npm install        # instala dependencias
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compila en dist/ (debe terminar sin errores)
npm run preview    # sirve dist/ (http://localhost:4173): revisa las 18 páginas y /sitemap.xml
```

## Árbol de carpetas

```
BomboChan/
├── index.html                                   → /
├── anime/
│   ├── index.html                               → /anime/
│   ├── accion/index.html                        → /anime/accion/
│   ├── fantasia/index.html                      → /anime/fantasia/
│   ├── romance/index.html                       → /anime/romance/
│   ├── misterio/index.html                      → /anime/misterio/
│   ├── comedia/index.html                       → /anime/comedia/
│   └── deportes/index.html                      → /anime/deportes/
├── noticias/
│   ├── index.html                               → /noticias/
│   ├── tendencias/index.html                    → /noticias/tendencias/
│   └── daily-update/index.html                  → /noticias/daily-update/
├── tienda/
│   ├── index.html                               → /tienda/
│   ├── figuras/index.html                       → /tienda/figuras/
│   ├── posters/index.html                       → /tienda/posters/
│   └── ropa/index.html                          → /tienda/ropa/
├── aviso-legal/index.html                       → /aviso-legal/
├── politica-de-privacidad/index.html            → /politica-de-privacidad/
├── politica-de-cookies/index.html               → /politica-de-cookies/
├── plantillas/
│   └── plantilla-base.html   cabecera, migas de pan y pie para copiar a cada página (no se compila)
├── public/
│   ├── img/                  imágenes WebP con nombre descriptivo
│   └── sitemap.xml           15 URLs indexables (Entregable 2)
├── src/
│   ├── style.css             Tailwind + fuentes + componentes (cabecera, migas, pie, viñetas, botones, enlaces)
│   └── main.js               abre y cierra el menú en móvil
├── vite.config.js            plugin de Tailwind y las 18 páginas en build.rolldownOptions.input
├── package.json
├── .gitignore                node_modules, dist
└── README.md
```

## Responsable de cada página (pestaña 03_Mapa_Keywords)

| URL | Keyword principal | Intención | Responsable |
|---|---|---|---|
| `/` | anime | Informacional | Noelia |
| `/anime/` | ver anime | Informacional | Noelia |
| `/anime/accion/` | animes acción | Informacional | Noelia |
| `/anime/fantasia/` | animes fantasia | Informacional | Noelia |
| `/anime/romance/` | anime romance | Informacional | Noelia |
| `/anime/misterio/` | anime misterio | Informacional | Noelia |
| `/anime/comedia/` | anime comedia | Informacional | Noelia |
| `/anime/deportes/` | anime deporte | Informacional | Noelia |
| `/noticias/` | nuevos animes | Informacional | Jorge |
| `/noticias/tendencias/` | animes tendencia | Informacional | Jorge |
| `/noticias/daily-update/` | noticias anime | Informacional | Jorge |
| `/tienda/` | tienda anime | Comercial | Ivan |
| `/tienda/figuras/` | figuras anime | Comercial | Ivan |
| `/tienda/posters/` | posters anime | Comercial | Ivan |
| `/tienda/ropa/` | ropa anime | Comercial | Ivan |
| `/aviso-legal/` | — | Navegacional | Jorge |
| `/politica-de-privacidad/` | — | Navegacional | Jorge |
| `/politica-de-cookies/` | — | Navegacional | Jorge |

## Decisiones SEO comunes a todas las páginas

- Un único `<h1>` con la keyword principal y `<h2>`/`<h3>` sin saltos de nivel.
- `<title>` (keyword al principio y nombre del sitio al final) y metadescripción únicos en cada página.
- Estructura semántica: `<header>` + `<nav aria-label="Principal">`, `<main>`, `<section>`, `<footer>`. Enlace «Saltar al contenido» para navegar con teclado.
- Migas de pan (`<nav aria-label="Migas de pan">` + `<ol>`) en todas las páginas interiores. La home, al ser el nivel 0, no las lleva.
- Enlazado interno por silos: cada página enlaza a su página padre y a las de su mismo silo, con textos de anclaje descriptivos y rutas desde la raíz terminadas en `/`. Todas las páginas quedan a 2 clics o menos de la home.
- Imágenes en WebP con nombre descriptivo, `alt`, `width` y `height`. La imagen principal de cada página no lleva `loading="lazy"`; el resto sí. Las imágenes puramente decorativas (como el fondo de la portada) se ponen con CSS y no llevan `alt`.
- Las páginas legales quedan fuera del sitemap: de las 18 páginas, 15 son indexables.
- Cada página se comprueba con el validador del W3C antes de hacer commit.
- Fuera de alcance (Fase III): Open Graph, JSON-LD, robots.txt y canonical.

## Datos

- **Selección de animes (página `/noticias/`):** 50 títulos agrupados por género (acción 13, fantasía 11, romance 6, misterio 8, comedia 6, deportes 6), elegidos por el equipo. De cada uno solo se publica el título y el género.
- **Ranking de tendencia (página `/noticias/tendencias/`):** top 10 de la semana 10 de la temporada de otoño 2026 (resultados del 4 al 11 de diciembre), tomado del [ranking semanal de Anime Corner](https://animecorner.me/fall-2026-anime-rankings-week-10/), publicado el 11 de diciembre de 2026 y consultado el 12 de diciembre de 2026. Son votos de la comunidad de esa web, no audiencia mundial. Se actualiza con el ranking que publican cada viernes.
- Cuando se añadan precios, fechas de estreno o plataformas de emisión, se indicará la fuente y la fecha de consulta junto al dato.

## Imágenes y créditos

| Archivo | Descripción | Origen |
|---|---|---|
| `fondo-home-barco-pirata.webp` | Ilustración del barco pirata de One Piece, fondo decorativo de la portada de la home | [PENDIENTE: indicar autor y origen de la ilustración] |
| `top-10-anime-semana-10-otono-2026.webp` | Infografía del top 10 de la semana 10 (otoño 2026) | [Anime Corner](https://animecorner.me/fall-2026-anime-rankings-week-10/) |

La propiedad intelectual de las imágenes y de los personajes que aparecen en ellas es de sus autores, estudios y titulares, y se usan solo con fines educativos en este proyecto académico, con indicación de su origen.

## Uso de IA

Se ha usado Claude (Anthropic) como asistencia técnica para la base común (configuración de Vite, estilos y plantilla) y para la maquetación de las páginas, con un prompt específico por página. La declaración detallada está en la pestaña `01_Datos_Grupo_e_IA` del Excel de la Fase II.