// Importa a Umami el informe «Producto vinculado» de Amazon Afiliados de un mes, descargado a
// mano en CSV: un evento «venta» por producto con comisión, con su ficha si el ASIN está en algún
// enlace de Amazon del catálogo. No repite lo ya importado de ese mes. Corre en local: el CSV
// tiene datos de ventas y no se sube nunca al repositorio.
//
// Uso: node scripts/import-amazon-sales.mjs <informe.csv> --month AAAA-MM [--dry-run]
// Variables: UMAMI_URL, UMAMI_WEBSITE_ID, UMAMI_USERNAME y UMAMI_PASSWORD.
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { saleEvent, salesToImport } from './affiliate-sales.mjs'
import { amazonReturns, amazonRows, amazonSales, asinsIn, catalogItem } from './amazon-sales.mjs'
import { importedTransactions } from './import-affiliate-sales.mjs'
import { createUmamiClient } from './umami-client.mjs'

// Relativo a la raíz del proyecto, como el resto de scripts (`just` corre desde ahí)
const DATA = 'data/'

async function jsonFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => join(entry.parentPath, entry.name))
    .sort()
}

// ASIN → { seccion, ficha } a partir de los enlaces de Amazon de todas las fichas. Si un ASIN
// está en varias, se queda la primera por ruta
export async function asinIndex(dataDir = DATA) {
  const dndEditions = new Set()
  for (const file of await jsonFiles(join(dataDir, 'rol/systems'))) {
    const system = JSON.parse(await readFile(file, 'utf8'))
    if (system.official && !system.official_catalog) dndEditions.add(system.slug)
  }
  const index = new Map()
  for (const file of await jsonFiles(dataDir)) {
    const text = await readFile(file, 'utf8')
    const asins = asinsIn(text)
    if (!asins.length) continue
    const item = catalogItem(file.slice(dataDir.length), JSON.parse(text), dndEditions)
    if (!item) continue
    for (const asin of asins) if (!index.has(asin)) index.set(asin, item)
  }
  return index
}

// Límites del mes en milisegundos (en UTC, con margen de un día a cada lado: las ventas van con
// fecha del último día a mediodía)
function monthRange(month) {
  const [year, index] = month.split('-').map(Number)
  const day = 24 * 60 * 60 * 1000
  return {
    from: new Date(Date.UTC(year, index - 1, 1) - day),
    to: new Date(Date.UTC(year, index, 1) + day),
  }
}

export async function runAmazonImport({ env, csv, month, dryRun, fetchImpl = fetch }) {
  const rows = amazonRows(csv)
  const sales = amazonSales(rows, await asinIndex(), month)
  const umami = createUmamiClient({ url: env.UMAMI_URL, website: env.UMAMI_WEBSITE_ID, fetchImpl })
  await umami.login(env.UMAMI_USERNAME, env.UMAMI_PASSWORD)
  const pending = salesToImport(sales, await importedTransactions(umami, monthRange(month)))
  const events = pending.map((sale) => saleEvent(sale, env.UMAMI_WEBSITE_ID))
  if (!dryRun && events.length) await umami.sendBatch(events)
  return { sales, events, returns: amazonReturns(rows) }
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const monthIndex = args.indexOf('--month')
  const month = monthIndex >= 0 ? args[monthIndex + 1] : undefined
  const file = args.find((arg, i) => !arg.startsWith('--') && i !== monthIndex + 1)
  const fail = (message) => {
    console.log(`✗ ${message}`)
    process.exit(1)
  }
  if (process.env.GITHUB_ACTIONS === 'true') fail('esta importación solo corre en local')
  if (!file || !month)
    fail('uso: import-amazon-sales.mjs <informe.csv> --month AAAA-MM [--dry-run]')
  const required = ['UMAMI_URL', 'UMAMI_WEBSITE_ID', 'UMAMI_USERNAME', 'UMAMI_PASSWORD']
  const missing = required.filter((name) => !process.env[name])
  if (missing.length) fail(`faltan variables: ${missing.join(', ')}`)

  try {
    const csv = await readFile(file, 'utf8')
    const { sales, events, returns } = await runAmazonImport({
      env: process.env,
      csv,
      month,
      dryRun,
    })
    console.log(`Productos con comisión: ${sales.length}. Ventas nuevas: ${events.length}`)
    for (const { payload } of events) console.log(JSON.stringify(payload))
    if (dryRun) console.log('Modo de prueba: no se ha enviado nada')
    else
      console.log(events.length ? 'Enviadas a Umami' : 'Nada nuevo que enviar: ya estaba importado')
    for (const { fecha, asin, devolucion } of returns) {
      console.log(
        `⚠ Devolución el ${fecha} (${asin}): −${devolucion.toFixed(2)} €. No se resta de este mes; corrige a mano la venta original en Umami (README)`
      )
    }
  } catch (error) {
    fail(error.message)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
