// Convierte a WebP las portadas de los libros (data/{2014,2024}/products) que aún sean PNG o JPG.
// Cada imagen local de /images/products/ pasa a <nombre>.webp (1200 px como máximo), se reescriben
// las rutas de los JSON y se borra el original. Las que ya son WebP no se tocan, así que se puede
// ejecutar tras dar de alta un producto. No se crean miniaturas: Cloudflare Pages limita los
// ficheros de cada despliegue.
// Uso: node scripts/product-images-webp.mjs [--dry-run]
import { existsSync, globSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('..', import.meta.url).pathname
const PUBLIC = join(ROOT, 'public')
const FULL = { width: 1200, height: 1600 }
const dryRun = process.argv.includes('--dry-run')

const productImage = /^\/images\/products\/.+\.(?:png|jpe?g)$/i
const webpPath = (image) => image.replace(/\.(?:png|jpe?g)$/i, '.webp')

async function convert(image) {
  const source = join(PUBLIC, image)
  const input = readFileSync(source)
  const full = await sharp(input)
    .rotate()
    .resize({ ...FULL, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer()
  if (!dryRun) {
    writeFileSync(join(PUBLIC, webpPath(image)), full)
    unlinkSync(source)
  }
  return { before: input.length, after: full.length }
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
