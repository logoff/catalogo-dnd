import { describe, expect, it } from 'vitest'
import type { RpgBook, RpgSystem } from '@/types/rpg'
import { getAllProducts } from '@/services/dataLoader'
import {
  OFFICIAL_ADVENTURE_SUBTYPES,
  OFFICIAL_STARTER_SUBTYPES,
  buildSpanishGuides,
  officialOnSale,
} from '@/utils/spanishGuides'

// Con los datos reales: ninguna guía de compra en castellano puede quedarse vacía
const systems = Object.values(
  import.meta.glob<RpgSystem>('/data/rol/systems/*.json', { eager: true, import: 'default' })
)
const books = Object.values(
  import.meta.glob<RpgBook>('/data/rol/books/*/*.json', { eager: true, import: 'default' })
)
const data = buildSpanishGuides(systems, books)

describe('guías de compra en castellano con los datos del catálogo', () => {
  it('la de juegos de rol tiene juegos de la familia de D&D y de otras familias', () => {
    expect(data.games.some((g) => g.dndFamily && g.family !== 'dungeons-and-dragons')).toBe(true)
    expect(data.games.some((g) => !g.dndFamily)).toBe(true)
  })

  it('la de aventuras tiene oficiales y de otras editoriales', () => {
    expect(officialOnSale(getAllProducts(), OFFICIAL_ADVENTURE_SUBTYPES).length).toBeGreaterThan(0)
    expect(data.adventures.length).toBeGreaterThan(0)
  })

  it('la de cajas de inicio tiene oficiales y de otros juegos', () => {
    expect(officialOnSale(getAllProducts(), OFFICIAL_STARTER_SUBTYPES).length).toBeGreaterThan(0)
    expect(data.starters.length).toBeGreaterThan(0)
  })

  it('todo lo que sale tiene enlace de compra y enlace a su ficha', () => {
    for (const book of [...data.adventures, ...data.starters]) {
      expect(book.links.length).toBeGreaterThan(0)
      expect(book.path).toMatch(/^\/rol\//)
    }
  })
})
