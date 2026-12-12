import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'

// Una entrada por cada fila de la pestaña 03_Mapa_Keywords (18 páginas).
// Cada ruta es una carpeta que contiene su propio index.html ('' = la home).
const paginas = [
  '', // /

  // Anime
  'anime',
  'anime/accion',
  'anime/fantasia',
  'anime/romance',
  'anime/misterio',
  'anime/comedia',
  'anime/deportes',

  // Noticias
  'noticias',
  'noticias/tendencias',
  'noticias/daily-update',

  // Tienda
  'tienda',
  'tienda/figuras',
  'tienda/posters',
  'tienda/ropa',

  // Legales (no van en el sitemap, pero hay que compilarlas)
  'aviso-legal',
  'politica-de-privacidad',
  'politica-de-cookies',
]

// Vite necesita un nombre único por página: 'anime/accion' -> 'anime-accion'.
const input = Object.fromEntries(
  paginas.map((ruta) => [
    ruta === '' ? 'home' : ruta.replaceAll('/', '-'),
    resolve(import.meta.dirname, ruta, 'index.html'),
  ]),
)

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: { input },
  },
})