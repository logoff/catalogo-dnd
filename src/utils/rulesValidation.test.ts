import { describe, it, expect } from 'vitest'
import type { RpgSystem } from '@/types/rpg'
import type { RulesConcept, RulesReference, RulesSystem } from '@/types/rules'
import {
  inventoryIds,
  referenceProblems,
  relationProblems,
  rulesProblems,
  termProblems,
  comparisonProblems,
  emphasisMarkupProblems,
  isReleased,
  systemsInSpanish,
  unreleasedSpanishBooks,
  vocabularyProblems,
  type RulesCatalog,
  type RulesData,
} from './rulesValidation'

// Cada regla, con un dato de prueba que la rompe

const rpgSystem = (slug: string, extra: Partial<RpgSystem> = {}): RpgSystem => ({
  slug,
  name: slug,
  family: 'dungeons-and-dragons',
  publisher: 'TSR',
  date: '1989',
  description: '',
  features: [],
  licenses: [],
  links: [],
  ...extra,
})

const catalog: RulesCatalog = {
  systems: [
    rpgSystem('dnd-original'),
    rpgSystem('dnd-add2'),
    rpgSystem('dnd-5e-2024', { official_catalog: '/2024' }),
  ],
  products: new Map([['2024/PHB', new Set(['english', 'castellano'] as const)]]),
  books: new Map([
    ['dnd-add2/phb', new Set(['english', 'castellano'] as const)],
    ['dnd-original/men-and-magic', new Set(['english'] as const)],
    ['dnd-original/setting-in-spanish', new Set(['english', 'castellano'] as const)],
  ]),
  // El libro de ambientación en castellano no cuenta: D&D original no salió en castellano
  coreBooks: new Set(['dnd-add2/phb', 'dnd-original/men-and-magic']),
  licenses: [
    {
      slug: 'srd-5-2',
      name: 'SRD 5.2',
      kind: 'reference_document',
      holder: 'Wizards of the Coast',
      date: '2025',
      description: '',
      links: [],
    },
  ],
}

const phb: RulesReference = { product: '2024/PHB', language: 'castellano', pages: '27' }
const srd: RulesReference = {
  document: 'srd-5-2',
  version: '5.2.1',
  language: 'castellano',
  pages: '194',
}
const addPhb: RulesReference = { book: 'dnd-add2/phb', language: 'castellano', pages: '10' }
const addPhbEn: RulesReference = { book: 'dnd-add2/phb', language: 'english', pages: '12' }

const concept: RulesConcept = {
  id: 'tirada-de-salvacion',
  name: 'tirada de salvación',
  name_references: [srd],
  name_en: 'Saving Throw',
  topics: ['como-te-defiendes'],
  definition: { text: 'Una tirada para resistir un efecto.', references: [phb] },
  terms: [
    {
      system: 'dnd-add2',
      es: { term: 'tirada de salvación', references: [addPhb] },
      en: { term: 'saving throw', references: [addPhbEn] },
    },
    {
      system: 'dnd-original',
      en: {
        term: 'saving throw',
        references: [{ book: 'dnd-original/men-and-magic', language: 'english', pages: '20' }],
      },
    },
  ],
}

const rules: RulesSystem = {
  system: 'dnd-add2',
  answers: {
    'como-te-defiendes': {
      summary: 'Tirada de salvación por categorías',
      text: 'Cinco categorías.',
      references: [addPhb],
    },
  },
  profile: {
    text: 'Favorece la aventura en ambientaciones.',
    axes: [{ axis: 'letalidad', level: 'high', topics: ['como-te-defiendes'] }],
  },
}

const inventory = `# Inventario

## Temas

| Tema | Grupo |
| ---- | ----- |
| \`como-te-defiendes\` | combate |

## Conceptos

| Concepto | Nombre en inglés |
| -------- | ---------------- |
| \`tirada-de-salvacion\` | Saving Throw |
`

