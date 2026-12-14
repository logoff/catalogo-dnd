import type { License, RpgBook, RpgSystem } from '@/types/rpg'
import type { RulesConcept, RulesSystem } from '@/types/rules'
import { buildRulesIndex } from '@/utils/rulesIndex'
import { cacheConcept, setRulesIndex, setRulesSystems } from '@/services/rulesLoader'

// Datos de prueba de la sección de reglas para los tests de las páginas: no son reglas reales,
// solo la forma de los datos

const system = (slug: string, name: string, date: string, extra: Partial<RpgSystem> = {}) =>
  ({
    slug,
    name,
    family: 'dungeons-and-dragons',
    publisher: 'Wizards of the Coast',
    date,
    description: '',
    features: [],
    licenses: [],
    links: [],
    official: true,
    ...extra,
  }) as RpgSystem

export const fixtureSystems: RpgSystem[] = [
  system('dnd-add2', 'AD&D 2.ª edición', '1989'),
  system('dnd-3e', 'D&D 3.ª edición', '2000', {
    derived_from: [{ system: 'dnd-add2', kind: 'major_rewrite' }],
  }),
  system('dnd-3-5', 'D&D 3.5', '2003', { derived_from: [{ system: 'dnd-3e', kind: 'revision' }] }),
  system('dnd-4e', 'D&D 4.ª edición', '2008', {
    derived_from: [{ system: 'dnd-3-5', kind: 'major_rewrite' }],
  }),
  // Un juego que no es D&D, para la separación de las páginas
  system('pathfinder-2e', 'Pathfinder 2E', '2019', {
    family: 'pathfinder',
    publisher: 'Paizo',
    official: undefined,
  }),
  // Un juego OSR, para el tercer bloque
  system('old-school-essentials', 'Old-School Essentials', '2019-11', {
    family: 'old-school-essentials',
    publisher: 'Necrotic Gnome',
    official: undefined,
    movement: 'osr',
  }),
]

const licenses: License[] = [
  {
    slug: 'cc-by-4-0',
    name: 'Creative Commons Attribution 4.0',
    short_name: 'CC BY 4.0',
    kind: 'license',
    holder: 'Creative Commons',
    date: '2013',
    description: '',
    links: [],
  },
  {
    slug: 'srd-5-2',
    name: 'System Reference Document 5.2',
    short_name: 'SRD 5.2',
    kind: 'reference_document',
    holder: 'Wizards of the Coast',
    date: '2025',
    description: '',
    links: [],
    published_under: [{ license: 'cc-by-4-0' }],
    notices: [
      {
        license: 'cc-by-4-0',
        version: '5.2.1',
        language: 'castellano',
        text: 'Atribución de prueba del SRD 5.2.1.',
      },
    ],
  },
]

const book = {
  slug: 'manual-de-prueba',
  system: 'dnd-add2',
  title: 'Test Handbook',
  kind: 'core',
  description: '',
  source: '',
  editions: [
    { language: 'english', publisher: 'TSR' },
    { language: 'castellano', publisher: 'Zinco', title: 'Manual de prueba' },
  ],
} as unknown as RpgBook

const ref = (language: 'english' | 'castellano', pages: string) => ({
  book: 'dnd-add2/manual-de-prueba',
  language,
  pages,
})

export const fixtureConcept: RulesConcept = {
  id: 'concepto-de-prueba',
  name: 'concepto de prueba',
  name_references: [
    { document: 'srd-5-2', version: '5.2.1', language: 'castellano', pages: '194' },
  ],
  name_en: 'Test Concept',
  topics: ['tema-de-prueba'],
  definition: {
    quote: {
      document: 'srd-5-2',
      version: '5.2.1',
      language: 'castellano',
      pages: '194',
      quote: 'Definición literal de prueba.',
    },
  },
  comparison: {
    dnd: { text: 'Comparación de las ediciones de D&D.', references: [ref('castellano', '11')] },
    other: { text: 'Comparación de otros juegos.', references: [ref('english', '31')] },
  },
  terms: [
    {
      system: 'dnd-add2',
      es: { term: 'término de prueba', references: [ref('castellano', '10')] },
      en: { term: 'test term', references: [ref('english', '12')] },
    },
    // Un juego de otros juegos de rol, para el enlace a su ficha en /rol
    {
      system: 'pathfinder-2e',
      en: { term: 'test term', references: [ref('english', '31')] },
      note: 'Nota de Pathfinder.',
      note_references: [ref('english', '33')],
    },
  ],
}

export const fixtureRules: RulesSystem[] = [
  {
    system: 'dnd-add2',
    answers: {
      'tema-de-prueba': {
        summary: 'Respuesta de AD&D',
        text: 'Explicación de AD&D.',
        references: [ref('castellano', '20')],
      },
    },
    profile: {
      text: 'Perfil de prueba de AD&D.',
      axes: [{ axis: 'letalidad', level: 'high', topics: ['tema-de-prueba'] }],
    },
  },
  {
    system: 'dnd-3e',
    answers: {
      'tema-de-prueba': {
        summary: 'Respuesta de 3.0',
        text: 'Explicación de 3.0.',
        references: [ref('castellano', '21')],
      },
    },
  },
  { system: 'dnd-3-5', answers: {} },
  {
    system: 'pathfinder-2e',
    answers: {
      'tema-de-prueba': {
        summary: 'Respuesta de Pathfinder',
        text: 'Explicación de Pathfinder.',
        references: [ref('english', '30')],
      },
    },
    // El mismo perfil que AD&D 2.ª, de otra familia: se recomiendan el uno al otro
    profile: {
      text: 'Perfil de prueba de Pathfinder.',
      axes: [{ axis: 'letalidad', level: 'high', topics: ['tema-de-prueba'] }],
    },
  },
  {
    system: 'old-school-essentials',
    answers: {
      'tema-de-prueba': {
        summary: 'Respuesta de OSE',
        text: 'Explicación de OSE.',
        references: [ref('english', '40')],
      },
    },
  },
]

export const fixtureIndex = buildRulesIndex({
  topics: [
    {
      id: 'tema-de-prueba',
      question: '¿Cómo se prueba?',
      group: 'combat',
      order: 1,
      intro: 'Introducción de prueba.',
    },
  ],
  axes: [
    {
      id: 'letalidad',
      name: 'Letalidad',
      description: 'Cuánto cuesta morir.',
      levels: [
        { id: 'low', name: 'Baja' },
        { id: 'medium', name: 'Media' },
        { id: 'high', name: 'Alta' },
      ],
    },
  ],
  concepts: [fixtureConcept],
  rules: fixtureRules,
  systems: fixtureSystems,
  licenses,
  products: [],
  books: [book],
  osrNsr: ['old-school-essentials'],
})

// Llena la caché del cargador con los datos de prueba
export function loadRulesFixtures() {
  setRulesIndex(fixtureIndex)
  setRulesSystems(fixtureRules)
  cacheConcept(fixtureConcept)
}
