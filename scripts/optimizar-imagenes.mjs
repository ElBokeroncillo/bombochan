// Convierte las imágenes de imagenes-originales/ en WebP dentro de public/img/.
// Uso:  node scripts/optimizar-imagenes.mjs
// Cada original debe llamarse como el archivo final (da igual la extensión):
//   imagenes-originales/star-tripper-anime-2027.png  ->  public/img/star-tripper-anime-2027.webp
// La carpeta imagenes-originales/ NO se sube a Git (está en .gitignore).
//
// Tamaños:
//  - Normal: 1200 × 675 px (16:9), recortando desde el centro sin deformar. Sirve para tarjetas y portadas.
//  - Infografías (nombre que empieza por «top-10-»): 800 px de ancho, SIN recortar, porque son verticales.
import { readdirSync, mkdirSync, statSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGEN = 'imagenes-originales'
const DESTINO = 'public/img'
const ANCHO = 1200
const ALTO = 675
const ANCHO_INFOGRAFIA = 800
const CALIDAD = 80

mkdirSync(DESTINO, { recursive: true })
const archivos = readdirSync(ORIGEN).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))

if (archivos.length === 0) console.log(`No hay imágenes en ${ORIGEN}/`)

for (const archivo of archivos) {
  const { name } = parse(archivo)
  const salida = join(DESTINO, `${name}.webp`)
  const esInfografia = name.startsWith('top-10-')

  const imagen = sharp(join(ORIGEN, archivo))
  if (esInfografia) {
    // solo reduce el ancho; el alto se calcula solo para no deformar ni cortar nada
    imagen.resize({ width: ANCHO_INFOGRAFIA, withoutEnlargement: true })
  } else {
    imagen.resize(ANCHO, ALTO, { fit: 'cover', position: 'centre' })
  }
  await imagen.webp({ quality: CALIDAD }).toFile(salida)

  const { width, height } = await sharp(salida).metadata()
  const kb = Math.round(statSync(salida).size / 1024)
  console.log(`✔ ${archivo} -> ${salida} (${width}×${height}, ${kb} KB)`)
}

