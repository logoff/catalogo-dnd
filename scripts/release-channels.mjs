// Publicación de las novedades en redes propias (canal de Telegram y Bluesky). Lógica pura, sin
// red ni archivos: qué entradas del feed son nuevas, cuántas se publican y con qué texto. La usa
// publish-releases.mjs tras cada despliegue y la prueban los tests.
import { SITE_URL } from './feed.mjs'

// Novedades por despliegue y red; si hay más, una publicación de resumen
export const MAX_POSTS = 4
// Más nuevas que esto a la vez indica un error (por ejemplo, ids cambiados): no se publica nada
export const ALARM = 20
// Límite de Bluesky, en grafemas
export const BLUESKY_LIMIT = 300

// Parámetros de campaña, con el esquema fijo del proyecto: source = plataforma, medium = tipo de
// sitio (`canal`: difusión propia; nunca «social»), campaign = qué se anuncia y content = el canal
// concreto. Cada tanda de novedades lleva su propia campaña (`novedades-AAAA-MM-DD`) para ver en
// Umami qué tanda trae visitas
export const NETWORKS = {
  telegram: { source: 'telegram', medium: 'canal', content: 'catalogodnd' },
  bluesky: { source: 'bluesky', medium: 'canal', content: 'catalogodnd' },
}
export const CAMPAIGN_PREFIX = 'novedades'
export const TIME_ZONE = 'Europe/Madrid'

// La campaña de una tanda: el día en hora de Madrid
export function batchCampaign(now = new Date()) {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now)
  return `${CAMPAIGN_PREFIX}-${day}`
}

// Una salida: la misma ficha, en el mismo idioma y el mismo día. Varias ediciones de una salida
// (la tapa dura y el ebook de una novela, dos sets de miniaturas) son una sola novedad
export function releaseKey(item) {
  const path = item._catalogo?.path ?? new URL(item.url).pathname
  return `${path}|${item._catalogo?.language ?? ''}|${(item.date_published ?? '').slice(0, 10)}`
}

// Las entradas de `next` (JSON Feed) que no estaban en `prev`, en el orden del feed (de la más
// reciente a la más antigua). La identidad es el `id`, que no lleva la fecha (corregir la fecha de
// una ya publicada no la repite). Tampoco se repite una salida ya anunciada con otra edición, y de
// varias ediciones nuevas de la misma salida solo cuenta la primera
export function newEntries(prev, next) {
  const items = prev?.items ?? []
  const seen = new Set(items.map((item) => item.id))
  const announced = new Set(items.map(releaseKey))
  return (next?.items ?? []).filter((item) => {
    if (seen.has(item.id)) return false
    const key = releaseKey(item)
    if (announced.has(key)) return false
    announced.add(key)
    return true
  })
}

// Las rutas que no se publican en las redes mientras dura una ampliación que se anunciará con una
// campaña propia: lista separada por comas de prefijos de ruta (`/rol/`), de la variable
// RELEASE_CHANNELS_SKIP del repositorio. Las saltadas no se publican después: la siguiente pasada
// compara con el feed ya desplegado
export function skippedPrefixes(value) {
  return (value ?? '')
    .split(',')
    .map((prefix) => prefix.trim())
    .filter(Boolean)
}

export function withoutSkipped(entries, prefixes) {
  if (!prefixes.length) return entries
  return entries.filter((item) => {
    const path = item._catalogo?.path ?? new URL(item.url).pathname
    return !prefixes.some((prefix) => path.startsWith(prefix))
  })
}

// Qué se publica: las primeras MAX_POSTS y, si hay más, cuántas quedan. Con más de ALARM, nada
export function plan(entries, { max = MAX_POSTS, alarm = ALARM } = {}) {
  if (entries.length > alarm) return { posts: [], more: 0, alarm: true }
  return { posts: entries.slice(0, max), more: Math.max(0, entries.length - max), alarm: false }
}

export function trackedUrl(url, network, campaign) {
  const { source, medium, content } = NETWORKS[network]
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}&utm_content=${content}`
}

// Lo que se ve del enlace: el dominio y la ruta, sin protocolo ni UTM
export const displayUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\?.*$/, '')

const graphemes = (text) => [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(text)]
export const graphemeLength = (text) => graphemes(text).length

// Acorta un texto a `max` grafemas con «…»
function truncate(text, max) {
  if (graphemeLength(text) <= max) return text
  return `${graphemes(text)
    .slice(0, Math.max(0, max - 1))
    .map((s) => s.segment)
    .join('')
    .trimEnd()}…`
}

// Una publicación: texto en líneas (título, resumen y enlace) y el enlace aparte, para que cada red
// lo marque a su manera. El enlace va entero; en Bluesky se acorta el título y, si ni así cabe,
// se quita el resumen
export function formatPost(item, network, campaign) {
  const link = { url: trackedUrl(item.url, network, campaign), display: displayUrl(item.url) }
  let title = item.title
  let summary = item.content_text ?? ''
  if (network === 'bluesky') {
    const room = BLUESKY_LIMIT - graphemeLength(link.display) - 2 // dos saltos de línea
    if (graphemeLength(title) + 1 + graphemeLength(summary) > room) {
      const titleRoom = room - graphemeLength(summary) - 1
      if (titleRoom >= 20) title = truncate(title, titleRoom)
      else {
        summary = ''
        title = truncate(title, room)
      }
    }
  }
  const lines = [title, summary].filter(Boolean)
  return { title, summary, lines, link, text: [...lines, link.display].join('\n') }
}

// La publicación de resumen cuando hay más novedades que MAX_POSTS
export function formatMore(count, network, campaign) {
  const url = `${SITE_URL}/novedades`
  const link = { url: trackedUrl(url, network, campaign), display: displayUrl(url) }
  const title = `Y ${count === 1 ? 'una novedad más' : `${count} novedades más`} en el catálogo`
  return { title, summary: '', lines: [title], link, text: `${title}\n${link.display}` }
}
