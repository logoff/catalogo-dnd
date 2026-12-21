// Fuentes de la vigilancia diaria de novedades. Cada una tiene funciones puras que leen el HTML,
// RSS o JSON de la fuente (con tests) y una función `load` que hace las peticiones y devuelve
// elementos (ver `release-watch.mjs`). Sin reintentos: una fuente que falle se cuenta como
// fallida en esa pasada.

const USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'

export async function fetchText(url, fetchImpl = fetch) {
  const response = await fetchImpl(url, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(20_000),
  })
  if (!response.ok) {
    response.body?.cancel()
    throw new Error(`${new URL(url).hostname} respondió ${response.status}`)
  }
  return response.text()
}

const MONTHS_EN = [
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
  'sep',
  'oct',
  'nov',
  'dec',
]
const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]
const pad = (n) => String(n).padStart(2, '0')

// «Sep 15, 2026» o «September 1, 2026» → 2026-09-15
export function englishDate(text) {
  const match = String(text).match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),\s*(\d{4})/)
  if (!match) return undefined
  const month = MONTHS_EN.indexOf(match[1].toLowerCase())
  return month < 0 ? undefined : `${match[3]}-${pad(month + 1)}-${pad(match[2])}`
}

// «11 noviembre 2026» o «11 de noviembre de 2026» → 2026-11-11
export function spanishDate(text) {
  const match = String(text)
    .toLowerCase()
    .match(/(\d{1,2})\s+(?:de\s+)?([a-zé]+)\s+(?:de\s+)?(\d{4})/)
  if (!match) return undefined
  const month = MONTHS_ES.indexOf(match[2])
  return month < 0 ? undefined : `${match[3]}-${pad(month + 1)}-${pad(match[1])}`
}

// Entidades HTML más comunes, también las numéricas
export function decodeEntities(text) {
  return String(text)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

// Texto visible de un HTML, una línea por bloque, sin scripts ni estilos. Solo se usa para leer
// datos: al final no queda ningún `<` ni `>`, así que no puede quedar ninguna etiqueta a medias
export function visibleText(html) {
  const withoutCode = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '\n')
  return decodeEntities(withoutCode.replace(/<[^>]*>/g, '\n').replace(/[<>]/g, ''))
    .replace(/[<>]/g, '')
    .replace(/[ \t]*\n\s*/g, '\n')
}

const unique = (values) => [...new Set(values)]

// --- WPN ---------------------------------------------------------------------------------------

// El listado de productos ya no filtra por marca sin JavaScript: los productos salen del sitemap
// y cada ficha dice su marca
export const WPN_SITEMAP = 'https://wpn.wizards.com/__sitemap__/en/sitemap.xml'
const WPN_BASE = 'https://wpn.wizards.com/en/products/'

// Slugs de todos los productos del sitemap, de todas las marcas, sin repetir
export function wpnSlugs(xml) {
  return unique(
    [...xml.matchAll(/<loc>[^<]*\/en\/products\/([a-z0-9-]+)<\/loc>/g)].map((m) => m[1])
  )
}

// La ficha es de D&D si lleva su etiqueta de marca (otras: Magic, Avalon Hill, Hasbro Gaming…)
export function isDndProduct(html) {
  return /Brand Tag \| Dungeons &(?:amp;)? ?Dragons/.test(html)
}

// Ficha de un producto: título, fecha de salida, acceso anticipado en tiendas y todos sus
// códigos (ISBN, UPC y SKU de cada versión), que la WPN pone entre comillas en su payload
export function wpnProduct(html, slug) {
  const text = visibleText(html)
  const raw = html.match(/<title>([^<|]+?)\s*(?:\|[^<]*)?<\/title>/)?.[1]
  const title = raw && decodeEntities(raw).replace(/[®™]/g, '').trim()
  const release = text.match(/Release Date:\s*([^\n]+)/)?.[1]
  const early = text.match(/early access[^:]*:\s*([^\n]+(?:\n\s*\d{4})?)/i)?.[1]
  const codigos = unique([
    ...[...html.matchAll(/"(97[89](?: \d+){4})"/g)].map((m) => m[1].replace(/ /g, '')),
    ...[...html.matchAll(/"(\d \d{5} \d{5} \d)"/g)].map((m) => m[1].replace(/ /g, '')),
    ...[...html.matchAll(/"([A-Z]\d{8})"/g)].map((m) => m[1]),
  ])
  return {
    fuente: 'wpn',
    id: slug,
    titulo: title ?? slug,
    url: WPN_BASE + slug,
    fecha: release ? englishDate(release) : undefined,
    acceso: early ? englishDate(early.replace(/\n\s*/g, ' ')) : undefined,
    codigos,
  }
}

