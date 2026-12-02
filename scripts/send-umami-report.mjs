// Informe mensual de Umami: consulta la API del Umami propio y envía un resumen del mes anterior
// a un chat privado de Telegram. El repositorio es público y los registros de Actions también,
// así que en Actions nunca se escriben los datos en la salida: solo si se ha enviado o no.
//
// Variables: UMAMI_URL, UMAMI_WEBSITE_ID, UMAMI_USERNAME, UMAMI_PASSWORD, TELEGRAM_BOT_TOKEN y
// TELEGRAM_CHAT_ID; para las comisiones, las mismas de las redes que `import-affiliate-sales.mjs`
// (sin ellas, el informe sale sin esa parte). Opciones: --month AAAA-MM para otro mes y --dry-run para ver el mensaje en
// la terminal sin enviarlo (no se permite en Actions).
import { fetchAdtraction, fetchAwin } from './affiliate-networks.mjs'
import { normalizeAdtraction, normalizeAwin, storeIndex } from './affiliate-sales.mjs'
import {
  LEGACY_SECTIONS,
  commissionSummary,
  attributionRows,
  TIME_ZONE,
  clicksBySection,
  formatReport,
  reportPeriod,
  salesCount,
  statValue,
  topRows,
} from './umami-report.mjs'

const inActions = process.env.GITHUB_ACTIONS === 'true'
const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const monthIndex = args.indexOf('--month')
const month = monthIndex >= 0 ? args[monthIndex + 1] : undefined

function fail(message) {
  console.log(inActions ? `::error::${message}` : `✗ ${message}`)
  process.exit(1)
}

if (dryRun && inActions) fail('--dry-run no se permite en Actions: los registros son públicos')

const required = ['UMAMI_URL', 'UMAMI_WEBSITE_ID', 'UMAMI_USERNAME', 'UMAMI_PASSWORD']
if (!dryRun) required.push('TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID')
const missing = required.filter((name) => !process.env[name])
if (missing.length) fail(`faltan variables: ${missing.join(', ')}`)

const base = process.env.UMAMI_URL.replace(/\/$/, '')
const website = process.env.UMAMI_WEBSITE_ID

