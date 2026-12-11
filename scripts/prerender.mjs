import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import sharp from 'sharp'
import { contentHash, needsPreview, previewPathFor, sourceImagePath } from './previews.mjs'

// Genera un HTML completo por cada URL del sitemap a partir del build de servidor (dist-ssr),
// para que buscadores y vistas previas de redes vean el contenido y las etiquetas de cada página.

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST_DIR = join(__dirname, '..', 'dist')
const SSR_ENTRY = join(__dirname, '..', 'dist-ssr', 'entry-server.js')
const SITE_URL = 'https://catalogodnd.es'
const PUBLIC_DIR = join(__dirname, '..', 'public')
// Vistas previas fuera de dist: se conservan entre builds (en Actions, con su caché) y en
// producción se suben a R2 con el resto de imágenes de fichas
const PREVIEWS_DIR = join(__dirname, '..', '.previews')
const MANIFEST_FILE = join(PREVIEWS_DIR, 'manifest.json')
// Dominio de imágenes (R2); sin definir, las imágenes se publican en el propio sitio
const IMAGES_URL = process.env.VITE_IMAGES_URL || undefined

// Tamaño de tarjeta grande en redes; WhatsApp además descarta las imágenes pesadas
const PREVIEW_WIDTH = 1200
const PREVIEW_HEIGHT = 630
const PREVIEW_BACKGROUND = '#1a1a1a'

const { render } = await import(pathToFileURL(SSR_ENTRY).href)

const template = readFileSync(join(DIST_DIR, 'index.html'), 'utf-8')
  // Quita la vista previa genérica: cada página trae la suya
  .replace(/\s*<title data-static-meta>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta\s+data-static-meta[\s\S]*?\/>/g, '')
  .replace(/\s*<!-- Vista previa genérica[\s\S]*?-->/, '')

// Páginas que se generan pero no se anuncian en el sitemap porque no deben indexarse. Sin su
// HTML, Cloudflare serviría la portada en esa ruta y la hidratación no coincidiría. Se
// prerenderizan vacías y leen sus parámetros de la URL tras hidratar.
const UNLISTED_PATHS = ['/buscar', '/reglas/comparar']

const paths = [
  ...[...readFileSync(join(DIST_DIR, 'sitemap.xml'), 'utf-8').matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, loc]) => loc.replace(SITE_URL, '') || '/'
  ),
  ...UNLISTED_PATHS,
]

// Hash de la portada de la que salió cada vista previa: solo se rehacen las que faltan o cambian
const manifest = existsSync(MANIFEST_FILE) ? JSON.parse(readFileSync(MANIFEST_FILE, 'utf-8')) : {}
let generated = 0

// Convierte una portada en una imagen de vista previa ligera, centrada sobre el fondo de la web
async function previewImage(sourcePath) {
  const source = join(PUBLIC_DIR, sourcePath)
  const previewPath = previewPathFor(sourcePath)
  const target = join(PREVIEWS_DIR, previewPath.replace(/^\/images\/previews\//, ''))
  const currentHash = contentHash(source)

  if (
    needsPreview({ exists: existsSync(target), previousHash: manifest[previewPath], currentHash })
  ) {
    mkdirSync(dirname(target), { recursive: true })
    await sharp(source)
      .resize(PREVIEW_WIDTH, PREVIEW_HEIGHT, { fit: 'contain', background: PREVIEW_BACKGROUND })
      .flatten({ background: PREVIEW_BACKGROUND })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(target)
    manifest[previewPath] = currentHash
    generated++
  }
  return `${IMAGES_URL ?? SITE_URL}${previewPath}`
}

// React coloca al principio las etiquetas del <head> (title, meta, link) que declaran las páginas
const HEAD_TAGS = /^(?:<title>[\s\S]*?<\/title>|<meta [^>]*\/>|<link [^>]*\/>)+/

for (const path of paths) {
  const html = render(path)
  let head = html.match(HEAD_TAGS)?.[0] ?? ''
  const body = html.slice(head.length)

  // Las portadas originales pueden pesar varios MB: se sustituyen por su vista previa
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1]
  const sourcePath = image && sourceImagePath(image, { siteUrl: SITE_URL, imagesUrl: IMAGES_URL })
  if (sourcePath) {
    head = head.replaceAll(image, await previewImage(sourcePath))
  }
  // Con el tamaño declarado, WhatsApp y otras redes muestran la tarjeta grande
  head = head.replace(
    /(<meta property="og:image" [^>]*\/>)/,
    `$1<meta property="og:image:width" content="${PREVIEW_WIDTH}"/><meta property="og:image:height" content="${PREVIEW_HEIGHT}"/>`
  )

  // main.tsx las retira al arrancar y deja que React gestione las suyas. La marca va al final
  // de cada etiqueta: WhatsApp ignora las <meta> cuyo primer atributo no es property o name
  const headTags = head
    .replace(/<title>/, '<title data-static-meta>')
    .replace(/<(meta|link) ([^>]*?)\/>/g, '<$1 $2 data-static-meta/>')
    .replace(/<(title|meta|link)\b/g, '\n    <$1')

  // Justo tras el charset: algunos lectores de vistas previas solo miran el principio del HTML
  const page = template
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />${headTags}`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)

  // Cloudflare Pages sirve /producto/2014/phb desde producto/2014/phb.html
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  mkdirSync(dirname(join(DIST_DIR, file)), { recursive: true })
  writeFileSync(join(DIST_DIR, file), page)
}

mkdirSync(PREVIEWS_DIR, { recursive: true })
writeFileSync(MANIFEST_FILE, `${JSON.stringify(manifest, null, 2)}\n`)

console.log(
  `✓ ${paths.length} páginas prerenderizadas (${generated} vistas previas nuevas en .previews/)`
)
