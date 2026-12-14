import type { Product } from '@/types'
import type { License, RpgBook, RpgSystem } from '@/types/rpg'
import type {
  RulesAxis,
  RulesBlock,
  RulesConcept,
  RulesIndex,
  RulesReference,
  RulesSource,
  RulesSystem,
  RulesTopic,
} from '@/types/rules'
import { systemPath } from './rpg.ts'
import { licenseNotices, quoteSource, type LocatedQuote } from './rulesLicenses.ts'
import { RULES_OSR_NSR } from './rules.ts'
import { profilesOf, recommendSystems } from './rulesRecommendations.ts'

// Construye el índice de la sección de reglas (virtual:rules-index) en el build: temas, ejes,
// sistemas, resumen de los conceptos, el título y el enlace de cada libro citado y los avisos de
// licencia de las citas. Las respuestas y las fichas completas de los conceptos van en trozos aparte

// Clave de la fuente de una referencia en RulesIndex.sources
export function referenceKey(ref: RulesReference): string {
  if (ref.product) return `product:${ref.product}|${ref.language}`
  if (ref.book) return `book:${ref.book}|${ref.language}`
  return `document:${ref.document}|${ref.version ?? ''}|${ref.language}`
}

// Todas las referencias de un concepto o de las respuestas de un sistema
export function conceptReferences(concept: RulesConcept): RulesReference[] {
  return [
    ...concept.name_references,
    ...(concept.definition.references ?? []),
    ...(concept.definition.quote ? [concept.definition.quote] : []),
    ...Object.values(concept.comparison ?? {}).flatMap((p) => p.references),
    ...concept.terms.flatMap((t) => [
      ...(t.es?.references ?? []),
      ...t.en.references,
      ...(t.note_references ?? []),
    ]),
  ]
}

export function systemReferences(rules: RulesSystem): RulesReference[] {
  return Object.values(rules.answers).flatMap((a) => [
    ...a.references,
    ...(a.variants ?? []).flatMap((v) => v.references),
  ])
}

// Ruta de la ficha del sistema: las ediciones anteriores y otros juegos con systemPath, y la 5E y
// la 2024, su catálogo oficial
export function rulesSystemPath(system: RpgSystem): string {
  return system.official_catalog ?? systemPath(system)
}

export interface RulesIndexInput {
  topics: RulesTopic[]
  axes: RulesAxis[]
  concepts: RulesConcept[]
  rules: RulesSystem[]
  systems: RpgSystem[]
  licenses: License[]
  // Libros de 5E y 2024 con la edición del catálogo de la que salen
  products: { edition: '2014' | '2024'; product: Product }[]
  books: RpgBook[]
  // Juegos del bloque «OSR y NSR»; por defecto, RULES_OSR_NSR
  osrNsr?: string[]
}

function productSource(edition: string, product: Product, language: string): RulesSource {
  const titled = product.publications.find((p) => p.language === language && p.title)
  return {
    title: titled?.title ?? product.code,
    href: `/producto/${edition}/${product.code.toLowerCase()}`,
  }
}

function bookSource(book: RpgBook, language: string, systems: RpgSystem[]): RulesSource {
  const edition = book.editions.find((e) => e.language === language)
  const system = systems.find((s) => s.slug === book.system)
  return {
    title: edition?.title ?? book.title,
    href: `${system ? systemPath(system) : `/rol/${book.system}`}/${book.slug}`,
  }
}

export function buildRulesIndex(input: RulesIndexInput): RulesIndex {
  const { topics, axes, concepts, rules, systems, licenses } = input
  const withRules = new Set(rules.map((r) => r.system))
  const osrNsr = new Set(input.osrNsr ?? RULES_OSR_NSR)
  const licenseMap = new Map(licenses.map((l) => [l.slug, l]))
  const products = new Map(input.products.map((p) => [`${p.edition}/${p.product.code}`, p]))
  const books = new Map(input.books.map((b) => [`${b.system}/${b.slug}`, b]))

  const references = [...concepts.flatMap(conceptReferences), ...rules.flatMap(systemReferences)]
  const sources: Record<string, RulesSource> = {}
  for (const ref of references) {
    const key = referenceKey(ref)
    if (sources[key]) continue
    if (ref.product) {
      const found = products.get(ref.product)
      if (found) sources[key] = productSource(found.edition, found.product, ref.language)
    } else if (ref.book) {
      const book = books.get(ref.book)
      if (book) sources[key] = bookSource(book, ref.language, systems)
    } else if (ref.document) {
      const document = licenseMap.get(ref.document)
      if (!document) continue
      const license = licenseMap.get(quoteSource(ref, licenseMap)?.notice.license ?? '')
      sources[key] = {
        title: document.short_name ?? document.name,
        href: `/licencia/${document.slug}`,
        ...(license
          ? { license: { slug: license.slug, name: license.short_name ?? license.name } }
          : {}),
      }
    }
  }

  const quotes: LocatedQuote[] = references
    .filter((reference) => reference.quote)
    .map((reference) => ({ where: '', reference }))
  const notices = licenseNotices(quotes, licenseMap)
  const recommendations = recommendSystems(profilesOf(rules), systems)

  return {
    topics: [...topics].sort((a, b) => a.order - b.order),
    axes,
    systems: [...systems]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((s) => ({
        slug: s.slug,
        name: s.name,
        date: s.date,
        path: rulesSystemPath(s),
        ...(s.derived_from
          ? { derived_from: s.derived_from.map((d) => ({ system: d.system, kind: d.kind })) }
          : {}),
        hasRules: withRules.has(s.slug),
        dnd: Boolean(s.official),
        ...(s.movement && osrNsr.has(s.slug) ? { movement: s.movement } : {}),
        ...(recommendations.get(s.slug)?.length
          ? { recommendations: recommendations.get(s.slug) }
          : {}),
      })),
    concepts: [...concepts]
      .sort((a, b) => a.name.localeCompare(b.name, 'es'))
      .map((c) => ({
        id: c.id,
        name: c.name,
        name_en: c.name_en,
        topics: c.topics,
        ...(c.related ? { related: c.related } : {}),
        terms: c.terms.map((t) => ({
          system: t.system,
          ...(t.es ? { es: t.es.term } : {}),
          en: t.en.term,
        })),
      })),
    sources,
    notices: {
      attributions: notices.attributions.map((n) => ({ document: n.document, text: n.text })),
      ...(notices.ogl ? { ogl: notices.ogl } : {}),
      orc: notices.orc.map((n) => ({ document: n.document, text: n.text })),
      documents: notices.documents.map((d) => ({ slug: d.slug, name: d.name })),
    },
  }
}

// Bloque de la sección al que pertenece un sistema: el de la comparación de los conceptos
export function blockOf(system: { dnd: boolean; movement?: 'osr' | 'nsr' }): RulesBlock {
  if (system.dnd) return 'dnd'
  return system.movement ? 'osr_nsr' : 'other'
}

// Sistemas en bloques: las ediciones de D&D, los otros juegos y, aparte, los juegos OSR y los NSR,
// cada uno en su orden
export function splitSystems<T extends { dnd: boolean; movement?: 'osr' | 'nsr' }>(
  systems: T[]
): { dnd: T[]; others: T[]; osr: T[]; nsr: T[] } {
  return {
    dnd: systems.filter((s) => s.dnd),
    others: systems.filter((s) => !s.dnd && !s.movement),
    osr: systems.filter((s) => s.movement === 'osr'),
    nsr: systems.filter((s) => s.movement === 'nsr'),
  }
}
