import { describe, it, expect } from 'vitest'
import {
  amazonReturns,
  amazonRows,
  amazonSales,
  asinsIn,
  catalogItem,
  monthEnd,
  parseCsv,
} from './amazon-sales.mjs'
import { asinIndex } from './import-amazon-sales.mjs'
import { saleEvent } from './affiliate-sales.mjs'

// Columnas reales del informe «Producto vinculado»; las cifras son inventadas
const HEADER =
  'Date,Category,Product Title,ASIN,Clicks,Indirect Items Ordered,Direct Items Ordered,Items Ordered,Direct Conversion Rate,Order Quantity,Product Conversion Rate,Order Conversion Rate,Commission Rate,Ordered Revenue,Items Shipped,Items Returned,Items Shipped Revenue,Items Shipped Earnings,Items Returned Revenue,Items Returned Earnings,Total Earnings'
const row = (date, title, asin, earnings, ordered = '1.0', shipped = ordered) =>
  `${date},Libros,${title},${asin},10.0,0.0,${ordered},${ordered},10,1.0,10,10,3.5,30.0,${shipped},0.0,30.0,${earnings},0.0,0.0,${earnings}`

const CSV = [
  HEADER,
  row('11-30-2026', '"Player\'s Handbook, 2024"', 'PHB0000001', '1.05'),
  row('11-30-2026', '-', 'Other', '2.18', '3.0'),
  row('11-30-2026', 'Sin ventas', 'ZERO000001', '0.0', '0.0'),
  '',
].join('\r\n')

describe('CSV de Amazon', () => {
  it('lee comillas y comas dentro de un campo', () => {
    expect(parseCsv('a,"b, c","d ""e"""\n1,2,3\n')).toEqual([
      ['a', 'b, c', 'd "e"'],
      ['1', '2', '3'],
    ])
  })

  it('saca fecha, ASIN, título y comisión neta', () => {
    expect(amazonRows(String.fromCharCode(0xfeff) + CSV)).toEqual([
      {
        fecha: '2026-11-30',
        asin: 'PHB0000001',
        titulo: "Player's Handbook, 2024",
        comision: 1.05,
        unidades: 1,
        devolucion: 0,
      },
      {
        fecha: '2026-11-30',
        asin: 'Other',
        titulo: '-',
        comision: 2.18,
        unidades: 3,
        devolucion: 0,
      },
      {
        fecha: '2026-11-30',
        asin: 'ZERO000001',
        titulo: 'Sin ventas',
        comision: 0,
        unidades: 0,
        devolucion: 0,
      },
    ])
  })

  it('no resta las devoluciones de la comisión y las da aparte', () => {
    // Una venta enviada de 0,80 € y la devolución de otra de 1,14 € del mes anterior
    const csv = [
      HEADER,
      '12-04-2026,-,-,Other,5.0,0.0,1.0,1.0,20,1.0,20,20,3.5,30.0,1.0,1.0,22.0,0.80,32.0,-1.14,-0.34',
      '',
    ].join('\n')
    const rows = amazonRows(csv)
    expect(rows[0]).toMatchObject({ comision: 0.8, unidades: 1, devolucion: 1.14 })
    expect(amazonReturns(rows)).toEqual([
      { fecha: '2026-12-04', asin: 'Other', titulo: '-', devolucion: 1.14 },
    ])
  })

  it('un mes con solo una devolución no importa ninguna venta', () => {
    const csv = [
      HEADER,
      '12-04-2026,-,-,Other,5.0,0.0,0.0,0.0,0,0.0,0,0,3.5,0.0,0.0,1.0,0.0,0.0,32.0,-1.14,-1.14',
      '',
    ].join('\n')
    const rows = amazonRows(csv)
    expect(amazonSales(rows, new Map(), '2026-12')).toEqual([])
    expect(amazonReturns(rows)).toHaveLength(1)
  })

  it('rechaza otro informe', () => {
    expect(() => amazonRows('Date,Category,Clicks\n')).toThrow('Producto vinculado')
  })
})

