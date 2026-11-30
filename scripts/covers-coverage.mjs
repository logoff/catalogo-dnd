// Informe de cobertura de portadas: lista, por sección, las fichas sin portada que no están en
// data/cover-exceptions.json, y las excepciones que ya sobran. Lógica en covers.mjs.
//
//   node scripts/covers-coverage.mjs [--json]
import { readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { coverChecks, coverReport, loadCoverData } from './covers.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const exceptions = JSON.parse(readFileSync(join(ROOT, 'data', 'cover-exceptions.json'), 'utf-8'))
const report = coverReport(coverChecks(loadCoverData(ROOT)), exceptions)

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2))
} else {
  for (const { section, total, covered, excepted, missing, stale } of report) {
    console.log(
      `${section}: ${covered}/${total} con portada, ${excepted} excepciones, ${missing.length} sin revisar`
    )
    for (const id of missing) console.log(`  - ${id}`)
    for (const id of stale) console.log(`  · excepción que sobra: ${id}`)
  }
}