// Los mensajes de error solo llevan la ruta y el código, nunca la respuesta ni la consulta
async function request(path, options = {}) {
  const response = await fetch(`${base}/api${path}`, {
    ...options,
    headers: { Accept: 'application/json', ...options.headers },
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok) {
    response.body?.cancel()
    const error = new Error(`Umami respondió ${response.status} en ${path.split('?')[0]}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

const { token } = await request('/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: process.env.UMAMI_USERNAME,
    password: process.env.UMAMI_PASSWORD,
  }),
}).catch((error) => fail(`no se ha podido iniciar sesión en Umami: ${error.message}`))

const auth = { Authorization: `Bearer ${token}` }
const get = (path, range, params = {}) =>
  request(
    `/websites/${website}${path}?${new URLSearchParams({
      startAt: String(range.startAt),
      endAt: String(range.endAt),
      timezone: TIME_ZONE,
      ...params,
    })}`,
    { headers: auth }
  )

// Umami 2 antiguo llamaba «url» a las rutas; los nuevos, «path»
async function pageMetrics(range) {
  try {
    return await get('/metrics', range, { type: 'path', limit: '50' })
  } catch (error) {
    if (error.status !== 400) throw error
    return get('/metrics', range, { type: 'url', limit: '50' })
  }
}

const eventValues = (range, propertyName, eventName = 'comprar') =>
  get('/event-data/values', range, { eventName, propertyName })

// Valores de /event-data/values como filas { x, y } de /metrics
const asMetrics = (values) => values.map(({ value, total }) => ({ x: value, y: total }))

// Atribución al primer clic de quienes pulsan «comprar»: de qué campaña o web llegaron. Si
// Umami no la da (versión antigua o permisos), el informe sale sin ese bloque.
async function purchaseAttribution(range) {
  try {
    const data = await get('/attribution', range, {
      model: 'first-click',
      type: 'event',
      step: 'comprar',
    })
    return {
      visitors: statValue(data.total?.visitors),
      utmSource: attributionRows(data.utm_source),
      referrer: attributionRows(data.referrer),
    }
  } catch {
    return undefined
  }
}

// Comisiones del mes según las redes, y el total de ingresos que tiene Umami. Una red sin
// credenciales o que falla se queda fuera sin romper el informe
async function monthCommissions(range) {
  const env = process.env
  const stores = storeIndex(env)
  const period = { from: new Date(range.startAt), to: new Date(range.endAt + 1) }
  const awinPublisher = env.AFFILIATE_AWIN_PUBLISHER ?? env.VITE_AFFILIATE_AWIN_PUBLISHER
  const networks = [
    env.ADTRACTION_API_TOKEN && {
      name: 'Adtraction',
      load: () => fetchAdtraction({ token: env.ADTRACTION_API_TOKEN, ...period }),
      normalize: normalizeAdtraction,
    },
    env.AWIN_API_TOKEN &&
      awinPublisher && {
        name: 'Awin',
        load: () => fetchAwin({ token: env.AWIN_API_TOKEN, publisher: awinPublisher, ...period }),
        normalize: normalizeAwin,
      },
  ].filter(Boolean)
  const sales = []
  const failed = []
  for (const { name, load, normalize } of networks) {
    try {
      sales.push(...(await load()).map((t) => normalize(t, stores)))
    } catch {
      failed.push(name)
    }
  }
  const units = await get('/event-data/values', range, { event: 'venta', propertyName: 'unidades' })
    .then((values) => (Array.isArray(values) ? values : []))
    .catch(() => [])
  const umamiRevenue = await get('/revenue/stats', range, { currency: 'EUR' })
    .then((data) => ({
      sum: Number(data.sum) || 0,
      count: salesCount(Number(data.count) || 0, units),
    }))
    .catch(() => undefined)
  return {
    summary: networks.length > failed.length ? commissionSummary(sales, range) : undefined,
    failed,
    umamiRevenue,
  }
}

const period = reportPeriod(new Date(), month)
const { current, previous } = period

let report
try {
  const properties = ['seccion', ...new Set(LEGACY_SECTIONS.map((s) => s.property))]
  const [
    stats,
    previousStats,
    pages,
    referrers,
    events,
    stores,
    menu,
    attribution,
    commissions,
    ...values
  ] = await Promise.all([
    get('/stats', current),
    get('/stats', previous),
    pageMetrics(current),
    get('/metrics', current, { type: 'referrer', limit: '50' }),
    get('/metrics', current, { type: 'event', limit: '50' }),
    eventValues(current, 'tienda'),
    eventValues(current, 'seccion', 'menu'),
    purchaseAttribution(current),
    monthCommissions(current),
    ...properties.map((property) => eventValues(current, property)),
  ])
  report = formatReport({
    period,
    stats,
    previousStats,
    pages: topRows(pages),
    referrers: topRows(referrers),
    events,
    stores: topRows(asMetrics(stores)),
    // Todos los enlaces del menú, también los que no pasan de la decena
    menu: topRows(asMetrics(menu), undefined, Infinity),
    sections: clicksBySection(Object.fromEntries(properties.map((p, i) => [p, values[i]]))),
    attribution,
    commissions,
  })
} catch (error) {
  fail(`no se ha podido preparar el informe: ${error.message}`)
}

if (dryRun) {
  console.log(report)
  process.exit(0)
}

const telegram = await fetch(
  `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: report,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(30_000),
  }
).catch((error) => fail(`no se ha podido contactar con Telegram: ${error.name}`))

if (!telegram.ok) {
  telegram.body?.cancel()
  fail(`Telegram respondió ${telegram.status}`)
}
console.log(`Informe de ${period.label} enviado`)
