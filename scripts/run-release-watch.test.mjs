import { describe, it, expect } from 'vitest'
import { catalogIndex } from './release-watch.mjs'
import { runWatch } from './run-release-watch.mjs'

const RSS = `<rss><channel><item><title>Noticia</title><link>https://ddb/1</link>
  <pubDate>Tue, 01 Dec 2026 16:02:14 Z</pubDate></item></channel></rss>`

// Solo responde D&D Beyond; el resto de fuentes falla
const fetchImpl = async (url) =>
  url.includes('dndbeyond')
    ? { ok: true, status: 200, text: async () => RSS }
    : { ok: false, status: 503, body: { cancel() {} } }

const catalog = { index: catalogIndex([]), titles: [] }
const run = (previous) => runWatch({ env: {}, previous, catalog, fetchImpl, log: () => {} })

describe('pasada de la vigilancia', () => {
  it('aísla las fuentes que fallan y se salta Google Books sin clave', async () => {
    const result = await run({})
    expect(result.failed).toEqual(['wpn', 'jmr', 'planeta'])
    expect(result.allFailed).toBe(false)
    expect(result.alert).toContain('Noticia')
    expect(result.alert).toContain(
      'Sin datos de WPN, Juegos de la Mesa Redonda, Minotauro (Planeta)'
    )
  })

  it('la primera pasada guarda el estado y solo avisa de las fuentes caídas', async () => {
    const result = await run(undefined)
    expect(result.state).toHaveProperty(['ddb:https://ddb/1'])
    expect(result.alert).not.toContain('Noticia')
    expect(result.alert).toContain('Sin datos de WPN')
  })

  it('no repite lo que ya estaba en la pasada anterior', async () => {
    const first = await run({})
    const second = await run(first.state)
    expect(second.report).toEqual([])
  })
})
