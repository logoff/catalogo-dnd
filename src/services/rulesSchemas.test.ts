import { describe, it, expect } from 'vitest'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'
import commonSource from '/data/schemas/rules-common.jsonschema?raw'
import topicsSource from '/data/schemas/rules-topics.jsonschema?raw'
import axesSource from '/data/schemas/rules-axes.jsonschema?raw'
import conceptSource from '/data/schemas/rules-concept.jsonschema?raw'
import systemSource from '/data/schemas/rules-system.jsonschema?raw'
import vocabularySource from '/data/schemas/rules-vocabulary.jsonschema?raw'

// Los esquemas de la sección de reglas, con ejemplos de datos válidos y de los errores que
// deben rechazar. Los datos reales se validan en rulesData.test.ts
const ajv = new Ajv({ allErrors: true })
addFormats(ajv)
ajv.addSchema(JSON.parse(commonSource))
const compile = (source: string): ((data: unknown) => boolean) => ajv.compile(JSON.parse(source))
const validateTopics = compile(topicsSource)
const validateAxes = compile(axesSource)
const validateConcept = compile(conceptSource)
const validateSystem = compile(systemSource)
const validateVocabulary = compile(vocabularySource)

// Copia de un objeto sin una de sus claves
const without = (object: Record<string, unknown>, key: string) =>
  Object.fromEntries(Object.entries(object).filter(([k]) => k !== key))

const phb = { product: '2024/PHB', language: 'castellano', pages: '27' }
const srd = { document: 'srd-5-2', version: '5.2.1', language: 'castellano', pages: '194' }

const topic = {
  id: 'como-se-resuelve-un-ataque',
  question: '¿Cómo se resuelve un ataque?',
  group: 'combat',
  order: 1,
  intro: 'Qué se tira para golpear y contra qué.',
}

const concept = {
  id: 'clase-de-armadura',
  name: 'clase de armadura',
  name_references: [srd],
  name_en: 'Armor Class',
  topics: ['como-te-defiendes'],
  definition: { text: 'Lo difícil que es golpear a una criatura.', references: [phb] },
  terms: [
    {
      system: 'dnd-3-5',
      es: {
        term: 'clase de armadura',
        references: [{ book: 'dnd-3-5/phb', language: 'castellano', pages: '134' }],
      },
      en: {
        term: 'Armor Class',
        references: [{ book: 'dnd-3-5/phb', language: 'english', pages: '136' }],
      },
    },
  ],
}

const answer = {
  summary: 'd20 + bonificadores contra la clase de armadura',
  text: 'Se tira un d20 y se suman los bonificadores.',
  references: [phb],
}

describe('Esquemas de la sección de reglas', () => {
  it('validan un tema, unos ejes, un concepto, una respuesta y el vocabulario de ejemplo', () => {
    expect(validateTopics({ topics: [topic] })).toBe(true)
    expect(
      validateAxes({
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
      })
    ).toBe(true)
    expect(validateConcept(concept)).toBe(true)
    expect(
      validateSystem({
        system: 'dnd-5e-2024',
        answers: { 'como-se-resuelve-un-ataque': answer },
        profile: {
          text: 'Favorece…',
          axes: [{ axis: 'letalidad', level: 'medium', topics: ['muerte-y-heridas'] }],
        },
      })
    ).toBe(true)
    expect(
      validateVocabulary({
        entries: [{ wrong: 'Clase de Armadura', right: 'clase de armadura', references: [srd] }],
      })
    ).toBe(true)
  })

  it('rechazan un tema que no está planteado como pregunta', () => {
    expect(validateTopics({ topics: [{ ...topic, question: 'Tirada de ataque' }] })).toBe(false)
    expect(validateTopics({ topics: [{ ...topic, question: 'Cómo se ataca?' }] })).toBe(false)
  })

  it('exigen la página en las referencias a libros', () => {
    const withoutPages = without(phb, 'pages')
    expect(
      validateSystem({
        system: 'dnd-5e-2024',
        answers: { a: { ...answer, references: [withoutPages] } },
      })
    ).toBe(false)
  })

  it('solo admiten citas literales en documentos abiertos', () => {
    const quotedBook = { ...phb, quote: 'Texto copiado' }
    expect(validateConcept({ ...concept, definition: { quote: quotedBook } })).toBe(false)
    expect(
      validateConcept({ ...concept, definition: { quote: { ...srd, quote: 'Texto del SRD' } } })
    ).toBe(true)
  })

  it('exigen una sola fuente en cada referencia', () => {
    expect(
      validateConcept({ ...concept, name_references: [{ ...phb, book: 'dnd-3-5/phb' }] })
    ).toBe(false)
  })

  it('exigen versión y sección o página en los documentos abiertos', () => {
    const withoutVersion = without(srd, 'version')
    expect(validateConcept({ ...concept, name_references: [withoutVersion] })).toBe(false)
    const withoutPlace = without(srd, 'pages')
    expect(validateConcept({ ...concept, name_references: [withoutPlace] })).toBe(false)
  })

  it('rechazan una respuesta sin referencias y un eje sin temas que lo justifiquen', () => {
    expect(
      validateSystem({ system: 'dnd-3e', answers: { a: { ...answer, references: [] } } })
    ).toBe(false)
    expect(
      validateSystem({
        system: 'dnd-3e',
        answers: {},
        profile: { text: 'x', axes: [{ axis: 'letalidad', level: 'high', topics: [] }] },
      })
    ).toBe(false)
  })
})
