import { describe, it, expect } from 'vitest'
import {
  batchCampaign,
  BLUESKY_LIMIT,
  formatMore,
  formatPost,
  graphemeLength,
  newEntries,
  plan,
  skippedPrefixes,
  withoutSkipped,
} from './release-channels.mjs'

const item = (id, extra = {}) => ({
  id,
  url: `https://catalogodnd.es${id.split('#')[0]}`,
  title: `Título ${id}`,
  content_text: 'Resumen.',
  date_published: '2026-11-27T00:00:00Z',
  ...extra,
})
const feed = (...items) => ({ items })
const C = 'novedades-2026-11-30'

describe('novedades nuevas', () => {
  it('son las que entran en el feed y no estaban', () => {
    const prev = feed(item('/a#1'), item('/b#1'))
    const next = feed(item('/c#1'), item('/a#1'), item('/b#1'))
    expect(newEntries(prev, next).map((i) => i.id)).toEqual(['/c#1'])
  })

  it('sin cambios no hay ninguna', () => {
    const same = feed(item('/a#1'), item('/b#1'))
    expect(newEntries(same, same)).toEqual([])
  })

  it('corregir la fecha de una ya publicada no la repite', () => {
    const prev = feed(item('/a#1', { date_published: '2026-11-20T00:00:00Z' }))
    const next = feed(item('/a#1', { date_published: '2026-11-21T00:00:00Z' }))
    expect(newEntries(prev, next)).toEqual([])
  })

  it('una edición nueva de la misma ficha sí es novedad', () => {
    const en = item('/a#english', { _catalogo: { path: '/a', language: 'english' } })
    const es = item('/a#castellano', { _catalogo: { path: '/a', language: 'castellano' } })
    expect(newEntries(feed(en), feed(es, en))).toHaveLength(1)
  })

  it('otra edición de una salida ya anunciada no se repite', () => {
    const lang = { _catalogo: { path: '/a', language: 'castellano' } }
    const tapa = item('/a#castellano-1-hardcover', lang)
    const ebook = item('/a#castellano-2-ebook', lang)
    expect(newEntries(feed(tapa), feed(ebook, tapa))).toEqual([])
  })

  it('varias ediciones nuevas de la misma salida son una sola novedad', () => {
    const set1 = item('/m#set-1')
    const set2 = item('/m#set-2')
    expect(newEntries(feed(), feed(set2, set1)).map((i) => i.id)).toEqual(['/m#set-2'])
  })

  it('una reedición de otra fecha sí es novedad', () => {
    const lang = { _catalogo: { path: '/a', language: 'castellano' } }
    const old = item('/a#castellano-1', lang)
    const reissue = item('/a#castellano-2', { ...lang, date_published: '2027-02-10T00:00:00Z' })
    expect(newEntries(feed(old), feed(reissue, old))).toHaveLength(1)
  })
})

describe('plan de publicación', () => {
  const many = (n) => Array.from({ length: n }, (_, i) => item(`/x${i}#1`))

  it('sin novedades no publica', () => {
    expect(plan([])).toEqual({ posts: [], more: 0, alarm: false })
  })

  it('publica hasta cuatro', () => {
    expect(plan(many(4))).toMatchObject({ more: 0, alarm: false })
    expect(plan(many(4)).posts).toHaveLength(4)
  })

  it('con siete publica las cuatro primeras y dice que hay tres más', () => {
    const result = plan(many(7))
    expect(result.posts.map((p) => p.id)).toEqual(['/x0#1', '/x1#1', '/x2#1', '/x3#1'])
    expect(result.more).toBe(3)
  })

  it('con más de veinte no publica nada', () => {
    expect(plan(many(21))).toEqual({ posts: [], more: 0, alarm: true })
  })
})

describe('texto de cada publicación', () => {
  const novel = item('/novela/astarion#castellano-1', {
    title: "Baldur's Gate 3: Astarion sale en castellano",
    content_text: 'Novela de D&D (Minotauro).',
  })

  it('lleva título con el idioma, sección y enlace limpio a la ficha', () => {
    const post = formatPost(novel, 'telegram', C)
    expect(post.text).toBe(
      "Baldur's Gate 3: Astarion sale en castellano\nNovela de D&D (Minotauro).\ncatalogodnd.es/novela/astarion"
    )
  })

  it('el enlace lleva la UTM de cada red', () => {
    expect(formatPost(novel, 'telegram', C).link.url).toBe(
      'https://catalogodnd.es/novela/astarion?utm_source=telegram&utm_medium=canal&utm_campaign=novedades-2026-11-30&utm_content=catalogodnd'
    )
    expect(formatPost(novel, 'bluesky', C).link.url).toBe(
      'https://catalogodnd.es/novela/astarion?utm_source=bluesky&utm_medium=canal&utm_campaign=novedades-2026-11-30&utm_content=catalogodnd'
    )
  })

  it('en Bluesky acorta el título largo y mantiene el enlace entero', () => {
    const long = item('/novela/larga#1', { title: `${'Muy '.repeat(100)}largo sale en inglés` })
    const post = formatPost(long, 'bluesky', C)
    expect(graphemeLength(post.text)).toBeLessThanOrEqual(BLUESKY_LIMIT)
    expect(post.title.endsWith('…')).toBe(true)
    expect(post.text.endsWith('\ncatalogodnd.es/novela/larga')).toBe(true)
    expect(post.summary).toBe('Resumen.')
  })

  it('en Telegram no acorta', () => {
    const long = item('/novela/larga#1', { title: 'Muy '.repeat(100) })
    expect(formatPost(long, 'telegram', C).title).toBe(long.title)
  })

  it('el resumen de las que quedan enlaza a /novedades', () => {
    expect(formatMore(3, 'bluesky', C).text).toBe(
      'Y 3 novedades más en el catálogo\ncatalogodnd.es/novedades'
    )
    expect(formatMore(1, 'telegram', C).title).toBe('Y una novedad más en el catálogo')
    expect(formatMore(1, 'telegram', C).link.url).toContain('/novedades?utm_source=telegram')
  })

  it('cada tanda lleva su campaña con el día en hora de Madrid', () => {
    expect(batchCampaign(new Date('2026-11-30T03:59:00Z'))).toBe('novedades-2026-11-30')
    // Las 23:30 UTC del 30 ya son día 1 en Madrid
    expect(batchCampaign(new Date('2026-11-30T23:30:00Z'))).toBe('novedades-2026-12-01')
  })
})

describe('rutas en pausa', () => {
  it('lee los prefijos separados por comas', () => {
    expect(skippedPrefixes(' /rol/, /novela/ ,')).toEqual(['/rol/', '/novela/'])
    expect(skippedPrefixes(undefined)).toEqual([])
  })
  it('deja fuera las fichas de esas rutas', () => {
    const entries = [item('/rol/aquelarre#1'), item('/producto/2024/phb#1')]
    expect(withoutSkipped(entries, ['/rol/']).map((i) => i.id)).toEqual(['/producto/2024/phb#1'])
    expect(withoutSkipped(entries, [])).toHaveLength(2)
  })
})
