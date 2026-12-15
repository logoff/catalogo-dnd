// Lógica pura de la vigilancia diaria de novedades (`run-release-watch.mjs`): índice de códigos,
// enlaces y fechas del catálogo, cruce de cada elemento de una fuente con él, comparación con la
// pasada anterior y texto del aviso de Telegram.
//
// Un elemento es { fuente, id, titulo, url, fecha?, acceso?, codigos?: [] }: `id` es estable dentro
// de su fuente, `fecha` es la de salida (AAAA, AAAA-MM o AAAA-MM-DD), `acceso` la de acceso
// anticipado en tiendas y `codigos` sus ISBN, EAN, UPC o SKU.

export const MARCAS = { nueva: 'no está', fecha: 'fecha distinta', conocida: 'ya lo tenemos' }

// Fuentes de noticias: no se cruzan con el catálogo
export const NEWS_SOURCES = new Set(['ddb'])

export const SOURCE_LABELS = {
  wpn: 'WPN',
  ddb: 'D&D Beyond',
  jmr: 'Juegos de la Mesa Redonda',
  planeta: 'Minotauro (Planeta)',
  gbooks: 'Google Books',
}

// Código comparable: solo cifras y letras, en mayúsculas, sin ceros a la izquierda (un UPC de 12
// cifras y su EAN de 13 con un 0 delante son el mismo) ni, en los SKU de Wizards, los ceros del
// final (la WPN da «D60330000» y la ficha «D6033000»)
export function normalizeCode(code) {
  const clean = String(code)
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
  if (/^\d+$/.test(clean)) return clean.replace(/^0+/, '')
  return clean.replace(/0+$/, '')
}

// Una URL sin protocolo, `www.`, consulta ni barra final, para comparar enlaces
export function normalizeUrl(url) {
  return String(url)
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[?#].*$/, '')
    .replace(/\/+$/, '')
}

const CODE_KEYS = ['isbn13', 'ean', 'item_code']
const URL_PATTERN = /^https?:\/\//

// Índice del catálogo a partir de los JSON de `data/` ({ ruta, json }): para cada código y cada
// enlace, la ficha y la fecha de la edición que lo lleva. Además, todos los números de 13 cifras
// que aparezcan en algún sitio, por si un código está fuera de los campos habituales
export function catalogIndex(files) {
  const codes = new Map()
  const urls = new Map()
  const loose = new Set()
  const add = (map, key, entry) => {
    if (key && !map.has(key)) map.set(key, entry)
  }
  const walk = (node, file) => {
    if (Array.isArray(node)) return node.forEach((child) => walk(child, file))
    if (!node || typeof node !== 'object') return
    const entry = { file, fecha: typeof node.date === 'string' ? node.date : undefined }
    for (const key of CODE_KEYS) {
      if (node[key] !== undefined && node[key] !== null) {
        add(codes, normalizeCode(node[key]), entry)
      }
    }
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === 'string' && URL_PATTERN.test(value)) {
        add(urls, normalizeUrl(value), entry)
      } else if (key === 'purchase_links' && Array.isArray(value)) {
        for (const link of value) if (link?.url) add(urls, normalizeUrl(link.url), entry)
      } else if (typeof value === 'object') {
        walk(value, file)
      }
    }
  }
  for (const { ruta, json, texto } of files) {
    walk(json, ruta)
    for (const match of (texto ?? JSON.stringify(json)).matchAll(/\b\d{13}\b/g)) {
      loose.add(normalizeCode(match[0]))
    }
  }
  return { codes, urls, loose }
}

// ¿Dos fechas dicen cosas distintas? Se comparan con la precisión de la menos precisa
export function datesDiffer(a, b) {
  if (!a || !b) return false
  const length = Math.min(a.length, b.length)
  return a.slice(0, length) !== b.slice(0, length)
}

// Marca de un elemento según el catálogo: «ya lo tenemos» si algún código o su enlace está en
// una ficha (o «fecha distinta» si esa ficha tiene otra fecha), y «no está» si no. Las noticias
// no se marcan
export function crossItem(item, index) {
  if (NEWS_SOURCES.has(item.fuente)) return { ...item }
  const matches = [
    ...(item.codigos ?? []).map((code) => index.codes.get(normalizeCode(code))),
    item.url && index.urls.get(normalizeUrl(item.url)),
  ].filter(Boolean)
  const looseMatch = (item.codigos ?? []).some((code) => index.loose.has(normalizeCode(code)))
  if (!matches.length && !looseMatch) return { ...item, marca: MARCAS.nueva }
  const dated = matches.find((match) => match.fecha)
  if (item.fecha && dated && datesDiffer(item.fecha, dated.fecha)) {
    return { ...item, marca: MARCAS.fecha, fechaCatalogo: dated.fecha, ficha: dated.file }
  }
  return { ...item, marca: MARCAS.conocida, ficha: matches[0]?.file }
}

