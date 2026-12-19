// Convierte las imágenes de imagenes-originales/ en WebP de 1200 × 675 px dentro de public/img/.
// Uso:  node scripts/optimizar-imagenes.mjs
// Cada original debe llamarse como el archivo final (da igual la extensión):
//   imagenes-originales/star-tripper-anime-2027.png  ->  public/img/star-tripper-anime-2027.webp
// La carpeta imagenes-originales/ NO se sube a Git (está en .gitignore).
import { readdirSync, mkdirSync, statSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGEN = 'imagenes-originales'
const DESTINO = 'public/img'
const ANCHO = 1200
const ALTO = 675 // proporción 16:9, la de las tarjetas de noticias
const CALIDAD = 80

mkdirSync(DESTINO, { recursive: true })
const archivos = readdirSync(ORIGEN).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))

if (archivos.length === 0) console.log(`No hay imágenes en ${ORIGEN}/`)

for (const archivo of archivos) {
  const { name } = parse(archivo)
  const salida = join(DESTINO, `${name}.webp`)
  // "cover" recorta desde el centro para llenar 1200 × 675 sin deformar la imagen
  await sharp(join(ORIGEN, archivo)).resize(ANCHO, ALTO, { fit: 'cover', position: 'centre' }).webp({ quality: CALIDAD }).toFile(salida)
  const kb = Math.round(statSync(salida).size / 1024)
  console.log(`✔ ${archivo} -> ${salida} (${kb} KB)`)
}
