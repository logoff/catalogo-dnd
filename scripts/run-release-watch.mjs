// Vigilancia diaria de novedades oficiales de D&D: lee las fuentes de `release-watch-sources.mjs`,
// cruza cada elemento con `data/`, lo compara con la pasada anterior y, si hay algo nuevo, lo
// envía al chat privado de Telegram del informe de Umami. El repositorio es público: el aviso
// nunca se escribe en el registro de Actions.
//
// Uso: node scripts/run-release-watch.mjs [--dry-run] [--state <fichero>]
//   --dry-run  imprime el aviso y no envía nada ni guarda el estado; sin estado anterior, cuenta
//              todo lo que no está en el catálogo
//   --state    fichero JSON con el estado de la pasada anterior (por defecto
//              .cache/release-watch.json, que en Actions guarda y recupera la caché)
// Variables: TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID (salvo con --dry-run) y, opcional,
// GOOGLE_BOOKS_API_KEY.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  SOURCE_LABELS,
  catalogIndex,
  crossItem,
  formatAlert,
  itemsToReport,
  stateOf,
} from './release-watch.mjs'
import { loadDdb, loadGbooks, loadJmr, loadPlaneta, loadWpn } from './release-watch-sources.mjs'

const DATA = 'data'
const DEFAULT_STATE = '.cache/release-watch.json'

async function jsonFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((file) => !file.includes(`${dir}/schemas/`))
    .sort()
}

// Ficheros de `data/` para el índice y títulos de novelas y series (para filtrar Google Books)
export async function loadCatalog(dataDir = DATA) {
  const files = []
  const titles = []
  for (const ruta of await jsonFiles(dataDir)) {
    const texto = await readFile(ruta, 'utf8')
    const json = JSON.parse(texto)
    files.push({ ruta, json, texto })
    if (ruta.includes(`${dataDir}/novels/`)) {
      const collect = (node) => {
        if (Array.isArray(node)) return node.forEach(collect)
        if (!node || typeof node !== 'object') return
        for (const key of ['title', 'name', 'title_es', 'name_es']) {
          if (typeof node[key] === 'string') titles.push(node[key])
        }
        Object.values(node).forEach((value) => typeof value === 'object' && collect(value))
      }
      collect(json)
    }
  }
  return { index: catalogIndex(files), titles }
}

async function readState(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch {
    return undefined
  }
}

// Recorre las fuentes, cada una aislada: si una falla, se apunta y se sigue con las demás
export async function runWatch({ env, previous, catalog, fetchImpl, log = console.log }) {
  const sources = {
    wpn: () => loadWpn({ fetchImpl, known: previous ?? {} }),
    ddb: () => loadDdb({ fetchImpl }),
    jmr: () => loadJmr({ fetchImpl }),
    planeta: () => loadPlaneta({ fetchImpl, known: previous ?? {} }),
    gbooks: () =>
      loadGbooks({ fetchImpl, apiKey: env.GOOGLE_BOOKS_API_KEY, catalogTitles: catalog.titles }),
  }
  const items = []
  const failed = []
  for (const [name, load] of Object.entries(sources)) {
    try {
      const result = await load()
      if (!Array.isArray(result)) {
        log(`${SOURCE_LABELS[name]}: se salta (${result.skipped})`)
        continue
      }
      log(`${SOURCE_LABELS[name]}: ${result.length} elementos`)
      items.push(...result)
    } catch (error) {
      log(`${SOURCE_LABELS[name]}: ha fallado (${error.message})`)
      failed.push(name)
    }
  }
  const relevant = items.filter((item) => item.dnd !== false)
  const crossed = relevant.map((item) => crossItem(item, catalog.index))
  const report = itemsToReport(crossed, previous)
  return {
    items,
    failed,
    report,
    state: stateOf(items, previous),
    // Sin estado anterior solo se guarda; las fuentes caídas se avisan siempre
    alert: previous ? formatAlert(report, failed) : failed.length ? formatAlert([], failed) : null,
    allFailed: failed.length > 0 && items.length === 0,
  }
}

async function sendTelegram(text, env) {
  const response = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(30_000),
    }
  )
  if (!response.ok) {
    response.body?.cancel()
    throw new Error(`Telegram respondió ${response.status}`)
  }
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const stateIndex = args.indexOf('--state')
  const statePath = stateIndex >= 0 ? args[stateIndex + 1] : DEFAULT_STATE
  const env = process.env
  const fail = (message) => {
    console.log(`✗ ${message}`)
    process.exit(1)
  }
  if (!dryRun && (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID)) {
    fail('faltan TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID (o usa --dry-run)')
  }

  const saved = await readState(statePath)
  const previous = saved ?? (dryRun ? {} : undefined)
  if (!saved) {
    console.log(
      dryRun
        ? 'Sin estado anterior: se cuenta todo lo que no está en el catálogo'
        : 'Sin estado anterior: esta pasada solo guarda el estado'
    )
  }
  const catalog = await loadCatalog()
  const result = await runWatch({ env, previous, catalog })
  console.log(`Por revisar: ${result.report.length}`)

  if (dryRun) {
    // En local, el aviso completo y sin tope de elementos
    const full = formatAlert(result.report, result.failed, Infinity)
    console.log(full ?? 'Nada nuevo que avisar')
    return
  }
  // El estado se guarda después de enviar: si Telegram falla, mañana se vuelve a avisar
  if (result.alert) {
    await sendTelegram(result.alert, env).catch((error) => fail(error.message))
    console.log('Aviso enviado')
  } else {
    console.log('Nada nuevo que avisar')
  }
  await mkdir(dirname(statePath), { recursive: true })
  await writeFile(statePath, JSON.stringify(result.state))
  if (result.allFailed) fail('han fallado todas las fuentes')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
