import type { RulesAxis, RulesLevel, RulesProfile, RulesSystem } from '@/types/rules'

// Recomendaciones «Si te gusta X, prueba…» de la sección de reglas, calculadas en el build a partir
// de los perfiles de estilo (data/reglas/sistemas) y del árbol de sistemas (data/rol/systems).
// Es lógica pura: sin datos propios, para poder probarla con perfiles de prueba

// Lo que hace falta de cada sistema del árbol
export interface RecommendableSystem {
  slug: string
  name: string
  date: string
  family: string
  // Edición oficial de D&D: corta el linaje de los juegos que derivan de ella
  official?: boolean
  derived_from?: { system: string; kind: string }[]
}

// Eje en el que coinciden dos sistemas, con su nivel
export interface SharedAxis {
  axis: string
  level: RulesLevel
}

export interface RulesRecommendation {
  system: string
  name: string
  // Suma de las diferencias eje a eje (0 = mismo perfil)
  distance: number
  shared: SharedAxis[]
}

export const MAX_RECOMMENDATIONS = 3
export const MAX_DISTANCE = 2

const LEVEL_VALUE: Record<RulesLevel, number> = { low: 0, medium: 1, high: 2 }

// Distancia entre dos perfiles: la suma de las diferencias de nivel en los ejes que tienen los dos
export function profileDistance(a: RulesProfile, b: RulesProfile): number {
  const levels = new Map(b.axes.map((x) => [x.axis, LEVEL_VALUE[x.level]]))
  return a.axes.reduce((sum, x) => {
    const other = levels.get(x.axis)
    return other === undefined ? sum : sum + Math.abs(LEVEL_VALUE[x.level] - other)
  }, 0)
}

// Ejes en los que coinciden, en el orden del perfil de partida
export function sharedAxes(a: RulesProfile, b: RulesProfile): SharedAxis[] {
  const levels = new Map(b.axes.map((x) => [x.axis, x.level]))
  return a.axes
    .filter((x) => levels.get(x.axis) === x.level)
    .map((x) => ({ axis: x.axis, level: x.level }))
}

// Linaje de reglas: se suben las derivaciones `compatible` y `revision` hasta una edición oficial
// de D&D o hasta que no haya más. Agrupa los retroclones de una misma edición (Labyrinth Lord,
// Aventuras en la Marca del Este y OSE con D&D básico) y los juegos de un mismo motor (Cairn,
// Mausritter y Electric Bastionland con Into the Odd), aunque cada uno tenga su propia familia
export function lineageOf(slug: string, bySlug: Map<string, RecommendableSystem>): string {
  const seen = new Set<string>()
  let current = slug
  while (!seen.has(current)) {
    seen.add(current)
    const system = bySlug.get(current)
    if (!system || system.official) return current
    const parent = (system.derived_from ?? []).find(
      (d) => d.kind === 'compatible' || d.kind === 'revision'
    )
    if (!parent) return current
    current = parent.system
  }
  return current
}

// Dos sistemas están relacionados si son de la misma familia o del mismo linaje, o si uno deriva
// directamente del otro
export function areRelated(
  a: RecommendableSystem,
  b: RecommendableSystem,
  lineage: (slug: string) => string = (slug) => slug
): boolean {
  if (a.family === b.family || lineage(a.slug) === lineage(b.slug)) return true
  const derives = (x: RecommendableSystem, y: RecommendableSystem) =>
    (x.derived_from ?? []).some((d) => d.system === y.slug)
  return derives(a, b) || derives(b, a)
}

// Orden estable entre candidatos: más cerca, después más reciente y, a igual fecha, por nombre
function byClosenessThenDate(a: RulesRecommendation & { date: string }, b: typeof a): number {
  return (
    a.distance - b.distance || b.date.localeCompare(a.date) || a.name.localeCompare(b.name, 'es')
  )
}

