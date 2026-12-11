import { describe, it, expect } from 'vitest'
import type { Product } from '@/types'
import type { License, RpgBook, RpgSystem } from '@/types/rpg'
import type { RulesConcept, RulesSystem } from '@/types/rules'
import { buildRulesIndex, referenceKey, rulesSystemPath } from './rulesIndex'

const system = (slug: string, date: string, extra: Partial<RpgSystem> = {}): RpgSystem => ({
  slug,
  name: slug.toUpperCase(),
  family: 'dungeons-and-dragons',
  publisher: 'TSR',
  date,
  description: '',
  features: [],
  licenses: [],
  links: [],
  official: true,
  ...extra,
})

const systems = [
  system('dnd-3-5', '2003', { derived_from: [{ system: 'dnd-add2', kind: 'major_rewrite' }] }),
  system('dnd-add2', '1989'),
  system('dnd-5e-2024', '2024', { official_catalog: '/2024' }),
]

const licenses: License[] = [
  {
    slug: 'cc-by-4-0',
    name: 'Creative Commons Attribution 4.0',
    short_name: 'CC BY 4.0',
    kind: 'license',
    holder: 'Creative Commons',
    date: '2013',
    description: '',
    links: [],
  },
  {
    slug: 'srd-5-2',
    name: 'System Reference Document 5.2',
    short_name: 'SRD 5.2',
    kind: 'reference_document',
    holder: 'Wizards of the Coast',
    date: '2025',
    description: '',
    links: [],
    published_under: [{ license: 'cc-by-4-0' }],
    notices: [
      { license: 'cc-by-4-0', version: '5.2.1', language: 'castellano', text: 'Atribución' },
    ],
  },
]

const phb: Product = {
  code: 'PHB',
  description: '',
  publications: [
    { language: 'english', title: "Player's Handbook" },
    { language: 'castellano', title: 'Manual del Jugador' },
  ],
} as unknown as Product

const addPhb = {
  slug: 'players-handbook',
  system: 'dnd-add2',
  title: "Player's Handbook",
  kind: 'core',
  description: '',
  source: '',
  editions: [
    { language: 'english', publisher: 'TSR' },
    { language: 'castellano', publisher: 'Zinco', title: 'Manual del Jugador' },
  ],
} as unknown as RpgBook

const concept: RulesConcept = {
  id: 'clase-de-armadura',
  name: 'clase de armadura',
  name_references: [
    { document: 'srd-5-2', version: '5.2.1', language: 'castellano', pages: '194', quote: 'Cita' },
  ],
  name_en: 'Armor Class',
  topics: ['como-te-defiendes'],
  definition: {
    text: 'x',
    references: [{ product: '2024/PHB', language: 'castellano', pages: '1' }],
  },
  terms: [
    {
      system: 'dnd-add2',
      es: {
        term: 'categoría de armadura',
        references: [{ book: 'dnd-add2/players-handbook', language: 'castellano', pages: '2' }],
      },
      en: {
        term: 'Armor Class',
        references: [{ book: 'dnd-add2/players-handbook', language: 'english', pages: '3' }],
      },
    },
  ],
}

const rules: RulesSystem = { system: 'dnd-add2', answers: {} }

const index = buildRulesIndex({
  topics: [
    { id: 'b', question: '¿B?', group: 'combat', order: 2, intro: '' },
    { id: 'a', question: '¿A?', group: 'combat', order: 1, intro: '' },
  ],
  axes: [],
  concepts: [concept],
  rules: [rules],
  systems,
  licenses,
  products: [{ edition: '2024', product: phb }],
  books: [addPhb],
})

describe('Índice de la sección de reglas', () => {
  it('ordena los temas y los sistemas, y marca los que tienen respuestas', () => {
    expect(index.topics.map((t) => t.id)).toEqual(['a', 'b'])
    expect(index.systems.map((s) => [s.slug, s.hasRules])).toEqual([
      ['dnd-add2', true],
      ['dnd-3-5', false],
      ['dnd-5e-2024', false],
    ])
  })

  it('enlaza cada sistema a su ficha: las ediciones anteriores y el catálogo oficial', () => {
    expect(rulesSystemPath(systems[1])).toBe('/ediciones/dnd-add2')
    expect(rulesSystemPath(systems[2])).toBe('/2024')
  })

  it('resuelve el título en su idioma y el enlace de cada libro y documento citado', () => {
    const source = (ref: Parameters<typeof referenceKey>[0]) => index.sources[referenceKey(ref)]
    expect(source({ product: '2024/PHB', language: 'castellano' })).toEqual({
      title: 'Manual del Jugador',
      href: '/producto/2024/phb',
    })
    expect(source({ book: 'dnd-add2/players-handbook', language: 'castellano' })).toEqual({
      title: 'Manual del Jugador',
      href: '/ediciones/dnd-add2/players-handbook',
    })
    expect(source({ book: 'dnd-add2/players-handbook', language: 'english' })?.title).toBe(
      "Player's Handbook"
    )
    expect(source({ document: 'srd-5-2', version: '5.2.1', language: 'castellano' })).toEqual({
      title: 'SRD 5.2',
      href: '/licencia/srd-5-2',
      license: { slug: 'cc-by-4-0', name: 'CC BY 4.0' },
    })
  })

  it('resume los conceptos sin sus referencias y reúne los avisos de las citas', () => {
    expect(index.concepts).toEqual([
      {
        id: 'clase-de-armadura',
        name: 'clase de armadura',
        name_en: 'Armor Class',
        topics: ['como-te-defiendes'],
        terms: [{ system: 'dnd-add2', es: 'categoría de armadura', en: 'Armor Class' }],
      },
    ])
    expect(index.notices.attributions).toEqual([{ document: 'srd-5-2', text: 'Atribución' }])
    expect(index.notices.documents).toEqual([
      { slug: 'srd-5-2', name: 'System Reference Document 5.2' },
    ])
  })
})
