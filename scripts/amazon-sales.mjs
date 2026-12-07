// Lógica pura de la importación del informe «Producto vinculado» de Amazon Afiliados (Linked-
// Product en CSV, que se descarga a mano en Associates Central: Amazon no tiene API).
//
// Columnas del CSV (visto el 2026-12-01): Date (MM-DD-AAAA), Category, Product Title, ASIN,
// Clicks, Indirect Items Ordered, Direct Items Ordered, Items Ordered, Direct Conversion Rate,
// Order Quantity, Product Conversion Rate, Order Conversion Rate, Commission Rate, Ordered
// Revenue, Items Shipped, Items Returned, Items Shipped Revenue, Items Shipped Earnings, Items
// Returned Revenue, Items Returned Earnings y Total Earnings (comisión neta, en EUR).
//
// Con poco tráfico Amazon no desglosa: da una sola fila con ASIN «Other» y título «-», que se
// importa como venta de Amazon sin ficha. Por eso cada venta lleva sus unidades (artículos
// enviados, o pedidos si aún no hay envíos): una fila puede ser varias ventas.
//
// Las devoluciones salen en el mes en que se devuelve el producto, restadas de Total Earnings.
// Umami no guarda ingresos negativos (solo `revenue > 0`), así que no se restan del mes: la
// comisión que se importa es la de lo enviado, y las devoluciones se avisan aparte para
// corregir a mano la venta original en Umami (ver README).
import { ESTADOS } from './affiliate-sales.mjs'

// CSV sencillo con comillas dobles
export function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (char === '"') quoted = false
      else field += char
    } else if (char === '"') quoted = true
    else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else field += char
  }
  if (field || row.length) rows.push([...row, field])
  return rows.filter((r) => r.some((value) => value.trim()))
}

const REQUIRED = ['Date', 'ASIN', 'Product Title', 'Total Earnings']

const count = (value) => Math.max(0, Math.round(Number(value) || 0))

// Filas del informe con lo que se importa: fecha (AAAA-MM-DD), ASIN, título, comisión y unidades
export function amazonRows(text) {
  const [header, ...rows] = parseCsv(text.replace(/^\uFEFF/, ''))
  const columns = Object.fromEntries((header ?? []).map((name, i) => [name.trim(), i]))
  const missing = REQUIRED.filter((name) => !(name in columns))
  if (missing.length) {
    throw new Error(`el CSV no es un informe «Producto vinculado»: faltan ${missing.join(', ')}`)
  }
  return rows.map((row) => {
    const [month, day, year] = row[columns.Date].split('-')
    const returned = returnedOf(row)
    return {
      fecha: `${year}-${month}-${day}`,
      asin: row[columns.ASIN].trim(),
      titulo: row[columns['Product Title']].trim(),
      comision: cents(Number(row[columns['Total Earnings']]) + returned) || 0,
      unidades: count(row[columns['Items Shipped']]) || count(row[columns['Items Ordered']]),
      devolucion: returned,
    }
  })

  // Comisión devuelta de una fila, en positivo (Amazon la da con signo negativo)
  function returnedOf(row) {
    return cents(Math.abs(Number(row[columns['Items Returned Earnings']]) || 0))
  }
}

const cents = (value) => Math.round(value * 100) / 100

// Devoluciones del informe: comisión descontada por productos devueltos, por fecha y ASIN
export function amazonReturns(rows) {
  return rows
    .filter((row) => row.devolucion > 0)
    .map(({ fecha, asin, titulo, devolucion }) => ({ fecha, asin, titulo, devolucion }))
}

const ASIN_PATTERN = /amazon\.es\/(?:[^"\s]*?\/)?dp\/([A-Z0-9]{10})/g

export function asinsIn(text) {
  return [...new Set([...text.matchAll(ASIN_PATTERN)].map((match) => match[1]))]
}

// Sección y ficha de un JSON de `data/` según su ruta (o nada si no es una ficha con página).
// `dndEditions` son los sistemas de `data/rol/systems` que van en /ediciones
export function catalogItem(path, json, dndEditions) {
  const parts = path
    .replace(/\\/g, '/')
    .replace(/^.*?data\//, '')
    .split('/')
  const slug = json.slug ?? parts.at(-1).replace(/\.json$/, '')
  if (/^20(14|24)$/.test(parts[0]) && parts[1] === 'products' && json.code) {
    return { seccion: 'libros', ficha: `${parts[0]}/${json.code}` }
  }
  if (parts[0] === 'videogames' && parts[1] === 'games')
    return { seccion: 'videojuegos', ficha: slug }
  if (parts[0] === 'merchandising' && parts[1] === 'items') {
    return { seccion: 'merchandising', ficha: slug }
  }
  if (parts[0] === 'novels' && parts.length === 3) return { seccion: 'novelas', ficha: slug }
  if (parts[0] === 'comics' && parts.length === 3) return { seccion: 'comics', ficha: slug }
  if (parts[0] === 'screen' && parts.length === 3) return { seccion: 'cine', ficha: slug }
  if (parts[0] === 'rol' && parts[1] === 'books' && parts.length === 4) {
    const system = json.system ?? parts[2]
    return {
      seccion: dndEditions.has(system) ? 'ediciones' : 'rol',
      ficha: `${system}/${slug}`,
    }
  }
  return undefined
}

// Último día del mes AAAA-MM, a mediodía en UTC
export function monthEnd(month) {
  const [year, index] = month.split('-').map(Number)
  return new Date(Date.UTC(year, index, 0, 12)).toISOString().slice(0, 19) + 'Z'
}

// Ventas de Amazon del mes: una por ASIN con comisión y sus unidades (al menos una), con la
// ficha si su ASIN está en el catálogo. Exige que todas las filas sean del mes, para no mezclar periodos ni duplicar
export function amazonSales(rows, asinIndex, month) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error(`mes no válido: ${month}`)
  const outside = rows.filter((row) => !row.fecha.startsWith(month))
  if (outside.length) {
    throw new Error(`el informe tiene filas fuera de ${month}: descárgalo solo de ese mes`)
  }
  const byAsin = new Map()
  for (const row of rows) {
    const key = row.asin || 'Other'
    const total = byAsin.get(key) ?? { comision: 0, unidades: 0 }
    byAsin.set(key, {
      comision: total.comision + row.comision,
      unidades: total.unidades + (row.unidades ?? 0),
    })
  }
  return [...byAsin]
    .filter(([, { comision }]) => comision > 0)
    .map(([asin, { comision, unidades }]) => ({
      red: 'amazon',
      id: `${month}:${asin}`,
      tienda: 'amazon',
      estado: ESTADOS.aprobada,
      comision: Math.round(comision * 100) / 100,
      moneda: 'EUR',
      fecha: monthEnd(month),
      unidades: Math.max(1, unidades),
      ...asinIndex.get(asin),
    }))
}
