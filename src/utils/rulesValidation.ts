import type { License, RpgSystem } from '@/types/rpg'
import type {
  RulesAxis,
  RulesConcept,
  RulesLanguage,
  RulesReference,
  RulesSystem,
  RulesTopic,
  RulesVocabularyEntry,
} from '@/types/rules'

import { emphasisProblems } from './emphasis.ts'
import { blockOf } from './rulesIndex.ts'

// Reglas cruzadas de los datos de la sección de reglas que no puede comprobar el esquema. Cada
// función devuelve la lista de problemas, vacía si todo está bien; los tests la exigen vacía

// Identificadores que no puede tener un concepto porque son rutas de /reglas
export const RESERVED_CONCEPT_IDS = ['temas', 'sistemas', 'comparar', 'avisos']

export interface RulesPrinting {
  product?: string
  book?: string
  language: RulesLanguage
  printings: string[]
}

// Lo que se valida: cada ficha con el nombre de su archivo, sin extensión
export interface RulesData {
  topics: RulesTopic[]
  axes: RulesAxis[]
  concepts: { file: string; concept: RulesConcept }[]
  systems: { file: string; rules: RulesSystem }[]
  vocabulary: RulesVocabularyEntry[]
  printings: RulesPrinting[]
  inventory: string
}

// El resto del catálogo al que remiten: idiomas de cada libro («2024/PHB», «dnd-add2/slug»)
export interface RulesCatalog {
  systems: RpgSystem[]
  products: Map<string, Set<RulesLanguage>>
  books: Map<string, Set<RulesLanguage>>
  // Libros básicos de cada sistema («dnd-add2/players-handbook-2e»): deciden si salió en castellano
  coreBooks: Set<string>
  // Libros cuya edición en castellano solo está anunciada (todas con fecha posterior a hoy)
  unreleasedSpanish?: Set<string>
  licenses: License[]
}

interface Located {
  where: string
  reference: RulesReference
}

// Todas las referencias de los datos, con dónde están
export function allReferences(data: RulesData): Located[] {
  const found: Located[] = []
  const add = (where: string, refs: RulesReference[] | undefined) =>
    refs?.forEach((reference) => found.push({ where, reference }))
  for (const { file, concept } of data.concepts) {
    add(`concepto ${file} (nombre)`, concept.name_references)
    add(`concepto ${file} (definición)`, concept.definition.references)
    if (concept.definition.quote) add(`concepto ${file} (cita)`, [concept.definition.quote])
    for (const [block, paragraph] of Object.entries(concept.comparison ?? {})) {
      add(`concepto ${file} (comparación, ${block})`, paragraph.references)
    }
    for (const term of concept.terms) {
      add(`concepto ${file} (término de ${term.system} en castellano)`, term.es?.references)
      add(`concepto ${file} (término de ${term.system} en inglés)`, term.en.references)
      add(`concepto ${file} (nota de ${term.system})`, term.note_references)
    }
  }
  for (const { file, rules } of data.systems) {
    for (const [topic, answer] of Object.entries(rules.answers)) {
      add(`sistema ${file}, tema ${topic}`, answer.references)
      answer.variants?.forEach((v) =>
        add(`sistema ${file}, tema ${topic}, ${v.label}`, v.references)
      )
    }
  }
  data.vocabulary.forEach((e) => add(`vocabulario «${e.wrong}»`, e.references))
  return found
}

