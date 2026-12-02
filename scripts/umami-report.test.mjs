import { describe, it, expect } from 'vitest'
import {
  attributionRows,
  clicksBySection,
  commissionSummary,
  engagedVisits,
  escapeHtml,
  formatReport,
  reportPeriod,
  salesCount,
  statValue,
  topRows,
} from './umami-report.mjs'

describe('periodo del informe de Umami', () => {
  it('es el mes anterior, con sus límites a medianoche en Madrid', () => {
    const period = reportPeriod(new Date('2026-12-01T07:00:00Z'))
    expect(period.label).toBe('noviembre de 2026')
    // Noviembre en Madrid es UTC+1
    expect(new Date(period.current.startAt).toISOString()).toBe('2026-10-31T23:00:00.000Z')
    expect(new Date(period.current.endAt + 1).toISOString()).toBe('2026-11-30T23:00:00.000Z')
    expect(new Date(period.previous.startAt).toISOString()).toBe('2026-09-30T22:00:00.000Z')
  })

  it('en enero informa de diciembre del año anterior', () => {
    const period = reportPeriod(new Date('2027-01-01T07:00:00Z'))
    expect(period.label).toBe('diciembre de 2026')
    expect(new Date(period.previous.startAt).toISOString()).toBe('2026-10-31T23:00:00.000Z')
  })

  it('usa la fecha de Madrid aunque en UTC aún sea el mes anterior', () => {
    expect(reportPeriod(new Date('2026-11-30T23:30:00Z')).label).toBe('noviembre de 2026')
  })

  it('acepta un mes concreto y rechaza los mal escritos', () => {
    expect(reportPeriod(new Date(), '2026-03').label).toBe('marzo de 2026')
    expect(() => reportPeriod(new Date(), '2026-13')).toThrow()
    expect(() => reportPeriod(new Date(), 'marzo')).toThrow()
  })
})

describe('clics por sección', () => {
  it('separa las ediciones anteriores del resto de juegos de rol y quita las vacías', () => {
    expect(
      clicksBySection({
        producto: [
          { value: '2014/PHB', total: 3 },
          { value: '2024/DMG', total: 2 },
        ],
        rol: [
          { value: 'dnd-3-5/players-handbook', total: 4 },
          { value: 'pathfinder-2e/player-core', total: 1 },
        ],
        novela: [],
      })
    ).toEqual([
      { label: 'Libros 5E', total: 5 },
      { label: 'Ediciones anteriores', total: 4 },
      { label: 'Otros juegos de rol', total: 1 },
    ])
  })

  it('usa «seccion» cuando los clics la llevan y deja aparte los anteriores', () => {
    expect(
      clicksBySection({
        seccion: [
          { value: 'comics', total: 3 },
          { value: 'cine', total: 1 },
        ],
        comic: [{ value: 'legends', total: 3 }],
        obra: [{ value: 'honor-entre-ladrones', total: 1 }],
        novela: [{ value: 'homeland', total: 2 }],
      })
    ).toEqual([
      { label: 'Cómics', total: 3 },
      { label: 'Sin sección', total: 2 },
      { label: 'Cine y series', total: 1 },
    ])
  })
})

describe('atribución de «comprar»', () => {
  it('ordena y recorta las filas de Umami', () => {
    expect(
      attributionRows([
        { name: 'telegram', value: 2 },
        { name: 'bluesky', value: 5 },
        { name: 'vacía', value: 0 },
      ])
    ).toEqual([
      { label: 'bluesky', total: 5 },
      { label: 'telegram', total: 2 },
    ])
  })
})

