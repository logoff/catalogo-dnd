// Convierte las portadas de los libros (data/{2014,2024}/products) a WebP con miniatura.
// Cada imagen local de /images/products/ pasa a <nombre>.webp (1200 px como máximo) y
// <nombre>-thumb.webp (480 px de ancho), se reescriben las rutas de los JSON y se borra el
// original. Las que ya son WebP sin miniatura se reducen si hace falta y reciben la suya; las
// que ya la tienen no se tocan, así que se puede ejecutar tras dar de alta un producto.
// Uso: node scripts/product-images-webp.mjs [--dry-run]
import {
  existsSync,
  globSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('..', import.meta.url).pathname
const PUBLIC = join(ROOT, 'public')
const FULL = { width: 1200, height: 1600 }
const THUMB_WIDTH = 480
const dryRun = process.argv.includes('--dry-run')

const productImage = /^\/images\/products\/.+\.(?:png|jpe?g|webp)$/i
const webpPath = (image) => image.replace(/\.(?:png|jpe?g|webp)$/i, '.webp')
const thumbPath = (image) => image.replace(/\.webp$/, '-thumb.webp')

async function convert(image) {
  const source = join(PUBLIC, image)
  const target = join(PUBLIC, webpPath(image))
  const input = readFileSync(source)
  const full = await sharp(input)
    .rotate()
    .resize({ ...FULL, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer()
  const thumb = await sharp(input)
    .rotate()
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toBuffer()
  if (!dryRun) {
    // Si ya era WebP y la conversión no ahorra nada, se queda como estaba
    const keep = source === target && full.length >= input.length
    if (!keep) {
      writeFileSync(`${target}.tmp`, full)
      renameSync(`${target}.tmp`, target)
    }
    writeFileSync(join(PUBLIC, thumbPath(webpPath(image))), thumb)
    if (source !== target) unlinkSync(source)
  }
  return { before: input.length, after: Math.min(full.length, input.length) }
}

const files = globSync('data/{2014,2024}/products/**/*.json', { cwd: ROOT })
const done = new Map()
let before = 0
let after = 0
let missing = 0

for (const file of files) {
  const path = join(ROOT, file)
  const text = readFileSync(path, 'utf-8')
  const images = [...new Set(text.match(/"\/images\/products\/[^"]+"/g) ?? [])]
    .map((quoted) => quoted.slice(1, -1))
    .filter((image) => productImage.test(image))
  let updated = text

  for (const image of images) {
    // Ya convertida en una pasada anterior: no se vuelve a comprimir
    if (image.endsWith('.webp') && existsSync(join(PUBLIC, thumbPath(image)))) continue
    if (!done.has(image)) {
      if (!existsSync(join(PUBLIC, image))) {
        console.warn(`Falta ${image} (${file})`)
        missing++
        continue
      }
      const result = await convert(image)
      done.set(image, result)
      before += result.before
      after += result.after
    }
    updated = updated.replaceAll(`"${image}"`, `"${webpPath(image)}"`)
  }
  if (updated !== text && !dryRun) writeFileSync(path, updated)
}

const unused = globSync('public/images/products/**/*.{png,jpg,jpeg}', { cwd: ROOT }).filter(
  (file) => existsSync(join(ROOT, file)) && !done.has(file.replace(/^public/, ''))
)

const mb = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`
console.log(`${done.size} imágenes: ${mb(before)} → ${mb(after)}${dryRun ? ' (prueba)' : ''}`)
if (missing) console.log(`${missing} rutas sin archivo`)
for (const file of unused) console.log(`Sin usar: ${file} (${mb(statSync(join(ROOT, file)).size)})`)
