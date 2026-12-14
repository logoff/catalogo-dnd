import type { RulesConcept, RulesIndex, RulesSystem } from '@/types/rules'

// Como en rol, los datos de la sección de reglas no van en el bundle principal: el índice
// (virtual:rules-index), cada concepto y las respuestas de cada sistema son trozos aparte. El
// servidor los carga todos antes de pintar (entry-server.tsx) y el navegador precarga los de la
// ruta antes de hidratar (main.tsx), así que las páginas leen siempre de esta caché.

// En un Map y no en un objeto: la clave sale de la URL y no debe poder llegar a propiedades
// heredadas como __proto__
const conceptModules = new Map(
  Object.entries(
    import.meta.glob<RulesConcept>('/data/reglas/conceptos/*.json', { import: 'default' })
  )
)
const systemModules = import.meta.glob<RulesSystem>('/data/reglas/sistemas/*.json', {
  import: 'default',
})

// Sistemas con hoja de reglas: los nombres de archivo, sin cargar su contenido. Sirve en el
// servidor y en el navegador sin esperar a nada, para enlazar la hoja desde otras páginas
const rulesSheets = new Set(
  Object.keys(systemModules).map((path) =>
    path
      .split('/')
      .pop()!
      .replace(/\.json$/, '')
  )
)

// Sistemas con hoja de reglas, sin cargar sus respuestas (para la portada)
export function rulesSheetCount(): number {
  return rulesSheets.size
}

export function hasRulesSheet(system: string): boolean {
  return rulesSheets.has(system)
}

let cachedIndex: RulesIndex | null = null
const cachedConcepts = new Map<string, RulesConcept>()
let cachedSystems: Map<string, RulesSystem> | null = null

export function getRulesIndex(): RulesIndex | null {
  return cachedIndex
}

export function setRulesIndex(index: RulesIndex) {
  cachedIndex = index
}

export async function loadRulesIndex(): Promise<RulesIndex> {
  if (!cachedIndex) setRulesIndex((await import('virtual:rules-index')).default)
  return cachedIndex!
}

export function cacheConcept(concept: RulesConcept) {
  cachedConcepts.set(concept.id, concept)
}

export function getCachedConcept(id: string): RulesConcept | undefined {
  return cachedConcepts.get(id)
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

export async function loadConcept(id: string): Promise<RulesConcept | undefined> {
  const cached = cachedConcepts.get(id)
  if (cached) return cached
  if (!SLUG.test(id)) return undefined
  const load = conceptModules.get(`/data/reglas/conceptos/${id}.json`)
  if (typeof load !== 'function') return undefined
  const concept = await load()
  cacheConcept(concept)
  return concept
}

// Las respuestas de todos los sistemas: las páginas de tema, de sistema y el comparador las
// necesitan para resolver la herencia
export function setRulesSystems(systems: RulesSystem[]) {
  cachedSystems = new Map(systems.map((s) => [s.system, s]))
}

export function getRulesSystems(): Map<string, RulesSystem> | null {
  return cachedSystems
}

export async function loadRulesSystems(): Promise<Map<string, RulesSystem>> {
  if (!cachedSystems)
    setRulesSystems(await Promise.all(Object.values(systemModules).map((l) => l())))
  return cachedSystems!
}

// Carga lo que necesita la página de la ruta para pintar lo mismo que el HTML prerenderizado:
// todas usan el índice; la de un concepto, su JSON, y las de tema, sistema y el comparador, las
// respuestas
export async function preloadRulesRoute(pathname: string): Promise<void> {
  if (!/^\/reglas(\/|$)/.test(pathname)) return
  const concept = pathname.match(/^\/reglas\/([^/]+)\/?$/)
  const needsSystems = /^\/reglas\/(temas|sistemas|comparar)(\/|$)/.test(pathname)
  await Promise.all([
    loadRulesIndex(),
    needsSystems ? loadRulesSystems() : undefined,
    concept && !needsSystems && concept[1] !== 'avisos'
      ? loadConcept(decodeURIComponent(concept[1]))
      : undefined,
  ])
}
