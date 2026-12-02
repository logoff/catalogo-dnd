import { describe, it, expect } from 'vitest'
import {
  MARCAS,
  MAX_ITEMS,
  catalogIndex,
  crossItem,
  datesDiffer,
  formatAlert,
  isRecent,
  itemsToReport,
  normalizeCode,
  normalizeUrl,
  stateOf,
} from './release-watch.mjs'

const files = [
  {
    ruta: 'data/2024/products/02_accessories/03_map_packs/002_aump.json',
    json: {
      code: 'AUMP',
      publications: [
        {
          title: 'Arcana Unleashed: Map Pack',
          date: '2026-09-15',
          item_code: 'D6033000',
          wpn_url: 'https://wpn.wizards.com/en/products/arcana-unleashed?product=abc',
          purchase_links: [{ store: 'amazon', url: 'https://www.amazon.es/dp/B0H6NS5XTS' }],
        },
      ],
    },
  },
  {
    ruta: 'data/novels/dragonlance/redemption.json',
    json: {
      editions: [{ language: 'castellano', isbn13: 9788448032807, date: '2003' }],
    },
  },
  {
    ruta: 'data/merchandising/items/games/otro.json',
    json: { nota: 'EAN suelto 5010996391728 en un texto' },
  },
]
const index = catalogIndex(files)

describe('códigos y enlaces', () => {
  it('iguala UPC y EAN, ISBN con guiones y SKU con ceros de más', () => {
    expect(normalizeCode('1 95166 33484 4')).toBe(normalizeCode('0195166334844'))
    expect(normalizeCode('978-84-450-2278-8')).toBe('9788445022788')
    expect(normalizeCode('D60330000')).toBe(normalizeCode('D6033000'))
  })

  it('compara enlaces sin protocolo, www ni consulta', () => {
    expect(normalizeUrl('https://www.Example.com/a/?x=1')).toBe('example.com/a')
  })
})

describe('fechas', () => {
  it('compara con la precisión de la menos precisa', () => {
    expect(datesDiffer('2026-09-15', '2026-09')).toBe(false)
    expect(datesDiffer('2026-09-15', '2026-10-01')).toBe(true)
    expect(datesDiffer('2026-09-15', undefined)).toBe(false)
  })
})

describe('cruce con el catálogo', () => {
  it('reconoce por SKU, por enlace y por número suelto', () => {
    const wpn = { fuente: 'wpn', id: 'x', titulo: 'X', codigos: ['D60330000'] }
    expect(crossItem(wpn, index).marca).toBe(MARCAS.conocida)
    const byUrl = {
      fuente: 'wpn',
      id: 'y',
      url: 'https://wpn.wizards.com/en/products/arcana-unleashed',
    }
    expect(crossItem(byUrl, index).marca).toBe(MARCAS.conocida)
    const loose = { fuente: 'jmr', id: 'z', codigos: ['5010996391728'] }
    expect(crossItem(loose, index).marca).toBe(MARCAS.conocida)
  })

  it('marca lo que no está', () => {
    const item = { fuente: 'planeta', id: '457107', codigos: ['9788445022788'] }
    expect(crossItem(item, index).marca).toBe(MARCAS.nueva)
  })

  it('marca la fecha distinta con las dos fechas', () => {
    const item = { fuente: 'wpn', id: 'x', fecha: '2026-10-06', codigos: ['D60330000'] }
    expect(crossItem(item, index)).toMatchObject({
      marca: MARCAS.fecha,
      fechaCatalogo: '2026-09-15',
    })
  })

  it('no marca las noticias', () => {
    expect(crossItem({ fuente: 'ddb', id: 'n' }, index)).not.toHaveProperty('marca')
  })
})

describe('qué se cuenta', () => {
  const nueva = { fuente: 'planeta', id: '1', fecha: '2026-11-11', marca: MARCAS.nueva }
  const conocida = { fuente: 'wpn', id: '2', marca: MARCAS.conocida }

  it('la primera pasada no cuenta nada', () => {
    expect(itemsToReport([nueva], undefined)).toEqual([])
  })

  it('cuenta lo nuevo y las fechas cambiadas, nunca lo que ya tenemos', () => {
    const previous = stateOf([{ ...nueva, id: '9' }])
    expect(itemsToReport([nueva, conocida], previous)).toEqual([nueva])
    const moved = stateOf([{ ...nueva, fecha: '2026-10-01' }])
    expect(itemsToReport([nueva], moved)).toEqual([nueva])
    expect(itemsToReport([nueva], stateOf([nueva]))).toEqual([])
  })

  it('de Google Books solo cuenta lo reciente o futuro', () => {
    const today = new Date('2026-12-02T12:00:00Z')
    const book = (fecha) => ({ fuente: 'gbooks', id: fecha ?? 'x', fecha, marca: MARCAS.nueva })
    const report = itemsToReport(
      [book('2027-06-08'), book('2026-11-25'), book('2026-09'), book('2024-05-07'), book()],
      {},
      today
    )
    expect(report.map((i) => i.fecha)).toEqual(['2027-06-08', '2026-11-25', '2026-09'])
    expect(isRecent({ fuente: 'jmr', id: 'a' }, today)).toBe(true)
  })

  it('conserva el estado de las fuentes que fallan', () => {
    const previous = stateOf([{ fuente: 'jmr', id: 'a' }])
    expect(stateOf([nueva], previous)).toHaveProperty(['jmr:a'])
  })
})

describe('aviso', () => {
  it('agrupa por fuente, escapa y avisa de las fuentes caídas', () => {
    const text = formatAlert(
      [
        {
          fuente: 'planeta',
          id: '1',
          titulo: 'La Saga de Dhamon <3>',
          url: 'https://x/1',
          fecha: '2026-11-11',
          marca: MARCAS.nueva,
          codigos: ['9788445022788'],
        },
        { fuente: 'ddb', id: 'n', titulo: 'Noticia', url: 'https://x/n', fecha: '2026-12-01' },
      ],
      ['wpn']
    )
    expect(text).toContain(
      '<b>D&amp;D Beyond</b>\n• <a href="https://x/n">Noticia</a> · 2026-12-01'
    )
    expect(text).toContain('La Saga de Dhamon &lt;3&gt;</a> · no está · 2026-11-11 · 9788445022788')
    expect(text).toContain('Sin datos de WPN')
    expect(text.indexOf('D&amp;D Beyond')).toBeLessThan(text.indexOf('Minotauro'))
  })

  it('escapa las comillas de los enlaces', () => {
    const text = formatAlert([{ fuente: 'jmr', id: '1', titulo: 'T', url: 'https://x/"><b>' }])
    expect(text).toContain('href="https://x/&quot;&gt;&lt;b&gt;"')
  })

  it('no envía nada si no hay nada que contar y corta las listas largas', () => {
    expect(formatAlert([], [])).toBeNull()
    const many = Array.from({ length: MAX_ITEMS + 5 }, (_, i) => ({
      fuente: 'jmr',
      id: String(i),
      titulo: `P${i}`,
      url: `https://x/${i}`,
    }))
    expect(formatAlert(many)).toContain('y 5 más')
  })
})