// Recomendaciones de cada sistema con perfil: hasta tres, a distancia 2 como mucho, primero los
// que no están relacionados con él (los relacionados solo completan) y uno por familia y linaje
export function recommendSystems(
  profiles: Map<string, RulesProfile>,
  systems: RecommendableSystem[]
): Map<string, RulesRecommendation[]> {
  const bySlug = new Map(systems.map((s) => [s.slug, s]))
  const lineages = new Map(systems.map((s) => [s.slug, lineageOf(s.slug, bySlug)]))
  const lineage = (slug: string) => lineages.get(slug) ?? slug
  const result = new Map<string, RulesRecommendation[]>()

  for (const [slug, profile] of profiles) {
    const self = bySlug.get(slug)
    if (!self) continue
    const candidates = [...profiles]
      .filter(([other]) => other !== slug && bySlug.has(other))
      .map(([other, otherProfile]) => {
        const system = bySlug.get(other)!
        return {
          system: other,
          name: system.name,
          date: system.date,
          family: system.family,
          related: areRelated(self, system, lineage),
          distance: profileDistance(profile, otherProfile),
          shared: sharedAxes(profile, otherProfile),
        }
      })
      .filter((c) => c.distance <= MAX_DISTANCE)

    const ordered = [
      ...candidates.filter((c) => !c.related).sort(byClosenessThenDate),
      ...candidates.filter((c) => c.related).sort(byClosenessThenDate),
    ]
    const families = new Set<string>()
    const usedLineages = new Set<string>()
    const chosen: RulesRecommendation[] = []
    for (const c of ordered) {
      if (chosen.length === MAX_RECOMMENDATIONS) break
      if (families.has(c.family) || usedLineages.has(lineage(c.system))) continue
      families.add(c.family)
      usedLineages.add(lineage(c.system))
      chosen.push({ system: c.system, name: c.name, distance: c.distance, shared: c.shared })
    }
    result.set(slug, chosen)
  }
  return result
}

// Temas de «Reglas en breve» en las fichas: lo básico para hacerse una idea de cómo se juega
export const BRIEF_TOPICS = [
  'como-se-resuelve-una-accion',
  'como-se-resuelve-un-ataque',
  'que-pasa-al-llegar-a-cero-puntos-de-golpe',
  'como-se-lanza-y-se-recupera-la-magia',
  'como-se-gana-experiencia',
] as const

// Resumen corto de la respuesta de un sistema a uno de esos temas
export interface RulesBriefAnswer {
  topic: string
  summary: string
}

// Resumen del estilo de un sistema para las fichas de /rol y /ediciones (virtual:rules-profiles):
// el texto del perfil, el nivel de cada eje, sus recomendaciones y sus reglas en breve
export interface RulesStyleSummary {
  text: string
  axes: SharedAxis[]
  recommendations: RulesRecommendation[]
  brief: RulesBriefAnswer[]
}

export interface RulesProfilesModule {
  // Ejes con sus nombres y los de sus niveles, para explicar las recomendaciones
  axes: RulesAxis[]
  // Temas de las reglas en breve, en su orden, con su pregunta
  topics: { id: string; question: string }[]
  systems: Record<string, RulesStyleSummary>
}

// Perfiles de los sistemas con respuestas, indexados por sistema
export function profilesOf(rules: RulesSystem[]): Map<string, RulesProfile> {
  return new Map(rules.filter((r) => r.profile).map((r) => [r.system, r.profile as RulesProfile]))
}

export function buildRulesProfiles(
  rules: RulesSystem[],
  systems: RecommendableSystem[],
  axes: RulesAxis[],
  topics: { id: string; question: string }[]
): RulesProfilesModule {
  const briefTopics = BRIEF_TOPICS.map((id) => topics.find((t) => t.id === id)).filter(
    (t): t is { id: string; question: string } => Boolean(t)
  )
  const rulesBySystem = new Map(rules.map((r) => [r.system, r]))
  const profiles = profilesOf(rules)
  const recommendations = recommendSystems(profiles, systems)
  const summaries: Record<string, RulesStyleSummary> = {}
  for (const [slug, profile] of profiles) {
    summaries[slug] = {
      text: profile.text,
      axes: profile.axes.map((a) => ({ axis: a.axis, level: a.level })),
      recommendations: recommendations.get(slug) ?? [],
      brief: briefTopics.flatMap((topic) => {
        const summary = rulesBySystem.get(slug)?.answers[topic.id]?.summary
        return summary ? [{ topic: topic.id, summary }] : []
      }),
    }
  }
  return {
    axes,
    topics: briefTopics.map((t) => ({ id: t.id, question: t.question })),
    systems: summaries,
  }
}

// Primera letra en minúscula, sin tocar el resto («Criterio del Dungeon Master» → «criterio del
// Dungeon Master»)
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

// Un eje con su nivel en texto corrido: «letalidad alta», «peso del combate táctico bajo»
export function axisLabel(value: SharedAxis, axes: RulesAxis[]): string {
  const axis = axes.find((a) => a.id === value.axis)
  const level = axis?.levels.find((l) => l.id === value.level)
  return `${lowerFirst(axis?.name ?? value.axis)} ${(level?.name ?? value.level).toLowerCase()}`
}

// Por qué se parecen: el mismo perfil o los ejes en que coinciden
export function similarityText(recommendation: RulesRecommendation, axes: RulesAxis[]): string {
  if (recommendation.distance === 0) return 'Mismo perfil de estilo'
  if (recommendation.shared.length === 0) return 'Perfil cercano'
  return `Coincide en ${recommendation.shared.map((s) => axisLabel(s, axes)).join(', ')}`
}
