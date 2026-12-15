import { describe, it, expect } from 'vitest'
import index from 'virtual:rules-index'
import profiles from 'virtual:rules-profiles'
import { BRIEF_TOPICS, MAX_DISTANCE, MAX_RECOMMENDATIONS } from './rulesRecommendations'

// Con los datos reales: cada sistema con respuestas tiene su resumen de estilo, nadie se recomienda
// a sí mismo y el índice de reglas lleva las mismas recomendaciones que las fichas
describe('perfiles y recomendaciones con los datos reales', () => {
  const withRules = index.systems.filter((s) => s.hasRules)

  it('todo sistema con respuestas tiene su resumen de estilo', () => {
    const missing = withRules.filter((s) => !profiles.systems[s.slug]).map((s) => s.slug)
    expect(missing).toEqual([])
    expect(Object.keys(profiles.systems)).toHaveLength(withRules.length)
  })

  it('ninguno se recomienda a sí mismo ni pasa del máximo', () => {
    const problems = Object.entries(profiles.systems).flatMap(([slug, summary]) => [
      ...(summary.recommendations.some((r) => r.system === slug) ? [`${slug}: a sí mismo`] : []),
      ...(summary.recommendations.length > MAX_RECOMMENDATIONS ? [`${slug}: más de tres`] : []),
      ...summary.recommendations
        .filter((r) => r.distance > MAX_DISTANCE)
        .map((r) => `${slug}: ${r.system} demasiado lejos`),
    ])
    expect(problems).toEqual([])
  })

  it('el índice de reglas recomienda lo mismo que las fichas', () => {
    for (const system of withRules) {
      expect(system.recommendations ?? []).toEqual(profiles.systems[system.slug].recommendations)
    }
  })

  it('cada recomendación apunta a un sistema con hoja de reglas', () => {
    const sheets = new Set(withRules.map((s) => s.slug))
    const broken = Object.values(profiles.systems)
      .flatMap((s) => s.recommendations)
      .filter((r) => !sheets.has(r.system))
    expect(broken).toEqual([])
  })

  it('cada sistema lleva sus reglas en breve, con todos los temas y en orden', () => {
    expect(profiles.topics.map((t) => t.id)).toEqual([...BRIEF_TOPICS])
    const incomplete = Object.entries(profiles.systems)
      .filter(([, s]) => s.brief.map((b) => b.topic).join() !== BRIEF_TOPICS.join())
      .map(([slug]) => slug)
    expect(incomplete).toEqual([])
  })
})