const valid = (): RulesData => ({
  topics: [
    {
      id: 'como-te-defiendes',
      question: '¿Cómo te defiendes?',
      group: 'combat',
      order: 1,
      intro: 'Intro.',
    },
  ],
  axes: [{ id: 'letalidad', name: 'Letalidad', description: 'x', levels: [] }],
  concepts: [{ file: 'tirada-de-salvacion', concept }],
  systems: [{ file: 'dnd-add2', rules }],
  vocabulary: [{ wrong: 'Clase de Armadura', right: 'clase de armadura', references: [srd] }],
  printings: [],
  inventory,
})

describe('Validación cruzada de los datos de reglas', () => {
  it('no encuentra problemas en datos correctos', () => {
    expect(rulesProblems(valid(), catalog)).toEqual([])
  })

  it('exige que existan los relacionados, los temas, los sistemas y los ejes', () => {
    const data = valid()
    data.concepts[0] = {
      file: 'tirada-de-salvacion',
      concept: { ...concept, related: ['no-existe'] },
    }
    expect(relationProblems(data, catalog)).toEqual([
      'concepto tirada-de-salvacion: no existe el relacionado no-existe',
    ])

    const other = valid()
    other.systems[0] = {
      file: 'dnd-add2',
      rules: { ...rules, answers: { 'tema-falso': rules.answers['como-te-defiendes'] } },
    }
    expect(relationProblems(other, catalog)).toContain(
      'sistema dnd-add2: no existe el tema tema-falso'
    )

    const noSystem = valid()
    noSystem.systems[0] = { file: 'pathfinder-9e', rules: { ...rules, system: 'pathfinder-9e' } }
    expect(relationProblems(noSystem, catalog)).toContain(
      'sistema pathfinder-9e: no existe en data/rol/systems'
    )
  })

  it('exige que el perfil valore todos los ejes', () => {
    const data = valid()
    data.axes.push({ id: 'exploracion', name: 'Exploración', description: 'x', levels: [] })
    expect(relationProblems(data, catalog)).toEqual([
      'sistema dnd-add2: el perfil no valora el eje exploracion',
    ])
  })

  it('rechaza los identificadores reservados', () => {
    const data = valid()
    data.concepts[0] = { file: 'comparar', concept: { ...concept, id: 'comparar' } }
    expect(relationProblems(data, catalog)).toContain(
      'concepto comparar: es una ruta reservada de /reglas'
    )
  })

  it('exige libros existentes, en su idioma, y la impresión cuando hay varias', () => {
    const data = valid()
    data.concepts[0].concept = {
      ...concept,
      definition: {
        text: 'x',
        references: [{ book: 'dnd-add2/no-existe', language: 'english', pages: '1' }],
      },
    }
    expect(referenceProblems(data, catalog)).toEqual([
      'concepto tirada-de-salvacion (definición): no existe el libro dnd-add2/no-existe',
    ])

    const wrongLanguage = valid()
    wrongLanguage.concepts[0].concept = {
      ...concept,
      definition: {
        text: 'x',
        references: [{ book: 'dnd-original/men-and-magic', language: 'castellano', pages: '1' }],
      },
    }
    expect(referenceProblems(wrongLanguage, catalog)).toEqual([
      'concepto tirada-de-salvacion (definición): dnd-original/men-and-magic no tiene edición en castellano',
    ])

    const printing = valid()
    printing.printings = [
      { book: 'dnd-add2/phb', language: 'castellano', printings: ['1989', '1995'] },
    ]
    expect(referenceProblems(printing, catalog).length).toBeGreaterThan(0)
  })

  it('exige el término en castellano solo en los sistemas que salieron en castellano', () => {
    const missing = valid()
    missing.concepts[0].concept = {
      ...concept,
      terms: [{ system: 'dnd-add2', en: { term: 'saving throw', references: [addPhbEn] } }],
    }
    expect(termProblems(missing, catalog)).toEqual([
      'concepto tirada-de-salvacion: dnd-add2 salió en castellano y falta su término',
    ])

    const invented = valid()
    invented.concepts[0].concept = {
      ...concept,
      terms: [
        {
          system: 'dnd-original',
          es: { term: 'tirada de salvación', references: [phb] },
          en: { term: 'saving throw', references: [addPhbEn] },
        },
      ],
    }
    expect(termProblems(invented, catalog)).toEqual([
      'concepto tirada-de-salvacion: dnd-original no salió en castellano y tiene término en castellano',
    ])
  })

  it('admite la marca de énfasis solo en las comparaciones, cerrada y sin exceso', () => {
    const data = valid()
    data.concepts[0].concept = {
      ...concept,
      comparison: {
        dnd: { text: 'La **3.ª** la sube.\n\n**a** **b** **c** **d**', references: [addPhb] },
        other: { text: 'Una **sin cerrar.', references: [addPhb] },
      },
    }
    data.systems[0].rules = {
      ...rules,
      answers: {
        'como-te-defiendes': { ...rules.answers['como-te-defiendes'], text: 'Con **CA**.' },
      },
    }
    expect(emphasisMarkupProblems(data)).toEqual([
      'concepto tirada-de-salvacion, bloque dnd, párrafo 2: 4 destacados (máximo 3)',
      'concepto tirada-de-salvacion, bloque other, párrafo 1: marca ** sin cerrar',
      'sistema dnd-add2, tema como-te-defiendes: la marca ** solo va en las comparaciones',
    ])
    expect(emphasisMarkupProblems(valid())).toEqual([])
  })

  it('vigila el vocabulario en los textos propios, no en los términos oficiales', () => {
    const data = valid()
    data.systems[0].rules = {
      ...rules,
      answers: {
        'como-te-defiendes': {
          ...rules.answers['como-te-defiendes'],
          text: 'Se compara con la Clase de Armadura.',
        },
      },
    }
    expect(vocabularyProblems(data)).toEqual([
      'sistema dnd-add2, tema como-te-defiendes: «Clase de Armadura» debe ser «clase de armadura»',
    ])

    const quoted = valid()
    quoted.systems[0].rules = {
      ...rules,
      answers: {
        'como-te-defiendes': {
          ...rules.answers['como-te-defiendes'],
          text: 'Dalmau escribe «Clase de Armadura».',
        },
      },
    }
    expect(vocabularyProblems(quoted)).toEqual([])

    const term = valid()
    term.concepts[0].concept = {
      ...concept,
      terms: [
        { ...concept.terms[0], es: { term: 'Clase de Armadura', references: [addPhb] } },
        concept.terms[1],
      ],
    }
    expect(vocabularyProblems(term)).toEqual([])
  })

  it('cruza el inventario en los dos sentidos', () => {
    expect(inventoryIds(inventory, 'Conceptos')).toEqual(['tirada-de-salvacion'])
    const data = valid()
    data.inventory = inventory.replace(
      '| `tirada-de-salvacion` | Saving Throw |\n',
      '| `otro` | Other |\n'
    )
    expect(rulesProblems(data, catalog)).toEqual([
      'concepto tirada-de-salvacion: falta en el inventario',
      'concepto otro: está en el inventario y no existe',
    ])
  })
})