describe('mensaje del informe', () => {
  it('admite las cifras de Umami 2 y de Umami 3', () => {
    expect(statValue({ value: 12, prev: 3 })).toBe(12)
    expect(statValue(12)).toBe(12)
    expect(statValue(undefined)).toBe(0)
  })

  it('ordena, recorta y nombra la procedencia directa', () => {
    const rows = topRows(Array.from({ length: 12 }, (_, i) => ({ x: i ? `sitio${i}` : '', y: i })))
    expect(rows).toHaveLength(10)
    expect(rows[0]).toEqual({ label: 'sitio11', total: 11 })
    expect(topRows([{ x: '', y: 5 }])).toEqual([{ label: '(directo)', total: 5 }])
    expect(
      topRows(
        Array.from({ length: 12 }, (_, i) => ({ x: `s${i}`, y: i })),
        undefined,
        Infinity
      )
    ).toHaveLength(12)
  })

  it('escapa el HTML de Telegram', () => {
    expect(escapeHtml('<a> & b')).toBe('&lt;a&gt; &amp; b')
  })

  it('reúne cifras, comparación con el mes anterior y listas', () => {
    const text = formatReport({
      period: { label: 'noviembre de 2026' },
      stats: { visitors: 1200, visits: 1500, pageviews: 4000 },
      previousStats: { visitors: 1000, visits: 0, pageviews: 4000 },
      pages: [{ label: '/novelas', total: 300 }],
      referrers: [],
      events: [
        { x: 'comprar', y: 42 },
        { x: 'menu', y: 10 },
      ],
      stores: [{ label: 'amazon', total: 30 }],
      sections: [{ label: 'Novelas', total: 42 }],
      menu: [{ label: 'Árbol genealógico', total: 7 }],
    })
    expect(text).toContain('<b>Catálogo D&amp;D · noviembre de 2026</b>')
    expect(text).toContain('Visitantes: 1200 (+20 %)')
    expect(text).toContain('Visitas: 1500\n')
    expect(text).toContain('Páginas vistas: 4000 (0 %)')
    expect(text).toContain('Clics en «comprar»: 42')
    expect(text).not.toContain('Descargas')
    expect(text).toContain('<b>Procedencia</b>\nSin datos')
    expect(text).toContain('30 · amazon')
    expect(text).toContain('<b>Clics en el menú por sección</b>\n7 · Árbol genealógico')
    expect(text).not.toContain('primer clic')
    expect(text).not.toContain('más de una página')
  })

  it('separa las visitas de más de una página, que no hacen los bots', () => {
    const text = formatReport({
      period: { label: 'diciembre de 2026' },
      stats: { visitors: 900, visits: 1000, pageviews: 1400, bounces: 800 },
      previousStats: { visitors: 300, visits: 300, pageviews: 900, bounces: 150 },
      pages: [],
      referrers: [],
      events: [],
      stores: [],
      sections: [],
    })
    expect(text).toContain('Visitas de más de una página: 200 · 20 % (+33 %)')
    expect(engagedVisits({ visits: { value: 5 }, bounces: { value: 7 } })).toBe(0)
  })

  it('añade quién pulsa «comprar» y de dónde llega si hay atribución', () => {
    const text = formatReport({
      period: { label: 'diciembre de 2026' },
      stats: { visitors: 400, visits: 500, pageviews: 900 },
      previousStats: {},
      pages: [],
      referrers: [],
      events: [{ x: 'comprar', y: 30 }],
      stores: [],
      sections: [],
      attribution: {
        visitors: 10,
        utmSource: [{ label: 'telegram', total: 4 }],
        referrer: [],
      },
    })
    expect(text).toContain('Visitantes que pulsan «comprar»: 10 (2,5 %)')
    expect(text).toContain('<b>Quién pulsa «comprar», por campaña (primer clic)</b>\n4 · telegram')
    expect(text).toContain('<b>Quién pulsa «comprar», por procedencia (primer clic)</b>\nSin datos')
  })
})

describe('ventas del mes', () => {
  it('suma las unidades de más de las ventas importadas de Amazon', () => {
    expect(salesCount(2)).toBe(2)
    expect(salesCount(2, [{ value: '3', total: 1 }])).toBe(4)
    expect(salesCount(1, [{ value: 'x', total: 1 }])).toBe(1)
  })
})

