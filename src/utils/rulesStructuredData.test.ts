import { describe, it, expect } from 'vitest'
import { fixtureConcept, fixtureIndex } from '@/test/rulesFixtures'
import {
  alternateNames,
  definedTermJsonLd,
  definedTermSetJsonLd,
  GLOSSARY_ID,
} from './rulesStructuredData'

describe('Datos estructurados del glosario', () => {
  it('cada concepto es un DefinedTerm con su nombre en inglés y los términos de cada sistema', () => {
    const json = definedTermJsonLd(fixtureConcept)
    expect(json).toMatchObject({
      '@type': 'DefinedTerm',
      name: 'concepto de prueba',
      url: 'https://catalogodnd.es/reglas/concepto-de-prueba',
      alternateName: ['Test Concept', 'término de prueba', 'test term'],
      description: 'Definición literal de prueba.',
      inDefinedTermSet: { '@id': GLOSSARY_ID },
    })
    // schema.org no admite inLanguage en DefinedTerm (sí en DefinedTermSet)
    expect(json).not.toHaveProperty('inLanguage')
  })

  it('no repite nombres alternativos ni incluye el propio nombre', () => {
    expect(
      alternateNames({
        id: 'x',
        name: 'clase de armadura',
        name_en: 'Armor Class',
        topics: [],
        terms: [
          { system: 'a', es: 'Clase de Armadura', en: 'Armor Class' },
          { system: 'b', en: 'armor class' },
        ],
      })
    ).toEqual(['Armor Class'])
  })

  it('la portada publica el DefinedTermSet con todos los conceptos', () => {
    const json = definedTermSetJsonLd(fixtureIndex.concepts)
    expect(json['@id']).toBe(GLOSSARY_ID)
    expect(json.hasDefinedTerm.map((t) => t.name)).toEqual(['concepto de prueba'])
  })
})
