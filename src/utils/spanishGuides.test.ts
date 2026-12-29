import { describe, expect, it } from 'vitest'
import type { RpgBook, RpgSystem } from '@/types/rpg'
import type { ProductWithMeta } from '@/types'
import { buildSpanishGuides, officialOnSale, onSaleInSpanish, startBook } from './spanishGuides'

const system = (slug: string, family: string, extra: Partial<RpgSystem> = {}): RpgSystem => ({
  slug,
  name: slug,
  family,
  publisher: 'Editorial',
  date: '2020',
  description: '',
  features: [],
  licenses: [],
  links: [],
  ...extra,
})

const link = [{ store: 'amazon' as const, url: 'https://www.amazon.es/dp/X/' }]

const book = (
  slug: string,
  sys: string,
  kind: RpgBook['kind'],
  spanish: { date?: string; links?: boolean } | null
): RpgBook => ({
  slug,
  system: sys,
  title: `${slug} original`,
  kind,
  description: '',
  source: '',
  editions: [
    { language: 'english', publisher: 'Original', purchase_links: link },
    ...(spanish
      ? [
          {
            language: 'castellano' as const,
            title: `${slug} castellano`,
            publisher: 'Traductora',
            date: spanish.date,
            ...(spanish.links === false ? {} : { purchase_links: link }),
          },
        ]
      : []),
  ],
})

const systems = [
  system('coc-7e', 'call-of-cthulhu', { dnd_family: false }),
  system('coc-6e', 'call-of-cthulhu', { dnd_family: false }),
  system('dnd-5e-2014', 'dungeons-and-dragons', { official: true, official_catalog: '/2014' }),
  system('adnd-2e', 'dungeons-and-dragons', { official: true }),
  system('tales-of-the-valiant', 'tales-of-the-valiant'),
]

describe('onSaleInSpanish', () => {
  it('exige castellano y algún enlace de compra', () => {
    expect(onSaleInSpanish({ language: 'castellano', purchase_links: link })).toBe(true)
    expect(onSaleInSpanish({ language: 'castellano', purchase_links: [] })).toBe(false)
    expect(onSaleInSpanish({ language: 'castellano' })).toBe(false)
    expect(onSaleInSpanish({ language: 'english', purchase_links: link })).toBe(false)
  })
})

describe('buildSpanishGuides', () => {
  const data = buildSpanishGuides(systems, [
    book('basico', 'coc-7e', 'core', { date: '2019' }),
    book('caja', 'coc-7e', 'starter', { date: '2018' }),
    book('aventura', 'coc-6e', 'adventure', { date: '2010' }),
    book('sin-enlace', 'coc-7e', 'adventure', { date: '2020', links: false }),
    book('solo-ingles', 'coc-7e', 'adventure', null),
    book('aventura-5e', 'dnd-5e-2014', 'adventure', { date: '2021' }),
    book('aventura-tov', 'tales-of-the-valiant', 'adventure', { date: '2025' }),
    book('antiguo', 'adnd-2e', 'adventure', { date: '1995' }),
  ])

  it('agrupa por juego, ordena de más a menos libros y deja fuera lo que no está a la venta', () => {
    expect(data.games.map((g) => [g.family, g.count])).toEqual([
      ['call-of-cthulhu', 3],
      ['dungeons-and-dragons', 1],
      ['tales-of-the-valiant', 1],
    ])
    const coc = data.games[0]
    expect(coc.dndFamily).toBe(false)
    expect(coc.systems.map((s) => [s.slug, s.count])).toEqual([
      ['coc-7e', 2],
      ['coc-6e', 1],
    ])
  })

  it('no incluye las ediciones anteriores de D&D', () => {
    expect(data.games.flatMap((g) => g.systems.map((s) => s.slug))).not.toContain('adnd-2e')
  })

  it('propone la caja de inicio para empezar antes que el básico', () => {
    expect(data.games[0].start?.slug).toBe('caja')
  })

  it('usa el título y la editorial de la edición en castellano', () => {
    const caja = data.starters[0]
    expect(caja).toMatchObject({
      titleEs: 'caja castellano',
      title: 'caja original',
      publisher: 'Traductora',
      path: '/rol/coc-7e/caja',
    })
  })

  it('reúne las aventuras de 5E y Tales of the Valiant, de la más reciente a la más antigua', () => {
    expect(data.adventures.map((b) => b.slug)).toEqual(['aventura-tov', 'aventura-5e'])
  })
})

describe('startBook', () => {
  it('sin caja de inicio, el básico más reciente; sin ninguno, nada', () => {
    const g = buildSpanishGuides(systems, [
      book('b1', 'coc-7e', 'core', { date: '2015' }),
      book('b2', 'coc-7e', 'core', { date: '2019' }),
    ])
    expect(g.games[0].start?.slug).toBe('b2')
    expect(startBook([])).toBeNull()
  })
})

describe('officialOnSale', () => {
  const product = (code: string, subtype: string, spanish: boolean): ProductWithMeta =>
    ({
      code,
      primaryTitle: code,
      primaryEdition: '5e',
      publications: [
        { type: 'book', subtype, edition: '5e', title: `${code} en`, language: 'english' },
        ...(spanish
          ? [
              {
                type: 'book',
                subtype,
                edition: '5e',
                title: `${code} es`,
                language: 'castellano',
                date: '2020',
                images: [`/images/products/2014/${code}/pub1_img0.webp`],
                purchase_links: link,
              },
            ]
          : []),
      ],
    }) as unknown as ProductWithMeta

  it('solo los del subtipo con publicación en castellano a la venta', () => {
    const items = officialOnSale(
      [
        product('COS', 'adventure', true),
        product('XGE', 'supplemental_rules', true),
        product('TOA', 'adventure', false),
      ],
      ['adventure']
    )
    expect(items).toEqual([
      expect.objectContaining({
        code: 'COS',
        title: 'COS en',
        titleEs: 'COS es',
        path: '/producto/2014/cos',
        thumbnail: '/images/products/2014/COS/pub1_img0-thumb.webp',
      }),
    ])
  })
})