// Cada referencia apunta a un libro o documento que existe, en el idioma que dice, y con la
// impresión si el libro tiene varias
export function referenceProblems(data: RulesData, catalog: RulesCatalog): string[] {
  const problems: string[] = []
  const documents = new Set(catalog.licenses.map((l) => l.slug))
  const printings = new Map(
    data.printings.map((p) => [`${p.product ?? p.book}|${p.language}`, p.printings])
  )
  for (const { where, reference: ref } of allReferences(data)) {
    const target = ref.product ?? ref.book
    if (ref.product || ref.book) {
      const languages = (ref.product ? catalog.products : catalog.books).get(target!)
      if (!languages) {
        problems.push(`${where}: no existe el libro ${target}`)
        continue
      }
      if (!languages.has(ref.language)) {
        problems.push(`${where}: ${target} no tiene edición en ${ref.language}`)
      }
      const expected = printings.get(`${target}|${ref.language}`)
      if (expected && (!ref.printing || !expected.includes(ref.printing))) {
        problems.push(`${where}: ${target} tiene varias impresiones (${expected.join(', ')})`)
      }
      if (!expected && ref.printing) {
        problems.push(`${where}: ${target} no figura con varias impresiones en impresiones.json`)
      }
    } else if (ref.document && !documents.has(ref.document)) {
      problems.push(`${where}: no existe el documento ${ref.document}`)
    }
  }
  return problems
}

// Los temas, conceptos, sistemas y ejes a los que remiten los datos existen, y cada archivo se
// llama como su identificador
export function relationProblems(data: RulesData, catalog: RulesCatalog): string[] {
  const problems: string[] = []
  const topics = new Set(data.topics.map((t) => t.id))
  const concepts = new Set(data.concepts.map((c) => c.concept.id))
  const systems = new Set(catalog.systems.map((s) => s.slug))
  const axes = new Set(data.axes.map((a) => a.id))
  const duplicated = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i)
  for (const id of duplicated(data.topics.map((t) => t.id))) problems.push(`tema repetido: ${id}`)

  for (const { file, concept } of data.concepts) {
    if (file !== concept.id) problems.push(`concepto ${file}: el archivo no se llama como su id`)
    if (RESERVED_CONCEPT_IDS.includes(concept.id)) {
      problems.push(`concepto ${concept.id}: es una ruta reservada de /reglas`)
    }
    concept.topics.forEach(
      (t) => topics.has(t) || problems.push(`concepto ${file}: no existe el tema ${t}`)
    )
    concept.related?.forEach(
      (c) => concepts.has(c) || problems.push(`concepto ${file}: no existe el relacionado ${c}`)
    )
    for (const id of duplicated(concept.terms.map((t) => t.system))) {
      problems.push(`concepto ${file}: término repetido para ${id}`)
    }
    concept.terms.forEach(
      (t) =>
        systems.has(t.system) || problems.push(`concepto ${file}: no existe el sistema ${t.system}`)
    )
  }

  for (const { file, rules } of data.systems) {
    if (file !== rules.system)
      problems.push(`sistema ${file}: el archivo no se llama como su sistema`)
    if (!systems.has(rules.system)) problems.push(`sistema ${file}: no existe en data/rol/systems`)
    for (const [topic, answer] of Object.entries(rules.answers)) {
      if (!topics.has(topic)) problems.push(`sistema ${file}: no existe el tema ${topic}`)
      if (answer.same_as && !systems.has(answer.same_as)) {
        problems.push(`sistema ${file}, tema ${topic}: no existe el sistema ${answer.same_as}`)
      }
    }
    if (rules.profile) {
      const used = rules.profile.axes.map((a) => a.axis)
      for (const axis of axes) {
        if (!used.includes(axis))
          problems.push(`sistema ${file}: el perfil no valora el eje ${axis}`)
      }
      for (const axis of rules.profile.axes) {
        if (!axes.has(axis.axis)) problems.push(`sistema ${file}: no existe el eje ${axis.axis}`)
        axis.topics.forEach(
          (t) =>
            topics.has(t) ||
            problems.push(`sistema ${file}, eje ${axis.axis}: no existe el tema ${t}`)
        )
      }
      for (const id of duplicated(used)) problems.push(`sistema ${file}: eje repetido ${id}`)
    }
  }
  return problems
}

// ¿Ha salido ya una edición con esta fecha? Las fechas pueden ser parciales («2027», «2014-12»);
// sin fecha cuenta como publicada (casi siempre son ediciones antiguas sin dato exacto)
export function isReleased(date: string | undefined | null, today: string): boolean {
  return !date || date <= today
}

