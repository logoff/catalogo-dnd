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

// Parámetros de campaña de cada red: source = red, medium = tipo de sitio (nunca «social»)
export const NETWORKS = {
  telegram: { source: 'telegram', medium: 'canal' },
  bluesky: { source: 'bluesky', medium: 'microblog' },
}

// Las entradas de `next` (JSON Feed) que no estaban en `prev`, en el orden del feed (de la más
// reciente a la más antigua). La identidad es el `id`, que no lleva la fecha
export function newEntries(prev, next) {
  const seen = new Set((prev?.items ?? []).map((item) => item.id))
  return (next?.items ?? []).filter((item) => !seen.has(item.id))
}

// Qué se publica: las primeras MAX_POSTS y, si hay más, cuántas quedan. Con más de ALARM, nada
export function plan(entries, { max = MAX_POSTS, alarm = ALARM } = {}) {
  if (entries.length > alarm) return { posts: [], more: 0, alarm: true }
  return { posts: entries.slice(0, max), more: Math.max(0, entries.length - max), alarm: false }
}

export function trackedUrl(url, network) {
  const { source, medium } = NETWORKS[network]
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}utm_source=${source}&utm_medium=${medium}&utm_campaign=novedades`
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
export function formatPost(item, network) {
  const link = { url: trackedUrl(item.url, network), display: displayUrl(item.url) }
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
export function formatMore(count, network) {
  const url = `${SITE_URL}/novedades`
  const link = { url: trackedUrl(url, network), display: displayUrl(url) }
  const title = `Y ${count === 1 ? 'una novedad más' : `${count} novedades más`} en el catálogo`
  return { title, summary: '', lines: [title], link, text: `${title}\n${link.display}` }
}
