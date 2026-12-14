import { describe, it, expect } from 'vitest'
import Ajv from 'ajv'
import commonSource from '/data/schemas/rules-common.jsonschema?raw'
import topicsSource from '/data/schemas/rules-topics.jsonschema?raw'
import axesSource from '/data/schemas/rules-axes.jsonschema?raw'
import conceptSource from '/data/schemas/rules-concept.jsonschema?raw'
import systemSource from '/data/schemas/rules-system.jsonschema?raw'
import vocabularySource from '/data/schemas/rules-vocabulary.jsonschema?raw'
import printingsSource from '/data/schemas/rules-printings.jsonschema?raw'
import topicsFile from '../../data/reglas/temas.json'
import axesFile from '../../data/reglas/ejes.json'
import vocabularyFile from '../../data/reglas/vocabulario-vigilado.json'
import printingsFile from '../../data/reglas/impresiones.json'
import { allReferences, comparisonProblems, rulesProblems } from '@/utils/rulesValidation'
import { quoteProblems } from '@/utils/rulesLicenses'
import { coverageGaps, coverageTargets, RULES_OSR_NSR } from '@/utils/rules'
import {
  books,
  conceptFiles,
  products,
  rulesCatalog,
  rulesData,
  systemFiles,
} from '@/test/rulesData'

// Conceptos cuya comparación por bloques aún no está escrita (add-rules-concept-comparison): la
// lista se vacía según se escriben
const PENDING_COMPARISON = [
  'accion-adicional',
  'ataque-de-oportunidad',
  'cadena-de-dados',
  'clase',
  'clase-de-armadura',
  'dado-de-incremento',
  'descanso-largo',
  'don-epico',
  'dote',
  'duality-dice',
  'escuela-magica',
  'espacio-de-conjuro',
  'especie',
  'gaco',
  'grado-de-exito',
  'habilidad',
  'iniciativa',
  'multiclase',
  'percepcion-pasiva',
  'prueba-de-caracteristica',
  'puntos-de-experiencia',
  'puntuacion-de-caracteristica',
  'sintonizacion',
  'suerte',
  'tirada-de-ataque',
  'tirada-de-salvacion',
  'tirada-de-salvacion-contra-muerte',
  'trasfondo',
  'truco',
  'valor-de-desafio',
  'ventaja',
]

// Los datos reales de data/reglas/: esquemas y reglas cruzadas con el resto del catálogo
const ajv = new Ajv({ allErrors: true })
ajv.addSchema(JSON.parse(commonSource))
const compile = (source: string): ((data: unknown) => boolean) => ajv.compile(JSON.parse(source))

describe('Datos de la sección de reglas', () => {
  it('validan contra sus esquemas', () => {
    expect(compile(topicsSource)(topicsFile)).toBe(true)
    expect(compile(axesSource)(axesFile)).toBe(true)
    expect(compile(vocabularySource)(vocabularyFile)).toBe(true)
    expect(compile(printingsSource)(printingsFile)).toBe(true)
    const validateConcept = compile(conceptSource)
    const invalidConcepts = conceptFiles.filter(([, c]) => !validateConcept(c)).map(([p]) => p)
    expect(invalidConcepts).toEqual([])
    const validateSystem = compile(systemSource)
    const invalidSystems = systemFiles.filter(([, s]) => !validateSystem(s)).map(([p]) => p)
    expect(invalidSystems).toEqual([])
  })

  it('cumplen las reglas cruzadas: relaciones, referencias, términos, vocabulario e inventario', () => {
    expect(rulesProblems(rulesData, rulesCatalog)).toEqual([])
  })

  it('el catálogo de libros al que remiten las referencias está cargado', () => {
    expect(products.get('2024/PHB')?.has('castellano')).toBe(true)
    expect([...books.keys()].some((k) => k.startsWith('dnd-add2/'))).toBe(true)
  })

  it('cubren todos los temas y los perfiles de los sistemas de la sección', () => {
    const context = {
      rules: new Map(rulesData.systems.map(({ rules }) => [rules.system, rules])),
      systems: new Map(rulesCatalog.systems.map((s) => [s.slug, s])),
    }
    const withAnswers = new Set(
      rulesData.systems
        .filter(({ rules }) => Object.keys(rules.answers).length > 0)
        .map(({ rules }) => rules.system)
    )
    const topics = rulesData.topics.map((t) => t.id)
    const gaps = coverageTargets(withAnswers).flatMap(({ system, profile }) =>
      coverageGaps(topics, [system], context, { profiles: profile }).map(({ topic }) =>
        topic ? `${system}: falta el tema ${topic}` : `${system}: falta el perfil`
      )
    )
    expect(gaps).toEqual([])
  })

  it('cada concepto compara cómo funciona en cada bloque con términos', () => {
    expect(comparisonProblems(rulesData, rulesCatalog, RULES_OSR_NSR, PENDING_COMPARISON)).toEqual(
      []
    )
  })

  it('solo citan literalmente documentos abiertos con su aviso', () => {
    const quotes = allReferences(rulesData).filter(({ reference }) => reference.quote)
    const licenses = new Map(rulesCatalog.licenses.map((l) => [l.slug, l]))
    expect(quoteProblems(quotes, licenses)).toEqual([])
  })
})
