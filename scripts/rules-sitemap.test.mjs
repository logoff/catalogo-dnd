import { describe, it, expect } from 'vitest'
import { rulesSitemapPaths } from './rules-sitemap.mjs'

describe('URLs de la sección de reglas en el sitemap', () => {
  it('incluye la portada, los avisos, los temas, los conceptos y las hojas de sistema', () => {
    expect(
      rulesSitemapPaths({
        topics: ['como-se-resuelve-un-ataque'],
        concepts: ['clase-de-armadura'],
        systemsWithRules: ['dnd-add2'],
      })
    ).toEqual([
      '/reglas',
      '/reglas/avisos',
      '/reglas/temas/como-se-resuelve-un-ataque',
      '/reglas/clase-de-armadura',
      '/reglas/sistemas/dnd-add2',
    ])
  })

  it('no incluye el comparador', () => {
    const paths = rulesSitemapPaths({ topics: ['t'], concepts: [], systemsWithRules: ['dnd-3e'] })
    expect(paths.some((p) => p.startsWith('/reglas/comparar'))).toBe(false)
  })

  it('no anuncia la sección mientras no tiene temas', () => {
    expect(
      rulesSitemapPaths({ topics: [], concepts: ['x'], systemsWithRules: ['dnd-3e'] })
    ).toEqual([])
  })
})
