import type { World } from '@/utils/worlds'
export type PublicationType = 'book' | 'boxed_set' | 'accessory'

export type PublicationSubtype =
  // 2014 Books
  | 'core_rules'
  | 'supplemental_rules'
  | 'setting'
  | 'adventure'
  // 2024 Books
  | 'rules_expansion'
  | 'player_expansion'
  | 'dungeon_master_expansion'
  | 'adventure_anthology'
  | 'gameplay_expansion'
  | 'adventure_expansion'
  | 'setting_expansion'
  // Boxed Sets
  | 'starter_set'
  | 'rules'
  | 'adventure_setting'
  | 'others'
  // Accessories
  | 'character_sheet'
  | 'screen'
  | 'map_pack'
  | 'card_deck'
  | 'tokens'

export type Edition = '5e' | '2024'

export type Language = 'english' | 'castellano'

export type Store =
  | 'amazon'
  | 'generacion_x'
  | 'juegos_mesa_redonda'
  | 'gog'
  | 'steam'
  | 'instant_gaming'
  | 'fanatical'
  | 'casa_del_libro'
  | 'nextory'
  | 'nosolorol'
  | 'dmsguild'
  | 'drivethrurpg'
  | 'pathfinder_infinite'
  | 'tesoros_de_la_marca'

export interface PurchaseLink {
  store: Store
  url: string
}

export interface SubPublication {
  title: string
  pages?: number
  images?: string[]
}

export interface Publication {
  type: PublicationType
  subtype: PublicationSubtype
  edition: Edition
  title: string
  language?: Language
  // Año, año-mes o día (AAAA, AAAA-MM o AAAA-MM-DD): ver src/utils/partialDates.ts
  date?: string
  item_code?: string
  authors?: string[]
  pages?: number
  publisher?: string
  isbn13?: number
  images?: string[]
  official_url?: string
  wpn_url?: string
  openlibrary_url?: string
  purchase_links?: PurchaseLink[]
  sub_publications?: SubPublication[]
}

// Reseña de un medio de data/review-outlets.json; la nota va en la escala del medio
export interface Review {
  outlet: string
  url: string
  language: Language
  date: string
  author?: string
  score?: number
  summary: string
  spanish_edition?: true
}

export interface ReviewOutlet {
  id: string
  name: string
  url: string
  language: Language
  scale?: number
}

// Anuncio oficial de la edición en castellano, aún sin título (se quita al darla de alta)
export interface SpanishAnnouncement {
  date: string
  source: string
}

export interface Product {
  code: string
  // Mundos en los que transcurre o que describe
  settings?: World[]
  description?: string
  reviews?: Review[]
  spanish_announcement?: SpanishAnnouncement
  publications: Publication[]
}

export interface ProductWithMeta extends Product {
  primaryTitle: string
  primaryEdition: Edition
  primaryType: PublicationType
  primarySubtype: PublicationSubtype
  languages: Language[]
  dateRange: {
    earliest: string | null
    latest: string | null
  }
  slug: string
}

export interface FilterState {
  searchQuery: string
  editions: Edition[]
  types: PublicationType[]
  subtypes: PublicationSubtype[]
  languages: Language[]
}

export interface SortOption {
  field: 'title' | 'date' | 'code'
  direction: 'asc' | 'desc'
}

export interface Category {
  id: string
  name: string
  path: string
  count: number
}
