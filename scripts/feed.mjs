// Feed Atom de novedades: lo que ha salido más recientemente en cualquier sección del catálogo,
// en inglés o en castellano. Lógica pura, sin leer archivos: la usa generate-feed.mjs en el build
// y la prueban los tests.
import { releaseEntries } from './releases.mjs'

export const SITE_URL = 'https://catalogodnd.es'
export const FEED_PATH = '/feed.xml'
export const JSON_FEED_PATH = '/feed.json'
// Cuántas entradas lleva el feed
export const FEED_SIZE = 50
// Parámetros de campaña de los enlaces del feed, para medirlo en Umami
const UTM = 'utm_source=rss&utm_medium=feed&utm_campaign=novedades'

// Las entradas del feed: lo ya publicado, de lo más reciente a lo más antiguo (ver releases.mjs)
export function feedEntries(data, today) {
  return (
    releaseEntries(data)
      // Los anuncios de edición en castellano sin título no son publicaciones
      .filter((entry) => !entry.announcement && entry.date <= today)
      .slice(0, FEED_SIZE)
  )
}

const escape = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function atomFeed(entries, updated) {
  const items = entries
    .map(
      (entry) => `  <entry>
    <id>tag:catalogodnd.es,${entry.date}:${escape(entry.path)}#${escape(entry.key)}</id>
    <title>${escape(entry.title)}</title>
    <link href="${SITE_URL}${escape(entry.path)}?${UTM.replace(/&/g, '&amp;')}"/>
    <updated>${entry.date}T00:00:00Z</updated>
    <summary>${escape(entry.summary)}</summary>
  </entry>`
    )
    .join('\n')
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="es">
  <id>${SITE_URL}/</id>
  <title>Novedades del Catálogo D&amp;D</title>
  <subtitle>Libros, videojuegos, merchandising, novelas, cómics, cine y series y otros juegos de rol de la familia de D&amp;D que acaban de salir, en inglés y en castellano.</subtitle>
  <link rel="self" href="${SITE_URL}${FEED_PATH}"/>
  <link href="${SITE_URL}/"/>
  <updated>${updated}T00:00:00Z</updated>
  <author><name>Catálogo D&amp;D</name></author>
${items}
</feed>
`
}

// Identidad de una entrada: su ficha y su edición, sin la fecha, para que corregir una fecha no la
// convierta en otra novedad (lo usan las publicaciones en redes, ver release-channels.mjs)
export const entryId = (entry) => `${entry.path}#${entry.key}`

// Las mismas entradas en JSON Feed 1.1, con la sección y el idioma en `_catalogo`. Las URL van sin
// UTM: cada red añade la suya al publicar
export function jsonFeed(entries) {
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Novedades del Catálogo D&D',
    home_page_url: `${SITE_URL}/`,
    feed_url: `${SITE_URL}${JSON_FEED_PATH}`,
    language: 'es',
    items: entries.map((entry) => ({
      id: entryId(entry),
      url: `${SITE_URL}${entry.path}`,
      title: entry.title,
      content_text: entry.summary,
      date_published: `${entry.date}T00:00:00Z`,
      _catalogo: {
        path: entry.path,
        section: entry.section,
        ...(entry.language ? { language: entry.language } : {}),
      },
    })),
  }
  return `${JSON.stringify(feed, null, 2)}\n`
}
