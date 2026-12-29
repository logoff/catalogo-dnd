import type { RpgBook, RpgBookKind, RpgEdition, RpgPurchaseLink, RpgSystem } from '@/types/rpg'
import type { ProductWithMeta, PublicationSubtype, PurchaseLink } from '@/types'
import { compareDates } from './partialDates.ts'
import { bookPath, isDndEdition, isOtherGame, mainCover, systemPath, thumbnailOf } from './rpg.ts'

// Guías de compra en castellano (/guias/rol-en-castellano, /guias/aventuras-5e-en-castellano y
// /guias/cajas-de-inicio-en-castellano). Lo que llevan de otros juegos de rol se calcula en el build
// (virtual:spanish-guides) con estas funciones, porque el índice de rol no lleva enlaces de compra.

// Un libro de rol con su edición en castellano a la venta, con lo justo para pintarlo
export interface GuideBook {
  slug: string
  system: string
  // Nombre de la edición del juego a la que pertenece
  systemName: string
  kind: RpgBookKind
  // Título original y título en castellano (el de la edición, o el original si no cambia)
  title: string
  titleEs: string
  publisher: string
  date: string | null
  path: string
  thumbnail: string | null
  links: RpgPurchaseLink[]
}

// Una edición de un juego con libros a la venta en castellano
export interface GuideSystem {
  slug: string
  name: string
  path: string
  count: number
}

// Un juego (familia de sistemas) con libros a la venta en castellano
export interface GuideGame {
  family: string
  // false en el bloque de otras familias
  dndFamily: boolean
  // Ediciones del juego con algo a la venta, de la que más libros tiene a la que menos
  systems: GuideSystem[]
  count: number
  // Por dónde empezar: la caja de inicio más reciente o, si no hay, el básico más reciente
  start: GuideBook | null
}

export interface SpanishGuidesData {
  games: GuideGame[]
  // Aventuras de otras editoriales para 5E, 5.5E y Tales of the Valiant
  adventures: GuideBook[]
  // Cajas de inicio de todos los juegos de /rol
  starters: GuideBook[]
}

// Sistemas cuyas aventuras de otras editoriales entran en la guía de aventuras de 5E
export const FIFTH_EDITION_SYSTEMS = ['dnd-5e-2014', 'dnd-5e-2024', 'tales-of-the-valiant']

// A la venta en castellano: edición en castellano con algún enlace de compra. Los enlaces solo se
// ponen si el producto está a la venta y se revisan cada mes
export function onSaleInSpanish(edition: Pick<RpgEdition, 'language' | 'purchase_links'>): boolean {
  return edition.language === 'castellano' && (edition.purchase_links?.length ?? 0) > 0
}

// La edición en castellano a la venta más reciente de un libro, si tiene alguna
export function spanishEditionOnSale(book: RpgBook): RpgEdition | undefined {
  return book.editions.filter(onSaleInSpanish).sort((a, b) => compareDates(b.date, a.date))[0]
}

export function toGuideBook(book: RpgBook, systems: RpgSystem[]): GuideBook | null {
  const edition = spanishEditionOnSale(book)
  if (!edition) return null
  const cover = edition.cover ?? mainCover(book)
  return {
    slug: book.slug,
    system: book.system,
    systemName: systems.find((s) => s.slug === book.system)?.name ?? book.system,
    kind: book.kind,
    title: book.title,
    titleEs: edition.title ?? book.title_es ?? book.title,
    publisher: edition.publisher,
    date: edition.date ?? null,
    path: bookPath(book, systems),
    thumbnail: cover ? thumbnailOf(cover) : null,
    links: edition.purchase_links ?? [],
  }
}

// Del más reciente al más antiguo; sin fecha, al final; a igual fecha, por título
export function compareGuideBooks(a: GuideBook, b: GuideBook): number {
  return compareDates(b.date, a.date) || a.titleEs.localeCompare(b.titleEs, 'es')
}

