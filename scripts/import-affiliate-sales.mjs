// Importa a Umami las ventas aprobadas de Adtraction y Awin de los últimos 120 días como eventos
// «venta» con la comisión como ingreso. No repite las ya importadas: antes de enviar lee en Umami
// los identificadores de transacción del evento en el mismo periodo.
//
// El repositorio y los registros de Actions son públicos: en Actions solo se dice si ha terminado
// bien o qué ha fallado, sin importes ni número de ventas. Con --dry-run (solo en local) muestra
// lo que enviaría, sin enviar nada.
//
// Variables: UMAMI_URL, UMAMI_WEBSITE_ID, UMAMI_USERNAME y UMAMI_PASSWORD (usuario de solo
// lectura); ADTRACTION_API_TOKEN; AWIN_API_TOKEN y AFFILIATE_AWIN_PUBLISHER; y los IDs de
// programa de cada tienda (AFFILIATE_*_PROGRAM, o con prefijo VITE_ en el `.env` local).
import { pathToFileURL } from 'node:url'
import { fetchAdtraction, fetchAwin } from './affiliate-networks.mjs'
import {
  IMPORT_DAYS,
  SALE_EVENT,
  normalizeAdtraction,
  normalizeAwin,
  saleEvent,
  salesToImport,
  storeIndex,
} from './affiliate-sales.mjs'
import { createUmamiClient } from './umami-client.mjs'

const DAY = 24 * 60 * 60 * 1000
// Umami devuelve como mucho 100 valores por consulta: se pide por tramos y, si uno llega al
// límite, se para antes de enviar nada para no duplicar ventas
const VALUES_WINDOW_DAYS = 30
export const VALUES_LIMIT = 100
const BATCH_SIZE = 50

export function importPeriod(now) {
  return { from: new Date(now.getTime() - IMPORT_DAYS * DAY), to: now }
}

// Identificadores de transacción ya importados en el periodo
export async function importedTransactions(umami, { from, to }) {
  const ids = []
  for (let start = from.getTime(); start < to.getTime(); start += VALUES_WINDOW_DAYS * DAY) {
    const range = {
      startAt: start,
      endAt: Math.min(start + VALUES_WINDOW_DAYS * DAY, to.getTime()),
    }
    const values = await umami.get('/event-data/values', range, {
      event: SALE_EVENT,
      propertyName: 'transaccion',
    })
    if (!Array.isArray(values)) throw new Error('Umami devolvió una forma inesperada')
    if (values.length >= VALUES_LIMIT)
      throw new Error('Umami ha llegado al límite de valores: hay que acortar los tramos')
    ids.push(...values.map(({ value }) => String(value)))
  }
  return ids
}

// Descarga las transacciones de cada red con credenciales. Una red sin token se salta con aviso
export async function networkSales(env, period, fetchImpl) {
  const stores = storeIndex(env)
  const sales = []
  const skipped = []
  if (env.ADTRACTION_API_TOKEN) {
    const transactions = await fetchAdtraction({
      token: env.ADTRACTION_API_TOKEN,
      ...period,
      fetchImpl,
    })
    sales.push(...transactions.map((t) => normalizeAdtraction(t, stores)))
  } else skipped.push('Adtraction')
  const awinPublisher = env.AFFILIATE_AWIN_PUBLISHER ?? env.VITE_AFFILIATE_AWIN_PUBLISHER
  if (env.AWIN_API_TOKEN && awinPublisher) {
    const transactions = await fetchAwin({
      token: env.AWIN_API_TOKEN,
      publisher: awinPublisher,
      ...period,
      fetchImpl,
    })
    sales.push(...transactions.map((t) => normalizeAwin(t, stores)))
  } else skipped.push('Awin')
  return { sales, skipped }
}

export async function runImport({ env, now = new Date(), dryRun = false, fetchImpl = fetch }) {
  const umami = createUmamiClient({ url: env.UMAMI_URL, website: env.UMAMI_WEBSITE_ID, fetchImpl })
  await umami.login(env.UMAMI_USERNAME, env.UMAMI_PASSWORD)
  const period = importPeriod(now)
  const { sales, skipped } = await networkSales(env, period, fetchImpl)
  const pending = salesToImport(sales, await importedTransactions(umami, period))
  const events = pending.map((sale) => saleEvent(sale, env.UMAMI_WEBSITE_ID))
  if (!dryRun) {
    for (let i = 0; i < events.length; i += BATCH_SIZE) {
      await umami.sendBatch(events.slice(i, i + BATCH_SIZE))
    }
  }
  return { sales, events, skipped }
}

async function main() {
  const inActions = process.env.GITHUB_ACTIONS === 'true'
  const dryRun = process.argv.includes('--dry-run')
  const fail = (message) => {
    console.log(inActions ? `::error::${message}` : `✗ ${message}`)
    process.exit(1)
  }
  if (dryRun && inActions) fail('--dry-run no se permite en Actions: los registros son públicos')
  const required = ['UMAMI_URL', 'UMAMI_WEBSITE_ID', 'UMAMI_USERNAME', 'UMAMI_PASSWORD']
  const missing = required.filter((name) => !process.env[name])
  if (missing.length) fail(`faltan variables: ${missing.join(', ')}`)

  let result
  try {
    result = await runImport({ env: process.env, dryRun })
  } catch (error) {
    fail(`no se han podido importar las ventas: ${error.message}`)
  }
  for (const network of result.skipped) {
    const message = `${network} sin credenciales: se salta`
    console.log(inActions ? `::warning::${message}` : `! ${message}`)
  }
  if (dryRun) {
    console.log(`Transacciones leídas: ${result.sales.length}. Ventas nuevas que se enviarían:`)
    for (const { payload } of result.events) console.log(JSON.stringify(payload))
    return
  }
  console.log('Importación de ventas terminada')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
