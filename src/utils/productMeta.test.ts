import { describe, it, expect } from 'vitest'
import { getProductByCodeAndEdition } from '@/services/dataLoader'
import {
  datePhrase,
  productMetaDescription,
  productMetaLead,
  productMetaTitle,
} from './productMeta'
import type { ProductWithMeta, Publication } from '@/types'

const product = (code: string) => getProductByCodeAndEdition(code, '2024')!

// Copia de un producto con su edición en castellano cambiada
const withSpanish = (base: ProductWithMeta, changes: Partial<Publication>): ProductWithMeta => ({
  ...base,
  publications: base.publications.map((pub) =>
    pub.language === 'castellano' ? { ...pub, ...changes } : pub
  ),
})

describe('datePhrase', () => {
  it('se adapta a la precisión de la fecha', () => {
    expect(datePhrase('2025-03-31')).toBe('el 31 de marzo de 2025')
    expect(datePhrase('2025-03')).toBe('en marzo de 2025')
    expect(datePhrase('2027')).toBe('en 2027')
  })
})

describe('productMetaTitle', () => {
  it('pone el título en castellano si cabe', () => {
    expect(productMetaTitle(product('PHB'))).toBe(
      "Player's Handbook en castellano: Manual del Jugador"
    )
  })

  it('usa la forma corta si con el título en castellano no cabe', () => {
    expect(productMetaTitle(product('RtHW'))).toBe(
      'Ravenloft: The Horrors Within (D&D 2024) en castellano'
    )
  })

  it('pregunta si sale en castellano cuando no hay edición', () => {
    expect(productMetaTitle(product('WttHC'))).toBe(
      'Stranger Things: Welcome to the Hellfire Club (D&D 2024): ¿sale en castellano?'
    )
  })
})

describe('productMetaLead', () => {
  it('da la fecha en castellano, la editorial y la fecha en inglés', () => {
    expect(productMetaLead(product('PHB'), '2026-12-03')).toBe(
      'Salió en castellano el 31 de marzo de 2025 (Wizards of the Coast). En inglés: 17 de septiembre de 2024.'
    )
  })

  it('habla en futuro si la fecha en castellano aún no ha llegado', () => {
    expect(productMetaLead(product('PHB'), '2025-01-01')).toMatch(
      /^Sale en castellano el 31 de marzo/
    )
  })

  it('avisa de un anuncio sin fecha', () => {
    const announced = withSpanish(product('PHB'), { date: undefined })
    expect(productMetaLead(announced, '2026-12-03')).toMatch(
      /^Anunciado en castellano \(Wizards of the Coast\), aún sin fecha\./
    )
  })

  it('con año o mes habla en futuro hasta que acaba el periodo', () => {
    const yearOnly = withSpanish(product('PHB'), { date: '2027' })
    expect(productMetaLead(yearOnly, '2027-06-10')).toMatch(/^Sale en castellano en 2027 /)
    expect(productMetaLead(yearOnly, '2028-01-01')).toMatch(/^Salió en castellano en 2027 /)
    const month = withSpanish(product('PHB'), { date: '2027-02' })
    expect(productMetaLead(month, '2027-02-20')).toMatch(/^Sale en castellano en febrero de 2027/)
  })

  it('da el anuncio de la edición en castellano sin título', () => {
    const announced: ProductWithMeta = {
      ...product('WttHC'),
      spanish_announcement: { date: '2027', source: 'https://www.dndbeyond.com/posts/1' },
    }
    expect(productMetaLead(announced, '2026-12-21')).toBe(
      'Edición en castellano anunciada para 2027. En inglés: 7 de octubre de 2025.'
    )
  })

  it('dice que no hay edición en castellano', () => {
    expect(productMetaLead(product('WttHC'), '2026-12-03')).toBe(
      'Aún sin edición en castellano anunciada. En inglés: 7 de octubre de 2025.'
    )
  })
})

describe('productMetaDescription', () => {
  it('pone el dato delante de la sinopsis', () => {
    const description = productMetaDescription(product('PHB'), '2026-12-03')
    expect(description).toMatch(/^Salió en castellano .*\. El Manual del Jugador de 2024/)
  })
})
