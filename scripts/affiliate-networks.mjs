// Cliente de las APIs de transacciones de Adtraction y Awin, compartido por la importación a Umami
// y el informe mensual. El repositorio y los registros de Actions son públicos: los errores solo
// dicen la red, la ruta y el código, nunca la respuesta, la consulta ni el token.

const DAY = 24 * 60 * 60 * 1000
// Awin no admite consultas de más de 31 días
export const AWIN_MAX_DAYS = 31

export class NetworkError extends Error {
  constructor(network, path, detail) {
    super(`${network} ${detail} en ${path}`)
    this.name = 'NetworkError'
  }
}

async function getJson(fetchImpl, network, path, url, options) {
  const response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(30_000) })
  if (!response.ok) {
    response.body?.cancel?.()
    throw new NetworkError(network, path, `respondió ${response.status}`)
  }
  let body
  try {
    body = await response.json()
  } catch {
    throw new NetworkError(network, path, 'devolvió una respuesta que no es JSON')
  }
  if (Array.isArray(body)) return body
  // Adtraction no devuelve una lista vacía, sino `{ message: 'No transactions found.', status: 200 }`
  if (/^no transactions found/i.test(body?.message ?? '')) return []
  throw new NetworkError(network, path, 'devolvió una forma inesperada')
}

// `2026-11-01T00:00:00` en UTC, sin milisegundos
function utc(date) {
  return date.toISOString().slice(0, 19)
}

// Adtraction v2: todas las transacciones (aprobadas, pendientes y rechazadas) del periodo
export async function fetchAdtraction({ token, from, to, fetchImpl = fetch }) {
  const path = '/v2/partner/transactions/'
  return getJson(fetchImpl, 'Adtraction', path, `https://api.adtraction.net${path}`, {
    method: 'POST',
    headers: { 'X-Token': token, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      fromDate: `${utc(from)}+0000`,
      toDate: `${utc(to)}+0000`,
      transactionStatus: 0,
    }),
  })
}

// Tramos de como mucho 31 días que cubren el periodo
export function awinRanges(from, to) {
  const ranges = []
  for (let start = from.getTime(); start < to.getTime(); start += AWIN_MAX_DAYS * DAY) {
    ranges.push([new Date(start), new Date(Math.min(start + AWIN_MAX_DAYS * DAY, to.getTime()))])
  }
  return ranges
}

// Awin: todas las transacciones del periodo, por tramos (20 consultas por minuto: con 120 días
// son 4, una detrás de otra)
export async function fetchAwin({ token, publisher, from, to, fetchImpl = fetch }) {
  const path = `/publishers/{id}/transactions/`
  const transactions = []
  for (const [start, end] of awinRanges(from, to)) {
    const query = new URLSearchParams({
      startDate: utc(start),
      endDate: utc(end),
      timezone: 'UTC',
      dateType: 'transaction',
    })
    const url = `https://api.awin.com/publishers/${encodeURIComponent(publisher)}/transactions/?${query}`
    transactions.push(
      ...(await getJson(fetchImpl, 'Awin', path, url, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      }))
    )
  }
  return transactions
}