describe('cruce con el catálogo', () => {
  it('encuentra los ASIN de los enlaces de Amazon', () => {
    expect(
      asinsIn(
        '"url": "https://www.amazon.es/dp/0786969512", "x": "https://www.amazon.es/Players-Handbook/dp/B0CWXYZ123?tag=a"'
      )
    ).toEqual(['0786969512', 'B0CWXYZ123'])
  })

  it('da la sección y la ficha según la ruta', () => {
    const editions = new Set(['dnd-3-5'])
    expect(catalogItem('2024/products/01_books/001_phb.json', { code: 'PHB' }, editions)).toEqual({
      seccion: 'libros',
      ficha: '2024/PHB',
    })
    expect(
      catalogItem('novels/forgotten_realms/homeland.json', { slug: 'homeland' }, editions)
    ).toEqual({ seccion: 'novelas', ficha: 'homeland' })
    expect(
      catalogItem('rol/books/dnd-3-5/phb.json', { slug: 'phb', system: 'dnd-3-5' }, editions)
    ).toEqual({ seccion: 'ediciones', ficha: 'dnd-3-5/phb' })
    expect(
      catalogItem('rol/books/pf2/core.json', { slug: 'core', system: 'pf2' }, editions)
    ).toEqual({ seccion: 'rol', ficha: 'pf2/core' })
    expect(catalogItem('screen/films/x.json', { slug: 'x' }, editions)).toEqual({
      seccion: 'cine',
      ficha: 'x',
    })
    expect(catalogItem('novels/series.json', {}, editions)).toBeUndefined()
    expect(catalogItem('comics/collections.json', {}, editions)).toBeUndefined()
  })

  it('el índice del catálogo real lleva al PHB de 2024', async () => {
    const index = await asinIndex()
    expect(index.size).toBeGreaterThan(500)
    expect([...index.values()]).toContainEqual({ seccion: 'libros', ficha: '2024/PHB' })
  })
})

describe('ventas de Amazon', () => {
  const index = new Map([['PHB0000001', { seccion: 'libros', ficha: '2024/PHB' }]])

  it('una venta por producto con comisión, con su ficha si está en el catálogo', () => {
    const sales = amazonSales(amazonRows(CSV), index, '2026-11')
    expect(sales).toEqual([
      {
        red: 'amazon',
        id: '2026-11:PHB0000001',
        tienda: 'amazon',
        estado: 'aprobada',
        comision: 1.05,
        moneda: 'EUR',
        fecha: '2026-11-30T12:00:00Z',
        unidades: 1,
        seccion: 'libros',
        ficha: '2024/PHB',
      },
      {
        red: 'amazon',
        id: '2026-11:Other',
        tienda: 'amazon',
        estado: 'aprobada',
        comision: 2.18,
        moneda: 'EUR',
        fecha: '2026-11-30T12:00:00Z',
        unidades: 3,
      },
    ])
    expect(saleEvent(sales[1], 'web').payload.data.transaccion).toBe('amazon:2026-11:Other')
    // Las unidades solo se guardan cuando una fila junta varias ventas
    expect(saleEvent(sales[1], 'web').payload.data.unidades).toBe(3)
    expect(saleEvent(sales[0], 'web').payload.data).not.toHaveProperty('unidades')
    expect(saleEvent(sales[0], 'web').payload.url).toBe('/producto/2024/phb')
  })

  it('cuenta los artículos pedidos si aún no hay enviados', () => {
    const csv = [HEADER, row('11-30-2026', '-', 'Other', '2.0', '2.0', '0.0')].join('\n')
    expect(amazonRows(csv)[0].unidades).toBe(2)
  })

  it('exige que el informe sea solo del mes indicado', () => {
    expect(() => amazonSales(amazonRows(CSV), index, '2026-10')).toThrow('fuera de 2026-10')
    expect(() => amazonSales([], index, '2026-13')).toThrow('mes no válido')
  })

  it('el último día del mes', () => {
    expect(monthEnd('2026-02')).toBe('2026-02-28T12:00:00Z')
    expect(monthEnd('2026-12')).toBe('2026-12-31T12:00:00Z')
  })
})