// Una ficha ya vista no se vuelve a pedir si es de otra marca (queda con dnd: false) o si es de
// D&D y ya ha salido: su fecha no va a cambiar. Así, tras la primera pasada, solo se piden las
// nuevas y las de D&D pendientes de salir, y la WPN no corta por exceso de peticiones
export function wpnNeedsFetch(before, today = new Date()) {
  if (!before) return true
  if (before.dnd === false) return false
  return !before.fecha || before.fecha >= today.toISOString().slice(0, 10)
}

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function loadWpn({ fetchImpl, known = {}, today = new Date(), delay = 500 } = {}) {
  const slugs = wpnSlugs(await fetchText(WPN_SITEMAP, fetchImpl))
  if (!slugs.length)
    throw new Error('el sitemap de la WPN no trae productos: ¿ha cambiado la página?')
  const items = []
  let fetched = 0
  for (const slug of slugs) {
    const before = known[`wpn:${slug}`]
    if (!wpnNeedsFetch(before, today)) {
      items.push({ fuente: 'wpn', id: slug, ...before })
      continue
    }
    if (fetched++ && delay) await pause(delay)
    const html = await fetchText(WPN_BASE + slug, fetchImpl)
    items.push(
      isDndProduct(html)
        ? wpnProduct(html, slug)
        : { fuente: 'wpn', id: slug, titulo: slug, url: WPN_BASE + slug, dnd: false }
    )
  }
  const dnd = items.filter((item) => item.dnd !== false)
  if (!dnd.length) throw new Error('ninguna ficha de la WPN es de D&D: ¿ha cambiado la página?')
  if (!dnd.some((item) => item.fecha || item.codigos?.length)) {
    throw new Error('las fichas de la WPN no traen fechas ni códigos: ¿ha cambiado la página?')
  }
  return items
}

// --- D&D Beyond --------------------------------------------------------------------------------

export const DDB_RSS = 'https://www.dndbeyond.com/posts.rss'

// El contenido de socios («Partnered Content») es de terceros y solo se vende en D&D Beyond: no
// entra en el catálogo, así que sus calendarios y anuncios no se avisan
const DDB_IGNORED = /\bpartnered\b/i

const xmlText = (value) => decodeEntities((value ?? '').replace(/^<!\[CDATA\[|\]\]>$/g, '')).trim()

export function ddbPosts(xml) {
  const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const tag = (name) => xmlText(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1])
    const link = tag('link')
    const date = new Date(tag('pubDate'))
    return {
      fuente: 'ddb',
      id: link,
      titulo: tag('title'),
      url: link,
      fecha: Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10),
    }
  })
  return posts.filter((post) => !DDB_IGNORED.test(post.titulo))
}

export async function loadDdb({ fetchImpl } = {}) {
  const posts = ddbPosts(await fetchText(DDB_RSS, fetchImpl))
  if (!posts.length) throw new Error('el RSS de D&D Beyond no trae entradas')
  return posts
}

// --- Juegos de la Mesa Redonda -----------------------------------------------------------------

const JMR_SEARCH = 'https://juegosdelamesaredonda.com/buscar?controller=search&s='
const JMR_QUERIES = ['dungeons dragons', 'dungeons and dragons', 'd&d']
const JMR_MAX_PAGES = 15
const DND_SLUG = /dungeon|d-d-|-dnd-|dragonlance|forgotten-realms|reinos-olvidados|ravenloft|baldur/

// Productos de una página de resultados: el EAN va al final de la URL
export function jmrProducts(html) {
  const items = new Map()
  for (const [url, slug, ean] of html.matchAll(
    /https:\/\/juegosdelamesaredonda\.com\/\d+-([a-z0-9-]+?)-(\d{8,14})\.html/g
  )) {
    if (!DND_SLUG.test(slug) || items.has(ean)) continue
    const titulo = slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
    items.set(ean, { fuente: 'jmr', id: ean, titulo, url, codigos: [ean] })
  }
  return [...items.values()]
}

export async function loadJmr({ fetchImpl } = {}) {
  const items = new Map()
  for (const query of JMR_QUERIES) {
    for (let page = 1; page <= JMR_MAX_PAGES; page++) {
      const url = `${JMR_SEARCH}${encodeURIComponent(query)}&page=${page}`
      const found = jmrProducts(await fetchText(url, fetchImpl))
      const fresh = found.filter((item) => !items.has(item.id))
      fresh.forEach((item) => items.set(item.id, item))
      if (!fresh.length) break
    }
  }
  if (!items.size) throw new Error('Juegos de la Mesa Redonda no devuelve productos de D&D')
  return [...items.values()]
}

// --- Minotauro (Planeta de Libros) -------------------------------------------------------------

const PLANETA = 'https://www.planetadelibros.com'
export const PLANETA_PAGES = [
  '/coleccion-d-d-dragonlance/DRAGONLANC',
  '/autor/r-a-salvatore/000003645',
  '/autor/margaret-weis-tracy-hickman/000003048',
  '/buscar?textoBuscador=dungeons%20dragons',
  '/buscar?textoBuscador=reinos%20olvidados',
  '/buscar?textoBuscador=dragonlance',
]
const DND_TEXT =
  /dungeons|d&d|dragonlance|reinos olvidados|forgotten realms|drizzt|baldur|ravenloft|eberron|greyhawk/i

