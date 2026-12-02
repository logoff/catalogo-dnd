// Lógica pura del informe mensual de Umami: el periodo, la clasificación de los clics por
// sección y el texto del mensaje de Telegram. La consulta a Umami y el envío están en
// send-umami-report.mjs.

import { ESTADOS, NETWORK_STORES, timestamp } from './affiliate-sales.mjs'

export const TIME_ZONE = 'Europe/Madrid'
export const TOP = 10

const MONTHS = [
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

// Desfase en milisegundos de la zona horaria respecto a UTC en un instante dado
function offsetAt(instant, timeZone) {
  const name = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' })
    .formatToParts(instant)
    .find((part) => part.type === 'timeZoneName').value
  const match = name.match(/GMT([+-])(\d{2}):(\d{2})/)
  if (!match) return 0
  const minutes = Number(match[2]) * 60 + Number(match[3])
  return (match[1] === '-' ? -1 : 1) * minutes * 60_000
}

// Medianoche del día 1 de un mes en la zona horaria, en milisegundos UTC
function monthStart(year, month, timeZone) {
  const utc = Date.UTC(year, month, 1)
  return utc - offsetAt(new Date(utc), timeZone)
}

// Mes natural anterior al instante dado (o el indicado como AAAA-MM), con sus límites en
// milisegundos para la API de Umami (endAt incluido, por eso se resta 1) y el del mes anterior
// para comparar
export function reportPeriod(now = new Date(), month, timeZone = TIME_ZONE) {
  let year, index
  if (month) {
    const match = month.match(/^(\d{4})-(\d{2})$/)
    if (!match || Number(match[2]) < 1 || Number(match[2]) > 12) {
      throw new Error(`mes no válido: ${month} (se espera AAAA-MM)`)
    }
    year = Number(match[1])
    index = Number(match[2]) - 1
  } else {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
    }).formatToParts(now)
    year = Number(parts.find((p) => p.type === 'year').value)
    index = Number(parts.find((p) => p.type === 'month').value) - 2
    if (index < 0) {
      index = 11
      year -= 1
    }
  }
  const range = (y, m) => {
    const startAt = monthStart(y, m, timeZone)
    const next = m === 11 ? monthStart(y + 1, 0, timeZone) : monthStart(y, m + 1, timeZone)
    return { startAt, endAt: next - 1 }
  }
  const previous = index === 0 ? [year - 1, 11] : [year, index - 1]
  return {
    label: `${MONTHS[index]} de ${year}`,
    current: range(year, index),
    previous: range(...previous),
  }
}

// Secciones del sitio según el dato «seccion» del evento «comprar» (desde diciembre de 2026)
export const SECTION_LABELS = {
  libros: 'Libros 5E',
  videojuegos: 'Videojuegos',
  merchandising: 'Merchandising',
  novelas: 'Novelas',
  comics: 'Cómics',
  cine: 'Cine y series',
  rol: 'Otros juegos de rol',
  ediciones: 'Ediciones anteriores',
}

// Antes de «seccion», la sección se deducía del dato propio de cada ficha
export const LEGACY_SECTIONS = [
  { property: 'producto', label: 'Libros 5E' },
  { property: 'videojuego', label: 'Videojuegos' },
  { property: 'merchandising', label: 'Merchandising' },
  { property: 'novela', label: 'Novelas' },
  { property: 'comic', label: 'Cómics' },
  { property: 'obra', label: 'Cine y series' },
  { property: 'rol', label: 'Otros juegos de rol' },
  { property: 'rol', label: 'Ediciones anteriores' },
]

// En «rol» el valor es «sistema/libro»; los sistemas de ediciones anteriores empiezan por «dnd-»
function belongsTo(section, value) {
  if (section.property !== 'rol') return true
  const edition = String(value).startsWith('dnd-')
  return section.label === 'Ediciones anteriores' ? edition : !edition
}

const bySize = (rows) => rows.filter(({ total }) => total > 0).sort((a, b) => b.total - a.total)

// Clics por sección a partir de los valores de cada dato ({ seccion: [{ value, total }], … }),
// de más a menos, sin las secciones a cero. Los clics anteriores a «seccion» (sin ese dato) se
// clasifican con el dato propio de cada ficha.
export function clicksBySection(valuesByProperty) {
  const totals = new Map()
  const add = (label, total) => totals.set(label, (totals.get(label) ?? 0) + Number(total))
  for (const { value, total } of valuesByProperty.seccion ?? []) {
    add(SECTION_LABELS[value] ?? value, total)
  }
  const tagged = (valuesByProperty.seccion ?? []).reduce((sum, { total }) => sum + Number(total), 0)
  const legacy = LEGACY_SECTIONS.map((section) => ({
    label: section.label,
    total: (valuesByProperty[section.property] ?? [])
      .filter(({ value }) => belongsTo(section, value))
      .reduce((sum, { total }) => sum + Number(total), 0),
  }))
  // Los clics nuevos llevan «seccion» y también el dato de su ficha: solo se suma lo que sobra
  const untagged = legacy.reduce((sum, { total }) => sum + total, 0) - tagged
  if (untagged > 0) {
    if (tagged === 0) legacy.forEach(({ label, total }) => add(label, total))
    else add('Sin sección', untagged)
  }
  return bySize([...totals].map(([label, total]) => ({ label, total })))
}

