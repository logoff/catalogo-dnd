import type { GuideBook, OfficialGuideItem } from '@/utils/spanishGuides'
import type { RpgPurchaseLink } from '@/types/rpg'
import type { TrackingSection } from '@/utils/analytics'

export const SPANISH_GUIDES = [
  { slug: 'rol-en-castellano', title: 'Juegos de rol en castellano a la venta' },
  { slug: 'aventuras-5e-en-castellano', title: 'Aventuras de 5E en castellano' },
  { slug: 'cajas-de-inicio-en-castellano', title: 'Cajas de inicio de rol en castellano' },
] as const

export type SpanishGuideSlug = (typeof SPANISH_GUIDES)[number]['slug']

// Una entrada de la guía: un libro de rol o un producto oficial con su edición en castellano
export interface GuideEntry {
  key: string
  href: string
  title: string
  titleEs: string
  // Línea de contexto: juego, editorial y año
  context: string
  thumbnail: string | null
  links: RpgPurchaseLink[]
  section: TrackingSection
}

export function yearOf(date: string | null): string | null {
  return date ? date.slice(0, 4) : null
}

export function contextLine(...parts: (string | null | undefined)[]): string {
  return parts.filter(Boolean).join(' · ')
}

export function rpgEntry(book: GuideBook, showSystem = true): GuideEntry {
  return {
    key: `${book.system}/${book.slug}`,
    href: book.path,
    title: book.title,
    titleEs: book.titleEs,
    context: contextLine(showSystem ? book.systemName : null, book.publisher, yearOf(book.date)),
    thumbnail: book.thumbnail,
    links: book.links,
    section: 'rol',
  }
}

export function officialEntry(item: OfficialGuideItem): GuideEntry {
  return {
    key: item.code,
    href: item.path,
    title: item.title,
    titleEs: item.titleEs,
    context: contextLine(
      item.edition === '2024' ? 'D&D 5.5E (2024)' : 'D&D 5E (2014)',
      item.publisher,
      yearOf(item.date)
    ),
    thumbnail: item.thumbnail,
    links: item.links,
    section: 'libros',
  }
}