// Fichas de libro enlazadas desde una página: { id, url }
export function planetaLinks(html) {
  const links = new Map()
  for (const [, slug, id] of html.matchAll(
    /(?:https:\/\/www\.planetadelibros\.com)?\/libro-([a-z0-9-]+)\/(\d+)(?=["?])/g
  )) {
    if (!links.has(id)) links.set(id, `${PLANETA}/libro-${slug}/${id}`)
  }
  return [...links].map(([id, url]) => ({ id, url }))
}

// Ficha técnica de un libro. `dnd` dice si es de D&D (colección o título), porque el buscador y
// las páginas de autor traen también otros libros
export function planetaBook(html, { id, url }) {
  const text = visibleText(html)
  const field = (name) => text.match(new RegExp(`\\n${name}\\n([^\\n]+)`))?.[1]?.trim()
  const rawTitle = html
    .match(/<title>([^<]+)<\/title>/)?.[1]
    ?.replace(/\s*\|\s*PlanetadeLibros\s*$/, '')
    .replace(/\s+-\s+[^-]+$/, '')
  const titulo = rawTitle && decodeEntities(rawTitle).trim()
  const isbn = field('ISBN')
  const publicacion = field('Publicación')
  const coleccion = field('Colección') ?? ''
  return {
    fuente: 'planeta',
    id,
    titulo: titulo ?? id,
    url,
    fecha: publicacion ? spanishDate(publicacion) : undefined,
    codigos: isbn ? [isbn.replace(/-/g, '')] : [],
    dnd: DND_TEXT.test(coleccion) || DND_TEXT.test(titulo ?? '') || DND_TEXT.test(url),
  }
}

// `known` son los libros de la pasada anterior: de esos no se vuelve a pedir la ficha
export async function loadPlaneta({ fetchImpl, known = {} } = {}) {
  const links = new Map()
  for (const page of PLANETA_PAGES) {
    for (const link of planetaLinks(await fetchText(PLANETA + page, fetchImpl))) {
      links.set(link.id, link)
    }
  }
  if (!links.size) throw new Error('Planeta de Libros no enlaza ningún libro')
  const books = []
  for (const link of links.values()) {
    const before = known[`planeta:${link.id}`]
    if (before?.titulo) books.push({ fuente: 'planeta', id: link.id, url: link.url, ...before })
    else books.push(planetaBook(await fetchText(link.url, fetchImpl), link))
  }
  return books
}

// --- Google Books ------------------------------------------------------------------------------

const GBOOKS = 'https://www.googleapis.com/books/v1/volumes'
export const GBOOKS_QUERIES = [
  '"dungeons & dragons"',
  'inpublisher:minotauro',
  'dragonlance',
  '"forgotten realms"',
]
export const GBOOKS_PUBLISHERS = [
  'random house worlds',
  'random house',
  'del rey',
  'penguin',
  'harper voyager',
  'harpercollins',
  'titan books',
  'ten speed press',
  'minotauro',
  'timun mas',
  'dk',
  'wizards of the coast',
]

const fold = (text) =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9&]+/g, ' ')
    .trim()

// Comprueba si un título es de D&D: por palabras clave o porque contiene el título de una novela o
// serie del catálogo (de 10 caracteres o más, para no casar con títulos cortos y genéricos)
export function dndTitleMatcher(catalogTitles = []) {
  const titles = unique(catalogTitles.map(fold).filter((t) => t.length >= 10))
  return (title) => {
    if (DND_TEXT.test(title)) return true
    const folded = fold(title)
    return titles.some((t) => folded.includes(t))
  }
}

export function gbooksVolumes(json, isDnd) {
  return (json.items ?? []).flatMap((volume) => {
    const info = volume.volumeInfo ?? {}
    const title = [info.title, info.subtitle].filter(Boolean).join(': ')
    const publisher = fold(info.publisher ?? '')
    if (!GBOOKS_PUBLISHERS.some((p) => publisher === p || publisher.startsWith(`${p} `))) return []
    if (!isDnd(title)) return []
    const isbn = (info.industryIdentifiers ?? []).find((i) => i.type === 'ISBN_13')?.identifier
    return [
      {
        fuente: 'gbooks',
        id: volume.id,
        titulo: `${title} (${info.publisher})`,
        url:
          info.canonicalVolumeLink ??
          info.infoLink ??
          `https://books.google.com/books?id=${volume.id}`,
        fecha: info.publishedDate,
        codigos: isbn ? [isbn] : [],
      },
    ]
  })
}

export async function loadGbooks({ fetchImpl, apiKey, catalogTitles } = {}) {
  if (!apiKey) return { skipped: 'falta GOOGLE_BOOKS_API_KEY' }
  const isDnd = dndTitleMatcher(catalogTitles)
  const items = new Map()
  for (const q of GBOOKS_QUERIES) {
    const params = new URLSearchParams({
      q,
      orderBy: 'newest',
      maxResults: '40',
      printType: 'books',
      key: apiKey,
    })
    const json = JSON.parse(await fetchText(`${GBOOKS}?${params}`, fetchImpl))
    for (const item of gbooksVolumes(json, isDnd)) items.set(item.id, item)
  }
  return [...items.values()]
}