// Filas { name, value } de la atribución de Umami a { label, total }, las TOP primeras
export function attributionRows(rows, limit = TOP) {
  return bySize(
    (rows ?? []).map(({ name, value }) => ({ label: name, total: Number(value) }))
  ).slice(0, limit)
}

// Las cifras de /stats vienen como número (Umami 3) o como { value } (Umami 2)
export function statValue(stat) {
  if (stat === undefined || stat === null) return 0
  return Number(typeof stat === 'object' ? stat.value : stat) || 0
}

export function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const number = (n) => new Intl.NumberFormat('es-ES').format(n)

// Variación respecto al mes anterior, o nada si el mes anterior no hay datos
function change(current, previous) {
  if (!previous) return ''
  const percent = Math.round(((current - previous) / previous) * 100)
  return ` (${percent > 0 ? '+' : ''}${percent} %)`
}

function list(title, rows) {
  if (!rows.length) return [`<b>${title}</b>`, 'Sin datos']
  return [
    `<b>${title}</b>`,
    ...rows.map(({ label, total }) => `${number(total)} · ${escapeHtml(label)}`),
  ]
}

// Filas { x, y } de /metrics a { label, total }, las TOP primeras
export function topRows(metrics, empty = '(directo)', limit = TOP) {
  return (metrics ?? [])
    .map(({ x, y }) => ({ label: x || empty, total: Number(y) }))
    .sort((a, b) => b.total - a.total)
    .slice(0, limit)
}

const STORE_LABELS = Object.fromEntries(NETWORK_STORES.map(({ tienda, label }) => [tienda, label]))

function addAmount(totals, currency, value) {
  totals[currency] = Math.round(((totals[currency] ?? 0) + value) * 100) / 100
}

// Comisiones de las ventas del periodo (ya normalizadas con `affiliate-sales.mjs`): totales
// aprobados y pendientes, y lo mismo por tienda y por sección, de más a menos. Las rechazadas no
// cuentan. Los importes van por moneda, aunque casi siempre sea solo EUR.
export function commissionSummary(sales, { startAt, endAt }) {
  const inPeriod = sales.filter((sale) => {
    const at = timestamp(sale.fecha) * 1000
    return sale.estado !== ESTADOS.rechazada && at >= startAt && at <= endAt
  })
  const group = (key, label) => {
    const rows = new Map()
    const weight = new Map()
    for (const sale of inPeriod) {
      const id = key(sale)
      if (!rows.has(id)) rows.set(id, { label: label(id), approved: {}, pending: {} })
      const row = rows.get(id)
      addAmount(
        sale.estado === ESTADOS.aprobada ? row.approved : row.pending,
        sale.moneda,
        sale.comision
      )
      weight.set(id, (weight.get(id) ?? 0) + sale.comision)
    }
    return [...rows].sort(([a], [b]) => weight.get(b) - weight.get(a)).map(([, row]) => row)
  }
  const approved = {}
  const pending = {}
  for (const sale of inPeriod) {
    addAmount(sale.estado === ESTADOS.aprobada ? approved : pending, sale.moneda, sale.comision)
  }
  return {
    count: inPeriod.length,
    approved,
    pending,
    stores: group(
      (sale) => sale.tienda,
      (id) => STORE_LABELS[id] ?? id
    ),
    sections: group(
      (sale) => sale.seccion ?? '',
      (id) => SECTION_LABELS[id] ?? 'Sin ficha'
    ),
  }
}

function money(totals) {
  const entries = Object.entries(totals).filter(([, value]) => value)
  if (!entries.length) return '0 €'
  return (
    entries
      // Con espacio normal en lugar del duro que pone Intl
      .map(([currency, value]) =>
        new Intl.NumberFormat('es-ES', { style: 'currency', currency })
          .format(value)
          .replace(/\s/g, ' ')
      )
      .join(' + ')
  )
}

function commissionRow({ label, approved, pending }) {
  const extra = Object.values(pending).some(Boolean) ? ` (+${money(pending)} pendiente)` : ''
  return `${money(approved)}${extra} · ${escapeHtml(label)}`
}

// Ventas del mes: Umami cuenta un ingreso por evento, pero una venta importada de Amazon puede
// llevar varias unidades (valores de /event-data/values de la propiedad `unidades`, que solo se
// guarda cuando son más de una)
export function salesCount(revenueCount, unitValues = []) {
  const extra = unitValues.reduce(
    (sum, { value, total }) => sum + Math.max(0, Number(value) - 1) * Number(total),
    0
  )
  return revenueCount + (Number.isFinite(extra) ? extra : 0)
}

const sales = (count) => `${number(count)} ${count === 1 ? 'venta' : 'ventas'}`

