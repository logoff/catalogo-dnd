import type { SpanishGuidesData } from '@/utils/spanishGuides'

// Como el índice de rol, los datos de las guías de compra en castellano son un trozo aparte: el
// servidor los carga antes de pintar (entry-server.tsx) y el navegador los precarga en sus rutas
// antes de hidratar (main.tsx), así que las guías leen siempre de esta caché

export const SPANISH_GUIDE_PATHS = [
  '/guias/rol-en-castellano',
  '/guias/aventuras-5e-en-castellano',
  '/guias/cajas-de-inicio-en-castellano',
]

let cached: SpanishGuidesData | null = null

export function getSpanishGuides(): SpanishGuidesData | null {
  return cached
}

export async function loadSpanishGuides(): Promise<SpanishGuidesData> {
  if (!cached) cached = (await import('virtual:spanish-guides')).default
  return cached
}

export async function preloadSpanishGuidesRoute(pathname: string): Promise<void> {
  if (SPANISH_GUIDE_PATHS.includes(pathname.replace(/\/$/, ''))) await loadSpanishGuides()
}