describe('Ediciones en castellano publicadas', () => {
  it('compara fechas parciales con la de hoy y da por publicadas las que no tienen fecha', () => {
    expect(isReleased('2014-12', '2026-12-11')).toBe(true)
    expect(isReleased('2026-03-23', '2026-12-11')).toBe(true)
    expect(isReleased(undefined, '2026-12-11')).toBe(true)
    expect(isReleased('2027', '2026-12-11')).toBe(false)
  })

  it('un libro solo anunciado en castellano no hace que el sistema salga en castellano', () => {
    const unreleased = unreleasedSpanishBooks(
      new Map([
        [
          'daggerheart/core',
          [
            { language: 'english', date: '2025-05-20' },
            { language: 'castellano', date: '2027' },
          ],
        ],
        ['13th-age/core', [{ language: 'castellano', date: '2014-12' }]],
        ['dcc/core', [{ language: 'castellano' }]],
      ]),
      '2026-12-11'
    )
    expect([...unreleased]).toEqual(['daggerheart/core'])
    const spanish = systemsInSpanish({
      ...catalog,
      systems: [...catalog.systems, rpgSystem('daggerheart')],
      books: new Map([
        ...catalog.books,
        ['daggerheart/core', new Set(['english', 'castellano'] as const)],
      ]),
      coreBooks: new Set([...catalog.coreBooks, 'daggerheart/core']),
      unreleasedSpanish: unreleased,
    })
    expect(spanish.has('daggerheart')).toBe(false)
    expect(spanish.has('dnd-add2')).toBe(true)
  })
})

