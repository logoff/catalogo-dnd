#!/usr/bin/env node
// Lista los huecos de la sección de reglas: temas sin respuesta (propia ni heredada) en cada
// edición de D&D, perfiles de estilo que faltan y conceptos sin término de alguna edición.
// Uso: just rules-coverage
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { coverageGaps, RULES_DND_EDITIONS } from '../src/utils/rules.ts'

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

const gaps = coverageGaps(topics, RULES_DND_EDITIONS, context)
console.log(
  `Temas: ${topics.length} · Conceptos: ${concepts.length} · Sistemas con respuestas: ${rules.length}\n`
)
if (gaps.length === 0) {
  console.log('Las nueve ediciones responden a todos los temas y tienen perfil.')
} else {
  for (const system of RULES_DND_EDITIONS) {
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
    missing: RULES_DND_EDITIONS.filter((s) => !c.terms.some((t) => t.system === s)),
  }))
  .filter((c) => c.missing.length > 0)
if (withoutTerm.length > 0) {
  console.log(
    '\nConceptos sin término en alguna edición (puede ser correcto si la edición no lo tiene):'
  )
  withoutTerm.forEach((c) => console.log(`  - ${c.id}: ${c.missing.join(', ')}`))
}
