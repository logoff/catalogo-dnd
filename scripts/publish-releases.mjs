// Publica en las redes propias (canal de Telegram y Bluesky) las novedades que acaban de entrar en
// el feed. Se ejecuta en deploy.yml tras desplegar: compara el feed.json que estaba publicado
// (guardado antes de desplegar) con el nuevo de dist/. Ver release-channels.mjs.
//
//   node scripts/publish-releases.mjs --previous <feed.json anterior>
//   node scripts/publish-releases.mjs --dry-run [--previous <archivo>]
//
// Sin --previous, el modo de prueba descarga el feed.json publicado. Variables: TELEGRAM_CHANNEL_BOT_TOKEN,
// TELEGRAM_CHANNEL_ID, BLUESKY_HANDLE y BLUESKY_APP_PASSWORD; una red sin las suyas se omite.
// RELEASE_CHANNELS_SKIP (prefijos de ruta separados por comas) deja fuera esas fichas.
// Los registros de Actions son públicos: solo se escriben recuentos y motivos.
import { existsSync, readFileSync, statSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { JSON_FEED_PATH, SITE_URL } from './feed.mjs'
import {
  batchCampaign,
  formatMore,
  formatPost,
  newEntries,
  plan,
  skippedPrefixes,
  withoutSkipped,
} from './release-channels.mjs'
import { PUBLISHERS } from './release-publishers.mjs'
import { localImageFile } from './previews.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
// Bluesky no acepta imágenes de más de 1 MB
const MAX_IMAGE_BYTES = 1_000_000

const inActions = process.env.GITHUB_ACTIONS === 'true'
const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const previousIndex = args.indexOf('--previous')
const previousFile = previousIndex >= 0 ? args[previousIndex + 1] : undefined

const warn = (message) => console.log(inActions ? `::warning::${message}` : `! ${message}`)

if (dryRun && inActions) {
  warn('--dry-run no se permite en Actions')
  process.exit(0)
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf-8'))
  } catch {
    return undefined
  }
}

async function previousFeed() {
  if (previousFile) return readJson(previousFile)
  if (!dryRun) return undefined
  try {
    const response = await fetch(`${SITE_URL}${JSON_FEED_PATH}?t=${Date.now()}`)
    return response.ok ? await response.json() : undefined
  } catch {
    return undefined
  }
}

// La tarjeta de Bluesky: título, descripción y vista previa de la ficha prerenderizada
function card(path) {
  const file = join(DIST, path === '/' ? 'index.html' : `${path}.html`)
  if (!existsSync(file)) return undefined
  const html = readFileSync(file, 'utf-8')
  const meta = (property) =>
    html
      .match(new RegExp(`property="${property}" content="([^"]*)"`))?.[1]
      ?.replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
  const result = { title: meta('og:title'), description: meta('og:description') }
  const imageFile = localImageFile(meta('og:image'), {
    siteUrl: SITE_URL,
    imagesUrl: process.env.VITE_IMAGES_URL || undefined,
    distDir: DIST,
    previewsDir: join(ROOT, '.previews'),
  })
  if (imageFile) {
    if (existsSync(imageFile) && statSync(imageFile).size <= MAX_IMAGE_BYTES) {
      const type = imageFile.endsWith('.png') ? 'image/png' : 'image/jpeg'
      result.image = { type, data: readFileSync(imageFile) }
    }
  }
  return result
}

const next = readJson(join(DIST, 'feed.json'))
if (!next) {
  warn('no hay dist/feed.json: ejecuta antes el build')
  process.exit(0)
}
const previous = await previousFeed()
if (!previous?.items) {
  warn('no se ha podido leer el feed publicado antes de desplegar: no se publica nada')
  process.exit(0)
}

const skip = skippedPrefixes(process.env.RELEASE_CHANNELS_SKIP)
const fresh = newEntries(previous, next)
const entries = withoutSkipped(fresh, skip)
if (fresh.length > entries.length) {
  console.log(
    `${fresh.length - entries.length} novedades en pausa (${skip.join(', ')}): no se publican`
  )
}
const { posts, more, alarm } = plan(entries)
if (alarm) {
  warn(`${entries.length} novedades a la vez parece un error: no se publica nada`)
  process.exit(0)
}
if (!posts.length) {
  console.log('Sin novedades que publicar')
  process.exit(0)
}

const campaign = batchCampaign()
for (const publisher of PUBLISHERS) {
  const network = publisher.name
  const items = [
    ...posts.map((item) => ({
      ...formatPost(item, network, campaign),
      ...(network === 'bluesky' ? { card: card(new URL(item.url).pathname) } : {}),
    })),
    ...(more ? [formatMore(more, network, campaign)] : []),
  ]

  if (dryRun) {
    console.log(`\n== ${network} (${items.length})`)
    for (const post of items) console.log(`\n${post.text}\n→ ${post.link.url}`)
    continue
  }
  if (!publisher.configured(process.env)) {
    warn(`${network}: faltan sus credenciales, se omite`)
    continue
  }
  // Una red que falla se deja en la primera publicación fallida; las demás siguen
  let sent = 0
  try {
    const context = { env: process.env }
    if (publisher.session) context.session = await publisher.session(context)
    for (const post of items) {
      await publisher.publish(post, context)
      sent++
    }
    console.log(`✓ ${network}: ${sent} publicaciones`)
  } catch (error) {
    warn(`${network}: ${sent} de ${items.length} publicadas; ${error.message}`)
  }
}
