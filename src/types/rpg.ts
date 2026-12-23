import type { World } from '../utils/worlds.ts'
import type { PurchaseLink } from './index'

// Enlace de compra; variant dice qué se vende cuando una edición tiene varios de la misma tienda
export interface RpgPurchaseLink extends PurchaseLink {
  variant?: string
}

// license: texto legal que permite publicar; reference_document: reglas publicadas bajo una
// licencia (SRD); community_license: licencia de un editor para su propio juego
export type LicenseKind = 'license' | 'reference_document' | 'community_license'

export interface LicenseLink {
  label: string
  url: string
}

export interface License {
  slug: string
  name: string
  // Nombre corto para etiquetas y filtros (OGL 1.0a, SRD 5.1, ORC…)
  short_name?: string
  kind: LicenseKind
  holder: string
  date: string
  // Explicación propia: qué es, qué permite y qué no
  description: string
  links: LicenseLink[]
  // Solo en documentos de referencia: licencias bajo las que se publican
  published_under?: { license: string; since?: string }[]
  status_notes?: { date: string; text: string; source: string }[]
  // Solo en documentos de referencia: avisos que exige su licencia al citarlos literalmente
  notices?: LicenseNotice[]
  // Solo en licencias que exigen incluir su texto (OGL 1.0a), hasta el encabezado de la Section 15
  full_text?: string
  // Primera línea de la Section 15 de la propia licencia
  copyright_notice?: string
}

// Frase de atribución de CC-BY o línea de la Section 15 de la OGL de un documento de referencia
export interface LicenseNotice {
  license: string
  version?: string
  language: 'english' | 'castellano'
  text: string
}

// revision: revisión con cambios menores; compatible: reescrito, pero en general compatible;
// major_rewrite: cambio mayor de reglas; inspiration: inspiración, sin compatibilidad
export type DerivationKind = 'revision' | 'compatible' | 'major_rewrite' | 'inspiration'

export interface Derivation {
  system: string
  kind: DerivationKind
  // Licencia a través de la que deriva, si la hay
  via_license?: string
  // Matiza la relación; obligatoria en las de inspiración
  note?: string
}

export interface SystemLicense {
  license: string
  // Fecha o versión desde la que la usa (por ejemplo, «Remaster»)
  since?: string
  note?: string
}

// Una edición concreta de un juego (Pathfinder 1E y 2E son sistemas distintos)
export type RpgMovement = 'osr' | 'nsr'

export interface RpgSystem {
  slug: string
  name: string
  // Agrupa las ediciones del mismo juego
  family: string
  publisher: string
  date: string
  description: string
  features: string[]
  // Vacío si no tiene licencia abierta
  licenses: SystemLicense[]
  derived_from?: Derivation[]
  // Movimiento OSR o NSR; nunca en las ediciones de D&D
  movement?: RpgMovement
  // Editoriales de la línea propia de un juego OSR o NSR si hay más de una, o editoriales con licencia
  // de un juego del bloque de otros juegos de rol (por defecto, publisher)
  line_publishers?: string[]
  // false en el bloque de otros juegos de rol; sin el campo, el sistema es de la familia de D&D
  dnd_family?: false
  // Edición oficial de D&D; si no tiene official_catalog, va en la sección de ediciones anteriores
  official?: boolean
  // Solo en los sistemas de D&D: ruta del catálogo oficial del sitio, sin duplicar sus libros
  official_catalog?: '/2014' | '/2024'
  links: LicenseLink[]
}

export type RpgBookKind = 'core' | 'starter' | 'supplement' | 'adventure' | 'setting' | 'other'

// El catalán solo en las ediciones de Devir de otros juegos de rol
export type RpgLanguage = 'english' | 'castellano' | 'catalan'

export type RpgFormat = 'hardcover' | 'paperback' | 'boxed_set' | 'screen' | 'accessory' | 'pdf'

export interface RpgEdition {
  language: RpgLanguage
  // Solo si cambia respecto al título original
  title?: string
  publisher: string
  date?: string
  format?: RpgFormat
  isbn13?: number
  cover?: string
  // Fuente de la edición, cuando no es la misma que la del libro
  source?: string
  purchase_links?: RpgPurchaseLink[]
  // Copia gratuita liberada por la editorial (Codex de la Marca); no es una tienda
  free_download?: string
  // Campaña de micromecenazgo de la edición (conseguida o abierta)
  crowdfunding?: RpgCrowdfunding
}

export type CrowdfundingPlatform =
  | 'verkami'
  | 'kickstarter'
  | 'gamefound'
  | 'backerkit'
  | 'lanzanos'
  | 'ulule'
  // Mecenazgo en la tienda de la propia editorial (Nosolorol, The Hills Press…)
  | 'editorial'

export interface RpgCrowdfunding {
  platform: CrowdfundingPlatform
  url: string
  // Fecha de cierre (AAAA-MM-DD)
  end: string
}

export interface RpgBook {
  slug: string
  system: string
  title: string
  title_es?: string
  kind: RpgBookKind
  // Mundos en los que transcurre o que describe
  settings?: World[]
  // Creador original del mundo que firma el libro por su cuenta (SETTING_CREATORS)
  creator?: string
  // Básico o caja de inicio de un sistema grande
  core?: boolean
  // Solo si no usa las licencias de su sistema: otra licencia, o «none» si solo se declara
  // compatible
  license?: string
  description: string
  source: string
  editions: RpgEdition[]
}

export interface RpgBookWithMeta extends RpgBook {
  // Título de la edición en castellano más reciente, o title_es
  titleEs: string | null
  // Fecha de la edición original (la primera en inglés o, si no la hay, la primera de todas)
  originalDate: string | null
  // Fecha de la primera edición en castellano
  spanishDate: string | null
  // Fecha de la edición más reciente, para ordenar
  latestDate: string | null
  spanish: boolean
  // Licencias que se le aplican: la propia o las de su sistema; vacío si no usa ninguna
  licenses: string[]
  publishers: string[]
  // Títulos y editoriales, en minúsculas y sin tildes
  searchText: string
  // Movimiento de su sistema (OSR o NSR), o null si no tiene
  movement: RpgMovement | null
}

// Lo que el listado sabe de cada libro, sin descripción ni ediciones (virtual:rpg-index)
export interface RpgBookSummary extends Pick<
  RpgBookWithMeta,
  | 'slug'
  | 'system'
  | 'title'
  | 'titleEs'
  | 'kind'
  | 'settings'
  | 'creator'
  | 'originalDate'
  | 'spanishDate'
  | 'latestDate'
  | 'spanish'
  | 'licenses'
  | 'publishers'
  | 'searchText'
  | 'movement'
> {
  // Miniatura de la portada principal
  thumbnail: string | null
}

// Licencias y sistemas son pocos y los necesitan el listado, los filtros y las fichas: van
// enteros en el índice
export interface RpgIndex {
  licenses: License[]
  systems: RpgSystem[]
  books: RpgBookSummary[]
}