// Libros con edición en castellano anunciada pero no publicada: todas sus ediciones en castellano
// tienen una fecha posterior a hoy
export function unreleasedSpanishBooks(
  books: Map<string, { language: string; date?: string | null }[]>,
  today: string
): Set<string> {
  const unreleased = new Set<string>()
  for (const [book, editions] of books) {
    const spanish = editions.filter((e) => e.language === 'castellano')
    if (spanish.length > 0 && !spanish.some((e) => isReleased(e.date, today))) unreleased.add(book)
  }
  return unreleased
}

// Un sistema salió en castellano si tiene catálogo oficial (5E y 2024) o algún libro básico con
// edición en castellano ya publicada (no basta un libro de ambientación, una aventura ni una
// edición solo anunciada)
export function systemsInSpanish(catalog: RulesCatalog): Set<string> {
  const spanish = new Set(catalog.systems.filter((s) => s.official_catalog).map((s) => s.slug))
  for (const [book, languages] of catalog.books) {
    if (
      catalog.coreBooks.has(book) &&
      languages.has('castellano') &&
      !catalog.unreleasedSpanish?.has(book)
    ) {
      spanish.add(book.split('/')[0])
    }
  }
  return spanish
}

// Si el sistema salió en castellano, su término lleva la forma en castellano
export function termProblems(data: RulesData, catalog: RulesCatalog): string[] {
  const spanish = systemsInSpanish(catalog)
  const problems: string[] = []
  for (const { file, concept } of data.concepts) {
    for (const term of concept.terms) {
      if (spanish.has(term.system) && !term.es) {
        problems.push(`concepto ${file}: ${term.system} salió en castellano y falta su término`)
      }
      if (!spanish.has(term.system) && term.es) {
        problems.push(
          `concepto ${file}: ${term.system} no salió en castellano y tiene término en castellano`
        )
      }
    }
  }
  return problems
}

// Cada concepto compara cómo funciona en cada bloque de la sección con algún término: el párrafo
// de ese bloque es obligatorio. `pending` son los conceptos que aún no tienen la comparación escrita
export function comparisonProblems(
  data: RulesData,
  catalog: RulesCatalog,
  osrNsr: string[],
  pending: string[] = []
): string[] {
  const systems = new Map(catalog.systems.map((s) => [s.slug, s]))
  const osr = new Set(osrNsr)
  const problems: string[] = []
  for (const { file, concept } of data.concepts) {
    if (pending.includes(file)) continue
    const blocks = new Set(
      concept.terms.map((t) => {
        const system = systems.get(t.system)
        return blockOf({
          dnd: Boolean(system?.official),
          movement: system && osr.has(system.slug) ? system.movement : undefined,
        })
      })
    )
    for (const block of blocks) {
      if (!concept.comparison?.[block]) {
        problems.push(`concepto ${file}: falta la comparación del bloque ${block}`)
      }
    }
  }
  pending
    .filter((id) => data.concepts.find((c) => c.file === id)?.concept.comparison)
    .forEach((id) => problems.push(`concepto ${id}: ya tiene comparación, sácalo de pendientes`))
  return problems
}

