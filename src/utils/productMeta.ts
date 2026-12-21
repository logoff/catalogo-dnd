import type { ProductWithMeta } from '@/types'
import { firstPublication } from '@/utils/releases'
import { isPast } from './partialDates'
import { announcementText } from './spanishAnnouncement'

// Título y descripción para buscadores de las fichas de 2024: lo que se busca de las novedades es
// si salen en castellano y cuándo, así que el dato va delante y la sinopsis detrás

// Más allá de unos 60 caracteres Google corta el título
const MAX_TITLE = 60

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

// «el 31 de marzo de 2025», «en marzo de 2025» o «en 2025», según la precisión de la fecha
export function datePhrase(date: string): string {
  const [year, month, day] = date.split('-')
  if (!month) return `en ${year}`
  const monthName = MONTHS[Number(month) - 1]
  if (!day) return `en ${monthName} de ${year}`
  return `el ${Number(day)} de ${monthName} de ${year}`
}

export function productMetaTitle(product: ProductWithMeta): string {
  const english = firstPublication(product, 'english')?.title ?? product.primaryTitle
  const spanish = firstPublication(product, 'castellano')?.title
  if (!spanish) return `${english} (D&D 2024): ¿sale en castellano?`
  const full =
    spanish === english ? `${english} en castellano` : `${english} en castellano: ${spanish}`
  return full.length <= MAX_TITLE ? full : `${english} (D&D 2024) en castellano`
}

// `today` es el día del build (AAAA-MM-DD): decide entre «salió» y «sale»
export function productMetaLead(product: ProductWithMeta, today: string): string {
  const english = firstPublication(product, 'english')
  const spanish = firstPublication(product, 'castellano')
  const publisher = spanish?.publisher ? ` (${spanish.publisher})` : ''
  let lead: string
  if (spanish?.date) {
    // Una fecha solo con año o mes cuenta como salida cuando ese periodo ha terminado
    const verb = isPast(spanish.date, today) ? 'Salió' : 'Sale'
    lead = `${verb} en castellano ${datePhrase(spanish.date)}${publisher}.`
  } else if (spanish) {
    lead = `Anunciado en castellano${publisher}, aún sin fecha.`
  } else if (product.spanish_announcement) {
    lead = `${announcementText(datePhrase(product.spanish_announcement.date).replace(/^(el|en) /, ''))}.`
  } else {
    lead = 'Aún sin edición en castellano anunciada.'
  }
  if (english?.date) lead += ` En inglés: ${datePhrase(english.date).replace(/^(el|en) /, '')}.`
  return lead
}

export function productMetaDescription(product: ProductWithMeta, today: string): string {
  const lead = productMetaLead(product, today)
  const synopsis = product.description?.trim().split(/\n/)[0].trim()
  return synopsis ? `${lead} ${synopsis}` : lead
}
