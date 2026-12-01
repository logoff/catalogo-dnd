import { describe, it, expect, vi } from 'vitest'
import { awinRanges, fetchAdtraction, fetchAwin } from './affiliate-networks.mjs'

const from = new Date('2026-08-03T00:00:00Z')
const to = new Date('2026-12-01T00:00:00Z')

function reply(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => {
      if (typeof body === 'string') throw new SyntaxError('no es JSON')
      return body
    },
  }
}

describe('Adtraction', () => {
  it('pide todas las transacciones del periodo con el token en la cabecera', async () => {
    const fetchImpl = vi.fn(async () => reply(200, [{ uniqueId: 'a' }]))
    expect(await fetchAdtraction({ token: 'secreto', from, to, fetchImpl })).toEqual([
      { uniqueId: 'a' },
    ])
    const [url, options] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://api.adtraction.net/v2/partner/transactions/')
    expect(options.method).toBe('POST')
    expect(options.headers['X-Token']).toBe('secreto')
    expect(JSON.parse(options.body)).toEqual({
      fromDate: '2026-08-03T00:00:00+0000',
      toDate: '2026-12-01T00:00:00+0000',
      transactionStatus: 0,
    })
  })

  it('un 401 da un error con la red, la ruta y el código, sin el token', async () => {
    const fetchImpl = async () => reply(401, { message: 'token secreto inválido' })
    const error = await fetchAdtraction({ token: 'secreto', from, to, fetchImpl }).catch((e) => e)
    expect(error.message).toBe('Adtraction respondió 401 en /v2/partner/transactions/')
    expect(error.message).not.toContain('secreto')
  })

  it('sin transacciones devuelve una lista vacía', async () => {
    const fetchImpl = async () => reply(200, { message: 'No transactions found.', status: 200 })
    expect(await fetchAdtraction({ token: 't', from, to, fetchImpl })).toEqual([])
  })

  it('una forma inesperada da error', async () => {
    const shape = await fetchAdtraction({
      token: 't',
      from,
      to,
      fetchImpl: async () => reply(200, { transactions: [] }),
    }).catch((e) => e)
    expect(shape.message).toBe(
      'Adtraction devolvió una forma inesperada en /v2/partner/transactions/'
    )
    const html = await fetchAdtraction({
      token: 't',
      from,
      to,
      fetchImpl: async () => reply(200, '<html>'),
    }).catch((e) => e)
    expect(html.message).toContain('no es JSON')
  })
})

describe('Awin', () => {
  it('parte el periodo en tramos de 31 días como mucho', () => {
    const ranges = awinRanges(from, to)
    expect(ranges).toHaveLength(4)
    expect(ranges[0][0]).toEqual(from)
    expect(ranges.at(-1)[1]).toEqual(to)
    for (const [start, end] of ranges) {
      expect(end - start).toBeLessThanOrEqual(31 * 24 * 60 * 60 * 1000)
    }
  })

  it('junta las transacciones de todos los tramos', async () => {
    let call = 0
    const fetchImpl = vi.fn(async () => reply(200, [{ id: ++call }]))
    const result = await fetchAwin({ token: 'secreto', publisher: '123', from, to, fetchImpl })
    expect(result.map((t) => t.id)).toEqual([1, 2, 3, 4])
    const [url, options] = fetchImpl.mock.calls[0]
    const parsed = new URL(url)
    expect(parsed.origin + parsed.pathname).toBe(
      'https://api.awin.com/publishers/123/transactions/'
    )
    expect(parsed.searchParams.get('startDate')).toBe('2026-08-03T00:00:00')
    expect(parsed.searchParams.get('endDate')).toBe('2026-09-03T00:00:00')
    expect(parsed.searchParams.get('timezone')).toBe('UTC')
    expect(options.headers.Authorization).toBe('Bearer secreto')
  })

  it('un error no lleva el ID de publisher ni el token', async () => {
    const error = await fetchAwin({
      token: 'secreto',
      publisher: '123',
      from,
      to,
      fetchImpl: async () => reply(401, {}),
    }).catch((e) => e)
    expect(error.message).toBe('Awin respondió 401 en /publishers/{id}/transactions/')
  })
})
