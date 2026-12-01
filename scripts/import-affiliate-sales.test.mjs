import { describe, it, expect } from 'vitest'
import { importPeriod, runImport } from './import-affiliate-sales.mjs'

const now = new Date('2026-12-01T07:00:00Z')

const env = {
  UMAMI_URL: 'https://umami.test/',
  UMAMI_WEBSITE_ID: 'web-1',
  UMAMI_USERNAME: 'informe',
  UMAMI_PASSWORD: 'clave',
  ADTRACTION_API_TOKEN: 'tok-a',
  AWIN_API_TOKEN: 'tok-w',
  AFFILIATE_AWIN_PUBLISHER: '555',
  AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM: '1111',
  AFFILIATE_CASA_DEL_LIBRO_PROGRAM: '2222',
}

const adtraction = [
  {
    uniqueId: 'a1',
    transactionStatus: 1,
    commission: 1.2,
    currency: 'EUR',
    transactionDate: '2026-11-20T18:30:00+0100',
    click: { programId: 1111, epi: 'libros:2024/PHB' },
  },
  {
    uniqueId: 'a2',
    transactionStatus: 2,
    commission: 3,
    currency: 'EUR',
    transactionDate: '2026-11-25T10:00:00+0100',
    click: { programId: 1111 },
  },
]

const awin = [
  {
    id: 7,
    advertiserId: 2222,
    commissionStatus: 'approved',
    commissionAmount: { amount: 0.85, currency: 'EUR' },
    transactionDate: '2026-11-21T09:15:00',
    clickRefs: { clickRef2: 'novelas:homeland' },
  },
]

const host = (url) => new URL(url).hostname

const json = (body) => ({ ok: true, status: 200, json: async () => body })

// Simula Umami y las dos redes. `imported` son las transacciones que Umami ya tiene
function fakeNetwork({ imported = [] } = {}) {
  const batches = []
  const calls = []
  let awinCalls = 0
  const fetchImpl = async (url, options = {}) => {
    calls.push(url)
    if (url.endsWith('/api/auth/login')) return json({ token: 't' })
    if (url.includes('/event-data/values')) {
      const query = new URL(url).searchParams
      expect(query.get('event')).toBe('venta')
      expect(query.get('propertyName')).toBe('transaccion')
      // Solo el primer tramo devuelve lo ya importado
      return json(
        calls.filter((u) => u.includes('/event-data/values')).length === 1
          ? imported.map((value) => ({ value, total: 1 }))
          : []
      )
    }
    if (url.endsWith('/api/batch')) {
      batches.push({ body: JSON.parse(options.body), headers: options.headers })
      return json({ size: 1, processed: 1, errors: 0 })
    }
    if (host(url) === 'api.adtraction.net') return json(adtraction)
    if (host(url) === 'api.awin.com') return json(awinCalls++ === 0 ? awin : [])
    throw new Error(`URL inesperada ${url}`)
  }
  return { fetchImpl, batches, calls }
}

describe('importación de ventas', () => {
  it('periodo de 120 días', () => {
    const { from, to } = importPeriod(now)
    expect(to).toEqual(now)
    expect((to - from) / 86_400_000).toBe(120)
  })

  it('envía las aprobadas nuevas en un lote, con User-Agent de navegador', async () => {
    const network = fakeNetwork()
    const result = await runImport({ env, now, fetchImpl: network.fetchImpl })
    expect(result.skipped).toEqual([])
    expect(network.batches).toHaveLength(1)
    const [{ body, headers }] = network.batches
    expect(body.map((e) => e.payload.data.transaccion)).toEqual(['adtraction:a1', 'awin:7'])
    expect(body.every((e) => e.type === 'event' && e.payload.tag === 'importado')).toBe(true)
    expect(headers['User-Agent']).toMatch(/^Mozilla\/5\.0/)
    expect(headers).not.toHaveProperty('Authorization')
  })

  it('no repite lo ya importado: la segunda ejecución no envía nada', async () => {
    const network = fakeNetwork({ imported: ['adtraction:a1', 'awin:7'] })
    const result = await runImport({ env, now, fetchImpl: network.fetchImpl })
    expect(result.events).toEqual([])
    expect(network.batches).toEqual([])
  })

  it('lee lo importado por tramos que cubren los 120 días', async () => {
    const network = fakeNetwork()
    await runImport({ env, now, fetchImpl: network.fetchImpl })
    const ranges = network.calls
      .filter((u) => u.includes('/event-data/values'))
      .map((u) => new URL(u).searchParams)
    expect(ranges).toHaveLength(4)
    expect(Number(ranges[0].get('startAt'))).toBe(importPeriod(now).from.getTime())
    expect(Number(ranges.at(-1).get('endAt'))).toBe(now.getTime())
  })

  it('en modo de prueba no envía nada', async () => {
    const network = fakeNetwork()
    const result = await runImport({ env, now, dryRun: true, fetchImpl: network.fetchImpl })
    expect(result.events).toHaveLength(2)
    expect(network.batches).toEqual([])
  })

  it('se salta la red sin token y sigue con la otra', async () => {
    const network = fakeNetwork()
    const result = await runImport({
      env: { ...env, AWIN_API_TOKEN: undefined },
      now,
      fetchImpl: network.fetchImpl,
    })
    expect(result.skipped).toEqual(['Awin'])
    expect(network.calls.some((u) => host(u) === 'api.awin.com')).toBe(false)
    expect(network.batches[0].body.map((e) => e.payload.data.transaccion)).toEqual([
      'adtraction:a1',
    ])
  })

  it('si Umami llega al límite de valores, para sin enviar', async () => {
    const many = Array.from({ length: 100 }, (_, i) => `adtraction:x${i}`)
    const network = fakeNetwork({ imported: many })
    await expect(runImport({ env, now, fetchImpl: network.fetchImpl })).rejects.toThrow(
      'límite de valores'
    )
    expect(network.batches).toEqual([])
  })
})
