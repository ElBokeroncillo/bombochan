// Añade (o actualiza) las etiquetas Open Graph en el <head> de todas las páginas.
// Uso:  node scripts/open-graph.mjs
// Se puede repetir las veces que haga falta: sustituye el bloque anterior, no lo duplica.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

// ---------- Ajustes (cambiar solo aquí) ----------
const DOMINIO = 'https://bombochan.vercel.app' // sin barra final
const IMAGEN = '/img/bombochan-og-portada.jpg' // archivo dentro de public/img/
const IMAGEN_ALT = 'BomboChan: tu guía de anime en español, con una bomba sonriente como mascota'
const NOMBRE_SITIO = 'BomboChan'
// -------------------------------------------------

const RAIZ = process.cwd()
const IGNORAR = new Set(['node_modules', 'dist', 'public', 'plantillas', 'scripts', '.git'])

// Busca todos los index.html del proyecto (una carpeta = una URL)
function buscarPaginas(carpeta) {
  const resultado = []
  for (const nombre of readdirSync(carpeta)) {
    if (IGNORAR.has(nombre)) continue
    const ruta = join(carpeta, nombre)
    if (statSync(ruta).isDirectory()) resultado.push(...buscarPaginas(ruta))
    else if (nombre === 'index.html') resultado.push(ruta)
  }
  return resultado
}

const INICIO = '<!-- Open Graph -->'
const FIN = '<!-- /Open Graph -->'

let avisos = 0
for (const archivo of buscarPaginas(RAIZ).sort()) {
  let html = readFileSync(archivo, 'utf-8')

  // 1. Quitar el bloque anterior, si existe
  html = html.replace(new RegExp(`[ \\t]*${INICIO}[\\s\\S]*?${FIN}\\r?\\n`), '')

  // 2. Leer el <title> y la metadescripción que ya tiene la página
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim()
  const etiquetaDesc = html.match(/<meta[^>]*name="description"[^>]*>/)
  const descripcion = etiquetaDesc?.[0].match(/content="([^"]*)"/)?.[1].trim()
  const pagina = '/' + relative(RAIZ, archivo).split(sep).slice(0, -1).join('/')
  const url = pagina === '/' ? `${DOMINIO}/` : `${DOMINIO}${pagina}/`

  if (!title || !descripcion) {
    console.log(`⚠ ${url}: falta <title> o metadescripción, no se ha tocado`)
    avisos++
    continue
  }
  if (/keyword principal/i.test(title)) {
    console.log(`⚠ ${url}: el <title> todavía es el de la plantilla`)
    avisos++
  }

  // 3. Construir el bloque y colocarlo justo después de la metadescripción
  const sangria = html.match(/^([ \t]*)<meta[^>]*name="description"/m)?.[1] ?? '    '
  const bloque = [
    INICIO,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${NOMBRE_SITIO}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${descripcion}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${DOMINIO}${IMAGEN}">`,
    `<meta property="og:image:alt" content="${IMAGEN_ALT}">`,
    FIN,
  ]
    .map((linea) => sangria + linea)
    .join('\n')

  html = html.replace(etiquetaDesc[0], `${etiquetaDesc[0]}\n${bloque}`)
  writeFileSync(archivo, html)
  console.log(`✔ ${url}`)
}
console.log(avisos ? `\nTerminado con ${avisos} aviso(s).` : '\nTerminado sin avisos.')