export function startBook(books: GuideBook[]): GuideBook | null {
  const pick = (kind: RpgBookKind) =>
    books.filter((b) => b.kind === kind).sort(compareGuideBooks)[0]
  return pick('starter') ?? pick('core') ?? null
}

export function buildSpanishGuides(systems: RpgSystem[], books: RpgBook[]): SpanishGuidesData {
  // Solo /rol: las ediciones anteriores de D&D no se venden en castellano
  const rol = new Map(systems.filter((s) => !isDndEdition(s)).map((s) => [s.slug, s]))
  const onSale = books
    .filter((book) => rol.has(book.system))
    .map((book) => toGuideBook(book, systems))
    .filter((book): book is GuideBook => book !== null)

  const byFamily = new Map<string, GuideBook[]>()
  for (const book of onSale) {
    const family = rol.get(book.system)!.family
    byFamily.set(family, [...(byFamily.get(family) ?? []), book])
  }

  const games = [...byFamily].map(([family, familyBooks]): GuideGame => {
    const counts = new Map<string, number>()
    for (const book of familyBooks) counts.set(book.system, (counts.get(book.system) ?? 0) + 1)
    const gameSystems = [...counts]
      .map(([slug, count]) => {
        const system = rol.get(slug)!
        return { slug, name: system.name, path: systemPath(system), count }
      })
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'))
    return {
      family,
      dndFamily: !isOtherGame(rol.get(gameSystems[0].slug)!),
      systems: gameSystems,
      count: familyBooks.length,
      start: startBook(familyBooks),
    }
  })
  games.sort(
    (a, b) => b.count - a.count || a.systems[0].name.localeCompare(b.systems[0].name, 'es')
  )

  return {
    games,
    adventures: onSale
      .filter((b) => b.kind === 'adventure' && FIFTH_EDITION_SYSTEMS.includes(b.system))
      .sort(compareGuideBooks),
    starters: onSale.filter((b) => b.kind === 'starter').sort(compareGuideBooks),
  }
}

// Un producto oficial de 2014 o 2024 con su publicación en castellano a la venta
export interface OfficialGuideItem {
  code: string
  edition: '2014' | '2024'
  title: string
  titleEs: string
  publisher: string
  date: string | null
  path: string
  thumbnail: string | null
  links: PurchaseLink[]
}

export const OFFICIAL_ADVENTURE_SUBTYPES: PublicationSubtype[] = [
  'adventure',
  'adventure_anthology',
  'adventure_expansion',
  'adventure_setting',
]

export const OFFICIAL_STARTER_SUBTYPES: PublicationSubtype[] = ['starter_set']

// Productos oficiales con publicación en castellano a la venta de los subtipos pedidos, del más
// reciente al más antiguo
export function officialOnSale(
  products: ProductWithMeta[],
  subtypes: PublicationSubtype[]
): OfficialGuideItem[] {
  return products
    .flatMap((product): OfficialGuideItem[] => {
      const spanish = product.publications
        .filter(
          (p) =>
            p.language === 'castellano' &&
            subtypes.includes(p.subtype) &&
            (p.purchase_links?.length ?? 0) > 0
        )
        .sort((a, b) => compareDates(b.date, a.date))[0]
      if (!spanish) return []
      const edition = product.primaryEdition === '2024' ? '2024' : '2014'
      const english = product.publications.find((p) => p.language === 'english')
      const image = spanish.images?.[0]
      return [
        {
          code: product.code,
          edition,
          title: english?.title ?? product.primaryTitle,
          titleEs: spanish.title,
          publisher: spanish.publisher ?? 'Wizards of the Coast',
          date: spanish.date ?? null,
          path: `/producto/${edition}/${product.code.toLowerCase()}`,
          thumbnail: image ? image.replace(/\.webp$/, '-thumb.webp') : null,
          links: spanish.purchase_links ?? [],
        },
      ]
    })
    .sort((a, b) => compareDates(b.date, a.date) || a.titleEs.localeCompare(b.titleEs, 'es'))
}