describe('comisiones del mes', () => {
  const november = reportPeriod(new Date('2026-12-01T07:00:00Z')).current
  const sale = (fields) => ({
    red: 'adtraction',
    id: 'x',
    tienda: 'juegos_mesa_redonda',
    estado: 'aprobada',
    comision: 1,
    moneda: 'EUR',
    fecha: '2026-11-15T12:00:00+0100',
    seccion: 'libros',
    ficha: '2024/PHB',
    ...fields,
  })
  const sales = [
    sale({ comision: 1.2 }),
    sale({ comision: 0.8, estado: 'pendiente' }),
    sale({ red: 'awin', tienda: 'casa_del_libro', comision: 2.5, seccion: 'novelas' }),
    sale({ tienda: 'gog', comision: 0.4, seccion: undefined, ficha: undefined }),
    sale({ comision: 9, estado: 'rechazada' }),
    // Fuera del mes: 1 de diciembre en Madrid
    sale({ comision: 5, fecha: '2026-11-30T23:30:00Z' }),
  ]

  it('separa aprobadas y pendientes, por tienda y por sección, sin rechazadas ni otros meses', () => {
    const summary = commissionSummary(sales, november)
    expect(summary.count).toBe(4)
    expect(summary.approved).toEqual({ EUR: 4.1 })
    expect(summary.pending).toEqual({ EUR: 0.8 })
    expect(summary.stores).toEqual([
      { label: 'Casa del Libro', approved: { EUR: 2.5 }, pending: {} },
      { label: 'Juegos de la Mesa Redonda', approved: { EUR: 1.2 }, pending: { EUR: 0.8 } },
      { label: 'GOG', approved: { EUR: 0.4 }, pending: {} },
    ])
    expect(summary.sections.map((row) => row.label)).toEqual(['Novelas', 'Libros 5E', 'Sin ficha'])
  })

  const base = {
    period: { label: 'noviembre de 2026' },
    stats: {},
    previousStats: {},
    pages: [],
    referrers: [],
    events: [],
    stores: [],
    sections: [],
  }

  it('el informe muestra las comisiones de las redes, de Amazon y el total de Umami', () => {
    const text = formatReport({
      ...base,
      commissions: {
        summary: commissionSummary(sales, november),
        umamiRevenue: { sum: 7.33, count: 4 },
      },
    })
    expect(text).toContain(
      '<b>Comisiones del mes</b>\nAdtraction y Awin: 4,10 € aprobadas · 0,80 € pendientes\nAmazon: 3,23 €\nTotal en Umami: 7,33 € en 4 ventas'
    )
    expect(text).toContain(
      '<b>Comisiones por tienda</b>\n2,50 € · Casa del Libro\n1,20 € (+0,80 € pendiente) · Juegos de la Mesa Redonda'
    )
    expect(text).toContain('<b>Comisiones por sección</b>\n2,50 € · Novelas')
  })

  it('Amazon sin importar todavía', () => {
    const text = formatReport({
      ...base,
      commissions: {
        summary: commissionSummary([], november),
        umamiRevenue: { sum: null, count: 0 },
      },
    })
    expect(text).toContain('Adtraction y Awin: 0 € aprobadas · 0 € pendientes')
    expect(text).toContain('Amazon: sin importar (just import-amazon)')
    expect(text).not.toContain('Comisiones por tienda')
    expect(text).not.toContain('Total en Umami')
  })

  it('solo Amazon importado (noviembre)', () => {
    const text = formatReport({
      ...base,
      commissions: {
        summary: commissionSummary([], november),
        umamiRevenue: { sum: 3.23, count: 1 },
      },
    })
    expect(text).toContain('Amazon: 3,23 €\nTotal en Umami: 3,23 € en 1 venta')
  })

  it('si una red falla no se calcula Amazon', () => {
    const text = formatReport({
      ...base,
      commissions: {
        summary: commissionSummary(sales, november),
        failed: ['Awin'],
        umamiRevenue: { sum: 7.33, count: 4 },
      },
    })
    expect(text).toContain('Sin datos de Awin')
    expect(text).not.toContain('Amazon:')
    expect(text).toContain('Total en Umami: 7,33 € en 4 ventas')
  })

  it('sin las redes pero con ingresos en Umami, solo el total', () => {
    const text = formatReport({ ...base, commissions: { umamiRevenue: { sum: 3.23, count: 1 } } })
    expect(text).toContain('<b>Comisiones del mes</b>\nTotal en Umami: 3,23 € en 1 venta')
    expect(text).not.toContain('Amazon:')
  })

  it('sin datos de las redes ni de Umami no hay bloque', () => {
    expect(formatReport(base)).not.toContain('Comisiones')
    expect(
      formatReport({ ...base, commissions: { failed: ['Adtraction', 'Awin'] } })
    ).not.toContain('Comisiones')
  })
})
