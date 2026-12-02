// Eventos de Umami. El script solo se carga en producción y fuera de navegadores automatizados
// (`scripts/umami-loader.mjs`): sin él, los atributos no hacen nada y `trackEvent` no envía nada.

// Sección del sitio que acompaña a los eventos (`seccion`), con los mismos nombres que las
// novedades (`scripts/releases.mjs`), para filtrar y desglosar en Umami
export type TrackingSection =
  'libros' | 'videojuegos' | 'merchandising' | 'novelas' | 'comics' | 'cine' | 'rol' | 'ediciones'

type EventData = Record<string, string | undefined>

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void }
  }
}

// Atributos `data-umami-event` de un enlace: Umami envía el evento al pulsarlo
export function eventAttributes(event: string, data: EventData = {}): Record<string, string> {
  const attributes: Record<string, string> = { 'data-umami-event': event }
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) attributes[`data-umami-event-${key}`] = value
  }
  return attributes
}

// Evento enviado desde código, para lo que no es un enlace normal (como reproducir un vídeo)
export function trackEvent(event: string, data: EventData = {}): void {
  const clean = Object.fromEntries(
    Object.entries(data).filter((entry): entry is [string, string] => entry[1] !== undefined)
  )
  try {
    window.umami?.track(event, clean)
  } catch {
    // La analítica nunca debe romper la página
  }
}
