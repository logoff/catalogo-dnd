#!/usr/bin/env node
// Lista los huecos de la sección de reglas: temas sin respuesta (propia ni heredada) en cada
// sistema de la sección (ediciones de D&D y otros juegos), perfiles de estilo que faltan y
// conceptos sin término de algún sistema, bloques sin comparación y términos sin nota.
// Uso: just rules-coverage
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { coverageGaps, RULES_OSR_NSR, RULES_SYSTEMS } from '../src/utils/rules.ts'

const root = new URL('..', import.meta.url).pathname
const readJson = (path) => JSON.parse(readFileSync(join(root, path), 'utf-8'))
const readDir = (dir) =>
  readdirSync(join(root, dir))
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJson(join(dir, f)))

const topics = readJson('data/reglas/temas.json').topics.map((t) => t.id)
const rules = readDir('data/reglas/sistemas')
const concepts = readDir('data/reglas/conceptos')
const systems = readDir('data/rol/systems')
const context = {
  rules: new Map(rules.map((r) => [r.system, r])),
  systems: new Map(systems.map((s) => [s.slug, s])),
}

const gaps = coverageGaps(topics, RULES_SYSTEMS, context)
console.log(
  `Temas: ${topics.length} · Conceptos: ${concepts.length} · Sistemas con respuestas: ${rules.length}\n`
)
if (gaps.length === 0) {
  console.log('Todos los sistemas de la sección responden a todos los temas y tienen perfil.')
} else {
  for (const system of RULES_SYSTEMS) {
    const own = gaps.filter((g) => g.system === system)
    if (own.length === 0) continue
    const missing = own.filter((g) => g.topic).map((g) => g.topic)
    const profile = own.some((g) => !g.topic) ? ' · sin perfil' : ''
    console.log(`${system}: ${missing.length} temas sin respuesta${profile}`)
    missing.forEach((t) => console.log(`  - ${t}`))
  }
}

const withoutTerm = concepts
  .map((c) => ({
    id: c.id,
    missing: RULES_SYSTEMS.filter((s) => !c.terms.some((t) => t.system === s)),
  }))
  .filter((c) => c.missing.length > 0)
if (withoutTerm.length > 0) {
  console.log(
    '\nConceptos sin término en algún sistema (puede ser correcto si el sistema no lo tiene):'
  )
  withoutTerm.forEach((c) => console.log(`  - ${c.id}: ${c.missing.join(', ')}`))
}

// Comparación por bloques: el bloque de cada sistema, como blockOf en src/utils/rulesIndex.ts
const blockOf = (slug) => {
  const system = context.systems.get(slug)
  if (system?.official) return 'dnd'
  return RULES_OSR_NSR.includes(slug) ? 'osr_nsr' : 'other'
}
const withoutComparison = concepts
  .map((c) => ({
    id: c.id,
    missing: [...new Set(c.terms.map((t) => blockOf(t.system)))].filter((b) => !c.comparison?.[b]),
  }))
  .filter((c) => c.missing.length > 0)
if (withoutComparison.length > 0) {
  console.log('\nConceptos sin comparación en algún bloque con términos:')
  withoutComparison.forEach((c) => console.log(`  - ${c.id}: ${c.missing.join(', ')}`))
}

// Sin nota quiere decir «igual que la referencia»: se revisa a mano
const references = new Set(['dnd-5e-2014', 'dnd-5e-2024'])
const withoutNote = concepts
  .map((c) => ({
    id: c.id,
    missing: c.terms.filter((t) => !t.note && !references.has(t.system)).map((t) => t.system),
  }))
  .filter((c) => c.missing.length > 0)
if (withoutNote.length > 0) {
  console.log('\nTérminos sin nota (correcto si la regla no cambia respecto a 5E):')
  withoutNote.forEach((c) => console.log(`  - ${c.id}: ${c.missing.join(', ')}`))
}
