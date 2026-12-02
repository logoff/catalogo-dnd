// Lógica pura de las ventas de afiliado: normaliza las transacciones de Adtraction y Awin, decide
// cuáles se importan a Umami y construye el evento «venta». Sin red ni variables de entorno: el
// cliente de las redes está en `affiliate-networks.mjs` y la importación, en
// `import-affiliate-sales.mjs`.

export const SITE_HOSTNAME = 'catalogodnd.es'
export const SALE_EVENT = 'venta'
export const IMPORT_TAG = 'importado'
// Ventana de la importación: recoge las ventas que se aprueban semanas después
export const IMPORT_DAYS = 120

// Ruta de la ficha de cada sección a partir del dato de la ficha del evento «comprar»
const SECTION_PATHS = {
  libros: (ficha) => {
    const [edition, code] = ficha.split('/')
    return code ? `/producto/${edition}/${slugify(code)}` : undefined
  },
  videojuegos: (ficha) => `/videojuego/${ficha}`,
  merchandising: (ficha) => `/merchandising/${ficha}`,
  novelas: (ficha) => `/novela/${ficha}`,
  comics: (ficha) => `/comic/${ficha}`,
  cine: (ficha) => `/cine-y-series/${ficha}`,
  rol: (ficha) => `/rol/${ficha}`,
  ediciones: (ficha) => `/ediciones/${ficha}`,
}

export const SECTIONS = Object.keys(SECTION_PATHS)

// Tiendas de cada red con la variable que guarda su ID de programa o anunciante: la misma que
// usa el despliegue (sin el prefijo `VITE_` en Actions; con él, en el `.env` local)
export const NETWORK_STORES = [
  {
    red: 'adtraction',
    tienda: 'generacion_x',
    label: 'Generación X',
    variable: 'AFFILIATE_GENERACION_X_PROGRAM',
  },
  {
    red: 'adtraction',
    tienda: 'juegos_mesa_redonda',
    label: 'Juegos de la Mesa Redonda',
    variable: 'AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM',
  },
  { red: 'adtraction', tienda: 'gog', label: 'GOG', variable: 'AFFILIATE_GOG_PROGRAM' },
  {
    red: 'adtraction',
    tienda: 'nextory',
    label: 'Nextory',
    variable: 'AFFILIATE_NEXTORY_PROGRAM',
  },
  {
    red: 'adtraction',
    tienda: 'nosolorol',
    label: 'NoSoloRol',
    variable: 'AFFILIATE_NOSOLOROL_PROGRAM',
  },
  { red: 'awin', tienda: 'fanatical', label: 'Fanatical', variable: 'AFFILIATE_FANATICAL_PROGRAM' },
  {
    red: 'awin',
    tienda: 'casa_del_libro',
    label: 'Casa del Libro',
    variable: 'AFFILIATE_CASA_DEL_LIBRO_PROGRAM',
  },
]

export const ESTADOS = { aprobada: 'aprobada', pendiente: 'pendiente', rechazada: 'rechazada' }

// La misma conversión que `slugify` de `src/utils/formatters.ts`, que da el slug de los libros
export function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// `<seccion>:<ficha>` → sección y ficha. Un identificador que no sea del catálogo se ignora
export function parseRef(ref) {
  if (typeof ref !== 'string') return {}
  const separator = ref.indexOf(':')
  if (separator < 0) return {}
  const seccion = ref.slice(0, separator)
  const ficha = ref.slice(separator + 1)
  return SECTIONS.includes(seccion) && ficha ? { seccion, ficha } : {}
}

export function itemPath(seccion, ficha) {
  return (seccion && ficha && SECTION_PATHS[seccion]?.(ficha)) || '/'
}

// ID de programa o anunciante → tienda, para cada red
export function storeIndex(env) {
  const index = { adtraction: new Map(), awin: new Map() }
  for (const { red, tienda, variable } of NETWORK_STORES) {
    const id = env[variable] ?? env[`VITE_${variable}`]
    if (id) index[red].set(String(id), tienda)
  }
  return index
}