describe('Comparación por bloques de los conceptos', () => {
  const blocksCatalog: RulesCatalog = {
    ...catalog,
    systems: [
      rpgSystem('dnd-add2', { official: true }),
      rpgSystem('dnd-original', { official: true }),
      rpgSystem('shadowdark', { family: 'shadowdark', movement: 'osr' }),
      rpgSystem('pathfinder-2e', { family: 'pathfinder' }),
    ],
  }
  const paragraph = { text: 'Cómo funciona.', references: [addPhb] }
  const withTerms = (systems: string[], comparison?: RulesConcept['comparison']): RulesData => ({
    ...valid(),
    concepts: [
      {
        file: 'tirada-de-salvacion',
        concept: {
          ...concept,
          ...(comparison ? { comparison } : {}),
          terms: systems.map((system) => ({ system, en: { term: 'x', references: [addPhbEn] } })),
        },
      },
    ],
  })

  it('exige el párrafo de cada bloque con términos y no el de los demás', () => {
    const data = withTerms(['dnd-add2', 'shadowdark'], { dnd: paragraph })
    expect(comparisonProblems(data, blocksCatalog, ['shadowdark'])).toEqual([
      'concepto tirada-de-salvacion: falta la comparación del bloque osr_nsr',
    ])
    const full = withTerms(['dnd-add2', 'shadowdark'], { dnd: paragraph, osr_nsr: paragraph })
    expect(comparisonProblems(full, blocksCatalog, ['shadowdark'])).toEqual([])
  })

  it('un juego con movimiento fuera de la sección OSR cuenta como otro juego', () => {
    const data = withTerms(['shadowdark'], { osr_nsr: paragraph })
    expect(comparisonProblems(data, blocksCatalog, [])).toEqual([
      'concepto tirada-de-salvacion: falta la comparación del bloque other',
    ])
  })

  it('se salta los pendientes y avisa cuando uno pendiente ya está escrito', () => {
    expect(
      comparisonProblems(withTerms(['pathfinder-2e']), blocksCatalog, [], ['tirada-de-salvacion'])
    ).toEqual([])
    const done = withTerms(['pathfinder-2e'], { other: paragraph })
    expect(comparisonProblems(done, blocksCatalog, [], ['tirada-de-salvacion'])).toEqual([
      'concepto tirada-de-salvacion: ya tiene comparación, sácalo de pendientes',
    ])
  })

  it('valida las referencias de la comparación y de las notas, y su vocabulario', () => {
    const data = withTerms(['dnd-add2'], {
      dnd: {
        text: 'Texto.',
        references: [{ book: 'dnd-add2/no-existe', language: 'english', pages: '1' }],
      },
    })
    data.concepts[0].concept.terms[0].note_references = [
      { book: 'dnd-add2/tampoco', language: 'english', pages: '2' },
    ]
    const problems = rulesProblems(data, catalog).join('\n')
    expect(problems).toContain('comparación, dnd')
    expect(problems).toContain('nota de dnd-add2')
  })
})
