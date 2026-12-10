import type { RulesConcept, RulesConceptSummary } from '@/types/rules'
import { SITE_URL } from './constants'

// Datos estructurados de schema.org del glosario de reglas: cada concepto es un DefinedTerm del
// conjunto DefinedTermSet de la portada, con su nombre en inglés y los términos de cada sistema
// como nombres alternativos, para que los buscadores sepan que son lo mismo

export const GLOSSARY_ID = `${SITE_URL}/reglas#glosario`
const GLOSSARY_NAME = 'Glosario de reglas de Dungeons & Dragons'

const conceptUrl = (id: string) => `${SITE_URL}/reglas/${id}`

// Nombres alternativos: el nombre en inglés y los términos de cada sistema, sin repetir ni
// incluir el propio nombre (sin distinguir mayúsculas)
export function alternateNames(concept: RulesConceptSummary): string[] {
  const seen = new Set([concept.name.toLowerCase()])
  const names: string[] = []
  for (const name of [concept.name_en, ...concept.terms.flatMap((t) => [t.es, t.en])]) {
    if (!name || seen.has(name.toLowerCase())) continue
    seen.add(name.toLowerCase())
    names.push(name)
  }
  return names
}

export function definedTermJsonLd(concept: RulesConcept) {
  const summary: RulesConceptSummary = {
    id: concept.id,
    name: concept.name,
    name_en: concept.name_en,
    topics: concept.topics,
    terms: concept.terms.map((t) => ({ system: t.system, es: t.es?.term, en: t.en.term })),
  }
  const description = concept.definition.text ?? concept.definition.quote?.quote
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': conceptUrl(concept.id),
    url: conceptUrl(concept.id),
    name: concept.name,
    alternateName: alternateNames(summary),
    ...(description ? { description } : {}),
    inLanguage: 'es',
    inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': GLOSSARY_ID, name: GLOSSARY_NAME },
  }
}

export function definedTermSetJsonLd(concepts: RulesConceptSummary[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': GLOSSARY_ID,
    url: `${SITE_URL}/reglas`,
    name: GLOSSARY_NAME,
    inLanguage: 'es',
    hasDefinedTerm: concepts.map((c) => ({
      '@type': 'DefinedTerm',
      '@id': conceptUrl(c.id),
      url: conceptUrl(c.id),
      name: c.name,
      alternateName: alternateNames(c),
    })),
  }
}
