import { describe, it, expect } from 'vitest'
import {
  itemPath,
  normalizeAdtraction,
  normalizeAwin,
  parseRef,
  saleEvent,
  salesToImport,
  storeIndex,
} from './affiliate-sales.mjs'

// Respuestas de ejemplo con la forma de las APIs (datos inventados)
const adtraction = {
  uniqueId: 'a1b2c3',
  transactionDate: '2026-11-20T18:30:00+0100',
  lastUpdated: '2026-11-28T10:00:00+0100',
  transactionStatus: 1,
  commission: 1.2,
  currency: 'EUR',
  orderValue: 24,
  click: { programId: 1111, programName: 'Juegos de la Mesa Redonda', epi: 'libros:2024/PHB' },
}

const awin = {
  id: 987654,
  advertiserId: 2222,
  commissionStatus: 'approved',
  commissionAmount: { amount: 0.85, currency: 'EUR' },
  saleAmount: { amount: 17, currency: 'EUR' },
  transactionDate: '2026-11-21T09:15:00',
  clickRefs: { clickRef2: 'novelas:el-retorno-de-los-dragones' },
}

const stores = storeIndex({
  AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM: '1111',
  VITE_AFFILIATE_CASA_DEL_LIBRO_PROGRAM: '2222',
})

describe('identificador de clic', () => {
  it('separa sección y ficha', () => {
    expect(parseRef('libros:2024/PHB')).toEqual({ seccion: 'libros', ficha: '2024/PHB' })
    expect(parseRef('rol:dnd-3-5:raro')).toEqual({ seccion: 'rol', ficha: 'dnd-3-5:raro' })
  })

  it('ignora lo que no es del catálogo', () => {
    expect(parseRef(undefined)).toEqual({})
    expect(parseRef('')).toEqual({})
    expect(parseRef('campaña-x')).toEqual({})
    expect(parseRef('blog:x')).toEqual({})
    expect(parseRef('libros:')).toEqual({})
  })

  it('da la ruta de la ficha de cada sección', () => {
    expect(itemPath('libros', '2024/PHB')).toBe('/producto/2024/phb')
    expect(itemPath('libros', '2014/XGtE')).toBe('/producto/2014/xgte')
    expect(itemPath('novelas', 'homeland')).toBe('/novela/homeland')
    expect(itemPath('rol', 'pathfinder-2e/core')).toBe('/rol/pathfinder-2e/core')
    expect(itemPath('ediciones', 'dnd-3-5/phb')).toBe('/ediciones/dnd-3-5/phb')
    expect(itemPath('cine', 'honor-entre-ladrones')).toBe('/cine-y-series/honor-entre-ladrones')
    expect(itemPath('videojuegos', 'bg3')).toBe('/videojuego/bg3')
    expect(itemPath(undefined, undefined)).toBe('/')
  })
})

describe('normalización', () => {
  it('Adtraction: tienda por programa, estado, comisión y ficha del epi', () => {
    expect(normalizeAdtraction(adtraction, stores)).toEqual({
      red: 'adtraction',
      id: 'a1b2c3',
      tienda: 'juegos_mesa_redonda',
      estado: 'aprobada',
      comision: 1.2,
      moneda: 'EUR',
      fecha: '2026-11-20T18:30:00+0100',
      seccion: 'libros',
      ficha: '2024/PHB',
    })
  })

  it('Adtraction: pendiente, rechazada y programa desconocido', () => {
    const pending = normalizeAdtraction({ ...adtraction, transactionStatus: 2 }, stores)
    expect(pending.estado).toBe('pendiente')
    expect(normalizeAdtraction({ ...adtraction, transactionStatus: 5 }, stores).estado).toBe(
      'rechazada'
    )
    const other = normalizeAdtraction(
      { ...adtraction, click: { programId: 9, programName: 'Otra Tienda' } },
      stores
    )
    expect(other.tienda).toBe('otra_tienda')
    expect(other.seccion).toBeUndefined()
  })

  it('Awin: tienda por anunciante y ficha del clickref2', () => {
    expect(normalizeAwin(awin, stores)).toEqual({
      red: 'awin',
      id: '987654',
      tienda: 'casa_del_libro',
      estado: 'aprobada',
      comision: 0.85,
      moneda: 'EUR',
      fecha: '2026-11-21T09:15:00',
      seccion: 'novelas',
      ficha: 'el-retorno-de-los-dragones',
    })
    expect(normalizeAwin({ ...awin, commissionStatus: 'declined' }, stores).estado).toBe(
      'rechazada'
    )
    expect(normalizeAwin({ ...awin, clickRefs: undefined }, stores).seccion).toBeUndefined()
  })
})

describe('qué se importa', () => {
  const approved = normalizeAdtraction(adtraction, stores)
  const pending = normalizeAdtraction(
    { ...adtraction, uniqueId: 'p', transactionStatus: 2 },
    stores
  )
  const sale = normalizeAwin(awin, stores)

  it('solo aprobadas, con comisión, sin repetir las importadas', () => {
    expect(salesToImport([approved, pending, sale], [])).toEqual([approved, sale])
    expect(salesToImport([approved, pending, sale], ['adtraction:a1b2c3'])).toEqual([sale])
    expect(salesToImport([approved, sale], ['adtraction:a1b2c3', 'awin:987654'])).toEqual([])
    expect(salesToImport([{ ...sale, comision: 0 }], [])).toEqual([])
    expect(salesToImport([sale, sale], [])).toEqual([sale])
  })

  it('una pendiente que se aprueba después se importa una vez', () => {
    expect(salesToImport([pending], [])).toEqual([])
    const later = { ...pending, estado: 'aprobada' }
    expect(salesToImport([later], [])).toEqual([later])
    expect(salesToImport([later], ['adtraction:p'])).toEqual([])
  })
})

describe('evento «venta»', () => {
  it('lleva ingreso, fecha real, ruta de la ficha y etiqueta', () => {
    const { payload } = saleEvent(normalizeAdtraction(adtraction, stores), 'web-1')
    expect(payload).toEqual({
      website: 'web-1',
      hostname: 'catalogodnd.es',
      url: '/producto/2024/phb',
      name: 'venta',
      tag: 'importado',
      timestamp: Date.parse('2026-11-20T17:30:00Z') / 1000,
      data: {
        revenue: 1.2,
        currency: 'EUR',
        tienda: 'juegos_mesa_redonda',
        red: 'adtraction',
        transaccion: 'adtraction:a1b2c3',
        seccion: 'libros',
        ficha: '2024/PHB',
      },
    })
  })

  it('sin identificador de clic va a la portada y sin sección', () => {
    const { payload } = saleEvent(normalizeAwin({ ...awin, clickRefs: {} }, stores), 'web-1')
    expect(payload.url).toBe('/')
    expect(payload.data).not.toHaveProperty('seccion')
    expect(payload.data.transaccion).toBe('awin:987654')
    expect(payload.timestamp).toBe(Date.parse('2026-11-21T09:15:00Z') / 1000)
  })
})