// Textos propios de los datos, donde se vigila el vocabulario. No incluye las citas literales
// ni los términos oficiales, que se reproducen tal como los escribe cada libro
export function ownTexts(data: RulesData): { where: string; text: string }[] {
  const texts: { where: string; text: string }[] = []
  const add = (where: string, text: string | undefined) => text && texts.push({ where, text })
  data.topics.forEach((t) => {
    add(`tema ${t.id}`, t.question)
    add(`tema ${t.id}`, t.intro)
  })
  for (const { file, concept } of data.concepts) {
    add(`concepto ${file}`, concept.definition.text)
    Object.values(concept.comparison ?? {}).forEach((p) => add(`concepto ${file}`, p.text))
    concept.terms.forEach((t) => add(`concepto ${file}`, t.note))
  }
  for (const { file, rules } of data.systems) {
    for (const [topic, answer] of Object.entries(rules.answers)) {
      add(`sistema ${file}, tema ${topic}`, answer.summary)
      add(`sistema ${file}, tema ${topic}`, answer.text)
      answer.variants?.forEach((v) => add(`sistema ${file}, tema ${topic}`, v.text))
    }
    add(`sistema ${file}, perfil`, rules.profile?.text)
    rules.profile?.axes.forEach((a) => add(`sistema ${file}, perfil`, a.note))
  }
  return texts
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Ninguna forma vigilada aparece, como palabra completa y distinguiendo mayúsculas. Lo que va
// entre comillas angulares es una mención del término («Clase de Armadura» en tal edición) y no
// cuenta
export function vocabularyProblems(data: RulesData): string[] {
  const problems: string[] = []
  for (const entry of data.vocabulary) {
    const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escape(entry.wrong)}(?![\\p{L}\\p{N}])`, 'u')
    for (const { where, text: raw } of ownTexts(data)) {
      const text = raw.replace(/«[^»]*»/g, '')
      if (pattern.test(text)) problems.push(`${where}: «${entry.wrong}» debe ser «${entry.right}»`)
    }
  }
  return problems
}

// Identificadores de una tabla del inventario: la primera columna, entre comillas invertidas,
// de las filas bajo el encabezado dado
export function inventoryIds(inventory: string, heading: string): string[] {
  const section = inventory.split(/^## /m).find((s) => s.startsWith(`${heading}\n`)) ?? ''
  return [...section.matchAll(/^\|\s*`([a-z0-9-]+)`\s*\|/gm)].map((m) => m[1])
}

// Cada tema y concepto está en el inventario, y al revés
export function inventoryProblems(data: RulesData): string[] {
  const problems: string[] = []
  const compare = (kind: string, heading: string, ids: string[]) => {
    const listed = inventoryIds(data.inventory, heading)
    ids
      .filter((id) => !listed.includes(id))
      .forEach((id) => problems.push(`${kind} ${id}: falta en el inventario`))
    listed
      .filter((id) => !ids.includes(id))
      .forEach((id) => problems.push(`${kind} ${id}: está en el inventario y no existe`))
  }
  compare(
    'tema',
    'Temas',
    data.topics.map((t) => t.id)
  )
  compare(
    'concepto',
    'Conceptos',
    data.concepts.map((c) => c.concept.id)
  )
  return problems
}

// Máximo de destacados por párrafo de una comparación
export const MAX_EMPHASIS = 3

// La marca de énfasis (**así**) solo se admite en las comparaciones de los conceptos, bien
// cerrada y con pocos destacados por párrafo; en el resto de textos propios no se pinta
export function emphasisMarkupProblems(data: RulesData): string[] {
  const problems: string[] = []
  const comparisons = new Set<string>()
  for (const { file, concept } of data.concepts) {
    for (const [block, paragraph] of Object.entries(concept.comparison ?? {})) {
      comparisons.add(paragraph.text)
      paragraph.text
        .split('\n\n')
        .forEach((text, i) =>
          emphasisProblems(text, MAX_EMPHASIS).forEach((problem) =>
            problems.push(`concepto ${file}, bloque ${block}, párrafo ${i + 1}: ${problem}`)
          )
        )
    }
  }
  ownTexts(data)
    .filter(({ text }) => !comparisons.has(text) && text.includes('**'))
    .forEach(({ where }) => problems.push(`${where}: la marca ** solo va en las comparaciones`))
  return problems
}

export function rulesProblems(data: RulesData, catalog: RulesCatalog): string[] {
  return [
    ...emphasisMarkupProblems(data),
    ...relationProblems(data, catalog),
    ...referenceProblems(data, catalog),
    ...termProblems(data, catalog),
    ...vocabularyProblems(data),
    ...inventoryProblems(data),
  ]
}
