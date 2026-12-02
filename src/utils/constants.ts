export const BASE_PATH = import.meta.env.BASE_URL
// React Router quiere el base path sin la barra final
export const ROUTER_BASENAME = BASE_PATH.endsWith('/') ? BASE_PATH.slice(0, -1) : BASE_PATH
export const SITE_NAME = 'Catálogo D&D 5E'
export const SITE_DESCRIPTION =
  'Catálogo completo de productos Dungeons & Dragons 5ª edición y 5.5 (2024), y de los videojuegos oficiales de D&D'
export const SITE_URL = 'https://catalogodnd.es'
export const OWNER_NAME = 'Julio Carlos Barrera Juez'
export const CONTACT_EMAIL = 'hola@catalogodnd.es'

// Imagen propia para lo que no tiene portada (la de Wikimedia dejó de servirse en 2026)
export const PLACEHOLDER_IMAGE = '/images/sin-portada.svg'

// Helper to get asset paths that work in both dev and prod
export const getAssetPath = (path: string) =>
  `${BASE_PATH}${path.startsWith('/') ? path.slice(1) : path}`

export const EDITIONS = ['5e', '2024'] as const
export const TYPES = ['book', 'boxed_set', 'accessory'] as const
export const LANGUAGES = ['english', 'castellano'] as const

// Subtipos agrupados por tipo de publicación
export const SUBTYPES_BY_TYPE = {
  book: [
    'core_rules',
    'supplemental_rules',
    'setting',
    'adventure',
    'rules_expansion',
    'player_expansion',
    'dungeon_master_expansion',
    'adventure_anthology',
    'gameplay_expansion',
    'adventure_expansion',
    'setting_expansion',
  ],
  boxed_set: ['starter_set', 'rules', 'adventure_setting', 'others'],
  accessory: ['character_sheet', 'screen', 'map_pack', 'card_deck', 'tokens'],
} as const

export const ALL_SUBTYPES = [
  ...SUBTYPES_BY_TYPE.book,
  ...SUBTYPES_BY_TYPE.boxed_set,
  ...SUBTYPES_BY_TYPE.accessory,
] as const
