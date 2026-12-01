// Cliente mínimo de la API del Umami propio: inicio de sesión, consultas de un sitio y envío de
// eventos por lotes. Los errores solo llevan la ruta y el código, nunca la respuesta ni la consulta.

// Umami descarta los eventos de User-Agent de bot: se envían con uno de navegador
export const BROWSER_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 CatalogoDnD/1.0'

export class UmamiError extends Error {
  constructor(path, status) {
    super(`Umami respondió ${status} en ${path}`)
    this.name = 'UmamiError'
    this.status = status
  }
}

export function createUmamiClient({ url, website, fetchImpl = fetch }) {
  const base = url.replace(/\/$/, '')
  let auth = {}

  async function request(path, options = {}) {
    const response = await fetchImpl(`${base}/api${path}`, {
      ...options,
      headers: { Accept: 'application/json', ...auth, ...options.headers },
      signal: AbortSignal.timeout(30_000),
    })
    if (!response.ok) {
      response.body?.cancel?.()
      throw new UmamiError(path.split('?')[0], response.status)
    }
    return response.json()
  }

  return {
    async login(username, password) {
      const { token } = await request('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      auth = { Authorization: `Bearer ${token}` }
    },

    // Consulta de un sitio con un rango en milisegundos
    get(path, { startAt, endAt }, params = {}) {
      const query = new URLSearchParams({
        startAt: String(startAt),
        endAt: String(endAt),
        ...params,
      })
      return request(`/websites/${website}${path}?${query}`)
    },

    // `/api/batch` no pide sesión: se envía sin la cabecera de autenticación
    async sendBatch(events) {
      const response = await fetchImpl(`${base}/api/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': BROWSER_USER_AGENT },
        body: JSON.stringify(events),
        signal: AbortSignal.timeout(30_000),
      })
      if (!response.ok) {
        response.body?.cancel?.()
        throw new UmamiError('/batch', response.status)
      }
      const result = await response.json().catch(() => ({}))
      if (result.errors) throw new Error(`Umami rechazó ${result.errors} eventos del lote`)
      return result
    },
  }
}