// Comisiones de Amazon en el mes: Amazon no tiene API, así que salen de Umami (donde solo hay
// ventas importadas) restando lo aprobado de Adtraction y Awin. Solo si las dos redes han
// respondido y Umami ha dado su total; si no, la resta no sería fiable
function amazonCommission({ summary, failed = [], umamiRevenue }) {
  if (!summary || failed.length || !umamiRevenue) return undefined
  return Math.max(0, Math.round((umamiRevenue.sum - (summary.approved.EUR ?? 0)) * 100) / 100)
}

// Bloque de comisiones: Adtraction y Awin (aprobadas y pendientes, con aviso de la red que no
// responde), Amazon y el total de ingresos que tiene Umami, y el desglose de las redes por
// tienda y por sección
function commissionLines(commissions) {
  const { summary, failed = [], umamiRevenue } = commissions
  const lines = []
  if (summary) {
    lines.push(
      `Adtraction y Awin: ${money(summary.approved)} aprobadas · ${money(summary.pending)} pendientes`
    )
  }
  if (failed.length) lines.push(`Sin datos de ${failed.join(' ni ')}`)
  const amazon = amazonCommission(commissions)
  if (amazon !== undefined) {
    lines.push(`Amazon: ${amazon ? money({ EUR: amazon }) : 'sin importar (just import-amazon)'}`)
  }
  if (umamiRevenue?.count) {
    lines.push(
      `Total en Umami: ${money({ EUR: umamiRevenue.sum })} en ${sales(umamiRevenue.count)}`
    )
  }
  if (!lines.length || (!summary && !umamiRevenue?.count)) return []
  const block = ['', '<b>Comisiones del mes</b>', ...lines]
  if (summary?.count) {
    block.push('', '<b>Comisiones por tienda</b>', ...summary.stores.map(commissionRow))
    block.push('', '<b>Comisiones por sección</b>', ...summary.sections.map(commissionRow))
  }
  return block
}

// Visitas de más de una página (visitas menos rebotes): los bots que inflan los visitantes
// entran en una sola página y se van, así que esta cifra se fía más de la gente real
export function engagedVisits(stats) {
  if (stats?.bounces === undefined) return undefined
  return Math.max(0, statValue(stats.visits) - statValue(stats.bounces))
}

function engagedLine(stats, previousStats) {
  const value = engagedVisits(stats)
  if (value === undefined) return []
  const visits = statValue(stats.visits)
  const share = visits
    ? ` · ${(Math.round((value / visits) * 1000) / 10).toLocaleString('es-ES')} %`
    : ''
  return [
    `Visitas de más de una página: ${number(value)}${share}${change(value, engagedVisits(previousStats))}`,
  ]
}

// Visitantes que pulsan algún «comprar» y qué parte son del total
function buyersLine(buyers, visitors) {
  const share = visitors
    ? ` (${(Math.round((buyers / visitors) * 1000) / 10).toLocaleString('es-ES')} %)`
    : ''
  return `Visitantes que pulsan «comprar»: ${number(buyers)}${share}`
}

// Texto del mensaje en el HTML que admite Telegram
export function formatReport({
  period,
  stats,
  previousStats,
  pages,
  referrers,
  events,
  stores,
  sections,
  menu = [],
  // Atribución al primer clic de quienes pulsan «comprar» (o nada si Umami no la da)
  attribution,
  // Comisiones del mes: { summary, failed, umamiRevenue } (o nada si no hay datos)
  commissions,
}) {
  const line = (label, key) => {
    const value = statValue(stats[key])
    return `${label}: ${number(value)}${change(value, statValue(previousStats[key]))}`
  }
  const eventTotal = (name) => Number(events.find(({ x }) => x === name)?.y ?? 0)
  const purchases = eventTotal('comprar')
  const downloads = eventTotal('descargar')
  return [
    `<b>Catálogo D&amp;D · ${period.label}</b>`,
    '',
    line('Visitantes', 'visitors'),
    line('Visitas', 'visits'),
    line('Páginas vistas', 'pageviews'),
    ...engagedLine(stats, previousStats),
    `Clics en «comprar»: ${number(purchases)}`,
    ...(attribution ? [buyersLine(attribution.visitors, statValue(stats.visitors))] : []),
    ...(downloads ? [`Descargas gratuitas: ${number(downloads)}`] : []),
    '',
    ...list('Páginas más vistas', pages),
    '',
    ...list('Procedencia', referrers),
    '',
    ...list('Clics en «comprar» por tienda', stores),
    '',
    ...list('Clics en «comprar» por sección', sections),
    ...(commissions ? commissionLines(commissions) : []),
    ...(attribution
      ? [
          '',
          ...list('Quién pulsa «comprar», por campaña (primer clic)', attribution.utmSource),
          '',
          ...list('Quién pulsa «comprar», por procedencia (primer clic)', attribution.referrer),
        ]
      : []),
    '',
    ...list('Clics en el menú por sección', menu),
  ].join('\n')
}