const ADTRACTION_STATUS = { 1: ESTADOS.aprobada, 2: ESTADOS.pendiente, 5: ESTADOS.rechazada }
const AWIN_STATUS = {
  approved: ESTADOS.aprobada,
  pending: ESTADOS.pendiente,
  declined: ESTADOS.rechazada,
  deleted: ESTADOS.rechazada,
}

function amount(value) {
  const number = typeof value === 'string' ? Number(value) : value
  return Number.isFinite(number) ? Math.round(number * 100) / 100 : 0
}

// Tienda sin ID conocido: el nombre del programa, para que no se pierda la venta
function unknownStore(name, id) {
  return name ? slugify(name).replace(/-/g, '_') : `programa_${id}`
}

export function normalizeAdtraction(transaction, stores) {
  const click = transaction.click ?? {}
  const programId = String(click.programId ?? transaction.programId ?? '')
  return {
    red: 'adtraction',
    id: String(transaction.uniqueId),
    tienda:
      stores.adtraction.get(programId) ??
      unknownStore(click.programName ?? transaction.programName, programId),
    estado: ADTRACTION_STATUS[transaction.transactionStatus] ?? ESTADOS.pendiente,
    comision: amount(transaction.commission),
    moneda: transaction.currency ?? 'EUR',
    fecha: transaction.transactionDate,
    ...parseRef(click.epi ?? transaction.epi),
  }
}

export function normalizeAwin(transaction, stores) {
  const advertiserId = String(transaction.advertiserId ?? '')
  return {
    red: 'awin',
    id: String(transaction.id),
    tienda: stores.awin.get(advertiserId) ?? unknownStore(transaction.advertiserName, advertiserId),
    estado: AWIN_STATUS[transaction.commissionStatus] ?? ESTADOS.pendiente,
    comision: amount(transaction.commissionAmount?.amount),
    moneda: transaction.commissionAmount?.currency ?? 'EUR',
    fecha: transaction.transactionDate,
    ...parseRef(transaction.clickRefs?.clickRef2),
  }
}

// Segundos desde 1970. Las fechas sin zona (Awin, pedido con `timezone=UTC`) se leen en UTC
export function timestamp(date) {
  const value = /(Z|[+-]\d{2}:?\d{2})$/.test(date) ? date : `${date}Z`
  return Math.floor(new Date(value).getTime() / 1000)
}

export function transactionId(sale) {
  return `${sale.red}:${sale.id}`
}

// Ventas que se envían a Umami: aprobadas, con comisión y no importadas antes
export function salesToImport(sales, imported) {
  const done = new Set(imported)
  const seen = new Set()
  return sales.filter((sale) => {
    const id = transactionId(sale)
    if (sale.estado !== ESTADOS.aprobada || !(sale.comision > 0) || done.has(id) || seen.has(id))
      return false
    seen.add(id)
    return true
  })
}

// Carga de `/api/batch` de Umami para una venta. Sin datos del comprador ni del visitante
export function saleEvent(sale, website) {
  const data = {
    revenue: sale.comision,
    currency: sale.moneda,
    tienda: sale.tienda,
    red: sale.red,
    transaccion: transactionId(sale),
  }
  if (sale.seccion) Object.assign(data, { seccion: sale.seccion, ficha: sale.ficha })
  // Amazon junta varias ventas en una fila; las redes con API dan una transacción por venta
  if (sale.unidades > 1) data.unidades = sale.unidades
  return {
    type: 'event',
    payload: {
      website,
      hostname: SITE_HOSTNAME,
      url: itemPath(sale.seccion, sale.ficha),
      name: SALE_EVENT,
      tag: IMPORT_TAG,
      timestamp: timestamp(sale.fecha),
      data,
    },
  }
}
