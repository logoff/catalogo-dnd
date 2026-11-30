import { readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { describe, expect, it } from 'vitest'
import { coverChecks, coverReport, editionKey, loadCoverData } from './covers.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('editionKey', () => {
  it('usa el ISBN-13 y, si no hay, el idioma, el año y el formato', () => {
    expect(editionKey({ isbn13: 9780786931026 })).toBe('9780786931026')
    expect(editionKey({ language: 'english', date: '2011-10', format: 'ebook' })).toBe(
      'english-2011-ebook'
    )
    expect(editionKey({ language: 'english' })).toBe('english-sin-fecha-sin-formato')
  })
})

describe('coverChecks', () => {
  it('revisa cada edición, número, tomo y grapa en castellano', () => {
    const entries = coverChecks({
      novels: [{ slug: 'novela', editions: [{ isbn13: 1, cover: '/a.webp' }, { isbn13: 2 }] }],
      comics: [
        {
          slug: 'comic',
          issues: [{ number: '1', cover: '/1.webp' }],
          editions: [
            { format: 'paperback', isbn13: 3 },
            { format: 'issue', language: 'castellano', issues: [{ number: '1' }] },
          ],
        },
      ],
      rpgBooks: [{ slug: 'libro', editions: [{ language: 'english', publisher: 'Paizo' }] }],
      screen: [{ slug: 'peli', posters: [] }],
    })
    expect(entries).toEqual([
      { section: 'novelas', id: 'novela 1', has: true },
      { section: 'novelas', id: 'novela 2', has: false },
      { section: 'cómics', id: 'comic #1', has: true },
      { section: 'cómics', id: 'comic 3', has: false },
      { section: 'cómics', id: 'comic castellano-1', has: false },
      { section: 'rol', id: 'libro english Paizo', has: false },
      { section: 'cine y series', id: 'peli', has: false },
    ])
  })
})

describe('coverReport', () => {
  const entries = [
    { section: 'novelas', id: 'a', has: true },
    { section: 'novelas', id: 'b', has: false },
    { section: 'novelas', id: 'c', has: false },
  ]

  it('no lista las excepciones y avisa de las que sobran', () => {
    const [report] = coverReport(entries, {
      novelas: { b: 'motivo', a: 'ya tiene', z: 'no existe' },
    })
    expect(report).toMatchObject({ total: 3, covered: 1, excepted: 3, missing: ['c'] })
    expect(report.stale).toEqual(['a', 'z'])
  })
})

describe('catálogo', () => {
  it('toda ficha tiene portada o una excepción con motivo, y no sobran excepciones', () => {
    const exceptions = JSON.parse(
      readFileSync(join(ROOT, 'data', 'cover-exceptions.json'), 'utf-8')
    )
    const report = coverReport(coverChecks(loadCoverData(ROOT)), exceptions)
    const problems = report.flatMap(({ section, missing, stale }) => [
      ...missing.map((id) => `${section}: sin portada ni excepción: ${id}`),
      ...stale.map((id) => `${section}: excepción que sobra: ${id}`),
    ])
    expect(problems).toEqual([])
  })
})
