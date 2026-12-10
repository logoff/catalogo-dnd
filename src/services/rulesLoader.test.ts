import { describe, it, expect } from 'vitest'
import {
  getRulesIndex,
  getRulesSystems,
  loadConcept,
  loadRulesIndex,
  loadRulesSystems,
  preloadRulesRoute,
} from './rulesLoader'
import { rulesData } from '@/test/rulesData'

describe('Cargador de la sección de reglas', () => {
  it('carga el índice del módulo virtual con los temas y conceptos reales', async () => {
    const index = await loadRulesIndex()
    expect(index.topics.map((t) => t.id)).toEqual(
      [...rulesData.topics].sort((a, b) => a.order - b.order).map((t) => t.id)
    )
    expect(index.concepts).toHaveLength(rulesData.concepts.length)
    expect(index.systems.some((s) => s.slug === 'dnd-add2')).toBe(true)
    expect(getRulesIndex()).toBe(index)
  })

  it('carga las respuestas de todos los sistemas a la vez', async () => {
    const systems = await loadRulesSystems()
    expect([...systems.keys()].sort()).toEqual(rulesData.systems.map((s) => s.rules.system).sort())
    expect(getRulesSystems()).toBe(systems)
  })

  it('no carga conceptos con identificadores que no son slugs ni que no existen', async () => {
    expect(await loadConcept('__proto__')).toBeUndefined()
    expect(await loadConcept('no-existe')).toBeUndefined()
  })

  it('precarga solo las rutas de la sección', async () => {
    await expect(preloadRulesRoute('/rol')).resolves.toBeUndefined()
    await expect(preloadRulesRoute('/reglas/temas/no-existe')).resolves.toBeUndefined()
    await expect(preloadRulesRoute('/reglas/avisos')).resolves.toBeUndefined()
  })
})