const key = (item) => `${item.fuente}:${item.id}`

// Estado que se guarda para la pasada siguiente: lo justo para saber qué es nuevo, qué fecha
// tenía cada elemento y qué fichas ya se han leído (para no volver a pedirlas)
export function stateOf(items, previous = {}) {
  const state = { ...previous }
  for (const item of items) {
    state[key(item)] = {
      titulo: item.titulo,
      url: item.url,
      fecha: item.fecha ?? null,
      codigos: item.codigos ?? [],
      ...(item.dnd === false && { dnd: false }),
    }
  }
  return state
}

// Google Books no devuelve siempre los mismos resultados: cada día asoman libros antiguos que
// no había dado antes, y la WPN lista en su sitemap todo su catálogo, también lo de hace años.
// De esas fuentes solo se cuentan las novedades: con fecha de los últimos RECENT_DAYS días o futura
export const RECENT_SOURCES = new Set(['gbooks', 'wpn'])
export const RECENT_DAYS = 90

export function isRecent(item, today) {
  if (!RECENT_SOURCES.has(item.fuente)) return true
  if (!item.fecha) return false
  const cutoff = new Date(today.getTime() - RECENT_DAYS * 24 * 60 * 60 * 1000)
  const date = cutoff.toISOString().slice(0, 10)
  // Una fecha solo de año o de mes cuenta si su periodo llega a la fecha de corte
  return item.fecha >= date.slice(0, item.fecha.length)
}

// Elementos que contar: nuevos desde la pasada anterior o con la fecha cambiada, sin los que ya
// tenemos ni los antiguos de Google Books. Sin estado anterior (primera pasada o estado perdido)
// no se cuenta nada
export function itemsToReport(items, previous, today = new Date()) {
  if (!previous) return []
  return items.filter((item) => {
    if (item.marca === MARCAS.conocida || !isRecent(item, today)) return false
    const before = previous[key(item)]
    if (!before) return true
    return Boolean(item.fecha && before.fecha && item.fecha !== before.fecha)
  })
}

// Escapa para el HTML de Telegram, también dentro de atributos (los enlaces)
export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export const MAX_ITEMS = 30

function itemLine(item) {
  const title = `<a href="${escapeHtml(item.url)}">${escapeHtml(item.titulo)}</a>`
  const details = []
  if (item.marca === MARCAS.fecha) {
    details.push(`fecha distinta: ${item.fecha} (catálogo: ${item.fechaCatalogo})`)
  } else {
    if (item.marca) details.push(item.marca)
    if (item.fecha) details.push(item.fecha)
  }
  if (item.acceso) details.push(`tiendas: ${item.acceso}`)
  if (item.marca === MARCAS.nueva && item.codigos?.length) details.push(item.codigos.join(', '))
  return `• ${title}${details.length ? ` · ${escapeHtml(details.join(' · '))}` : ''}`
}

// Texto del aviso en el HTML de Telegram, agrupado por fuente y con como mucho MAX_ITEMS
// elementos. Las fuentes que han fallado van al final. Sin nada que contar, null
export function formatAlert(items, failed = [], max = MAX_ITEMS) {
  if (!items.length && !failed.length) return null
  const lines = ['<b>Novedades de D&amp;D por revisar</b>']
  const shown = items.slice(0, max)
  for (const source of Object.keys(SOURCE_LABELS)) {
    const group = shown.filter((item) => item.fuente === source)
    if (!group.length) continue
    lines.push('', `<b>${escapeHtml(SOURCE_LABELS[source])}</b>`, ...group.map(itemLine))
  }
  if (items.length > shown.length) lines.push('', `y ${items.length - shown.length} más`)
  if (failed.length) {
    lines.push('', `Sin datos de ${failed.map((s) => SOURCE_LABELS[s] ?? s).join(', ')}`)
  }
  return lines.join('\n')
}
