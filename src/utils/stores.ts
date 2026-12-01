import type { Store } from '@/types'

interface StoreConfig {
  label: string
  // Convierte la URL del producto en un enlace de afiliado. Sin definir, se usa la URL tal cual.
  // `ref` es el identificador de clic (`<seccion>:<ficha>`) en las redes que lo admiten
  affiliate?: (url: string, ref?: string) => string
  // Tienda sin programa de afiliados: su enlace no se marca como patrocinado
  unaffiliated?: true
}

// Los IDs de afiliado no se guardan en el repositorio: llegan en el build como variables
// de entorno (secretos del repositorio en el despliegue, `.env` en local). Sin ellas, los
// enlaces se publican sin afiliado.
const env = import.meta.env

export function amazonAffiliate(tag?: string): StoreConfig['affiliate'] {
  return tag ? (url) => withParam(url, 'tag', tag) : undefined
}

// Awin: el ID del anunciante (programa) y el del publisher son necesarios
export function awinAffiliate(
  advertiserId?: string,
  publisherId?: string
): StoreConfig['affiliate'] {
  if (!advertiserId || !publisherId) return undefined
  // `clickref2` y no `clickref`: este último llega a la página de la tienda
  return (url, ref) =>
    `https://www.awin1.com/cread.php?${new URLSearchParams({ awinmid: advertiserId, awinaffid: publisherId, ...(ref && { clickref2: clickRef(ref) }), ued: url })}`
}

// Instant Gaming: programa propio, basta con añadir el código de referido a cualquier URL
export function instantGamingAffiliate(referral?: string): StoreConfig['affiliate'] {
  return referral ? (url) => withParam(url, 'igr', referral) : undefined
}

// DriveThru (Roll20): el mismo ID de afiliado vale en DMsGuild, DriveThruRPG y sus webs
// hermanas, añadido a cualquier URL con `affiliate_id`
export function driveThruAffiliate(id?: string): StoreConfig['affiliate'] {
  return id ? (url) => withParam(url, 'affiliate_id', id) : undefined
}

export function adtractionAffiliate(
  programId?: string,
  channelId?: string
): StoreConfig['affiliate'] {
  if (!programId || !channelId) return undefined
  // Dominio genérico de Adtraction: redirige al dominio de seguimiento propio de cada tienda
  return (url, ref) =>
    `https://track.adtraction.com/t/t?${new URLSearchParams({ a: programId, as: channelId, t: '2', tk: '1', ...(ref && { epi: clickRef(ref) }), url })}`
}

// Identificador de clic: sección y ficha, nunca datos del visitante. Se recorta por prudencia,
// porque ninguna de las dos redes documenta un límite
export const CLICK_REF_MAX = 50

function clickRef(ref: string): string {
  return ref.slice(0, CLICK_REF_MAX)
}

export const STORES: Record<Store, StoreConfig> = {
  amazon: {
    label: 'Amazon',
    affiliate: amazonAffiliate(env.VITE_AFFILIATE_AMAZON_TAG),
  },
  generacion_x: {
    label: 'Generación X',
    affiliate: adtractionAffiliate(
      env.VITE_AFFILIATE_GENERACION_X_PROGRAM,
      env.VITE_AFFILIATE_ADTRACTION_CHANNEL
    ),
  },
  juegos_mesa_redonda: {
    label: 'Juegos de la Mesa Redonda',
    affiliate: adtractionAffiliate(
      env.VITE_AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM,
      env.VITE_AFFILIATE_ADTRACTION_CHANNEL
    ),
  },
  gog: {
    label: 'GOG',
    affiliate: adtractionAffiliate(
      env.VITE_AFFILIATE_GOG_PROGRAM,
      env.VITE_AFFILIATE_ADTRACTION_CHANNEL
    ),
  },
  // Steam no tiene programa de afiliados: se enlaza sin comisión
  steam: {
    label: 'Steam',
  },
  instant_gaming: {
    label: 'Instant Gaming',
    affiliate: instantGamingAffiliate(env.VITE_AFFILIATE_INSTANT_GAMING_REFERRAL),
  },
  fanatical: {
    label: 'Fanatical',
    affiliate: awinAffiliate(
      env.VITE_AFFILIATE_FANATICAL_PROGRAM,
      env.VITE_AFFILIATE_AWIN_PUBLISHER
    ),
  },
  casa_del_libro: {
    label: 'Casa del Libro',
    affiliate: awinAffiliate(
      env.VITE_AFFILIATE_CASA_DEL_LIBRO_PROGRAM,
      env.VITE_AFFILIATE_AWIN_PUBLISHER
    ),
  },
  // Tienda de la editorial Nosolorol, que vende también rol de otras editoriales: solo en la
  // sección de otros juegos de rol
  nosolorol: {
    label: 'NoSoloRol',
    affiliate: adtractionAffiliate(
      env.VITE_AFFILIATE_NOSOLOROL_PROGRAM,
      env.VITE_AFFILIATE_ADTRACTION_CHANNEL
    ),
  },
  // Suscripción de ebooks y audiolibros: solo para las novelas que tiene en su catálogo
  nextory: {
    label: 'Nextory',
    affiliate: adtractionAffiliate(
      env.VITE_AFFILIATE_NEXTORY_PROGRAM,
      env.VITE_AFFILIATE_ADTRACTION_CHANNEL
    ),
  },
  // PDF e impresión bajo demanda de los libros antiguos de Wizards (D&D Classics)
  dmsguild: {
    label: 'DMsGuild',
    affiliate: driveThruAffiliate(env.VITE_AFFILIATE_DRIVETHRU_ID),
  },
  // PDF e impresión bajo demanda de otras editoriales: solo en la sección de otros juegos de rol
  drivethrurpg: {
    label: 'DriveThruRPG',
    affiliate: driveThruAffiliate(env.VITE_AFFILIATE_DRIVETHRU_ID),
  },
  // PDF de Paizo (Pathfinder y Starfinder) de la web hermana de DriveThruRPG, con el mismo ID de
  // afiliado: solo en las ediciones en inglés de esos juegos
  pathfinder_infinite: {
    label: 'Pathfinder Infinite',
    affiliate: driveThruAffiliate(env.VITE_AFFILIATE_DRIVETHRU_ID),
  },
  // Tienda del grupo La Marca del Este, sin afiliado: solo en los libros de sus juegos
  tesoros_de_la_marca: {
    label: 'Tesoros de la Marca',
    unaffiliated: true,
  },
}

export function withParam(url: string, name: string, value: string): string {
  const parsed = new URL(url)
  parsed.searchParams.set(name, value)
  return parsed.toString()
}

export function getPurchaseUrl(store: Store, url: string, ref?: string): string {
  return STORES[store].affiliate?.(url, ref) ?? url
}
