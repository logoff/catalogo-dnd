// Datos de la sección de reglas comparadas (data/reglas/, esquemas rules-*.jsonschema)

export type RulesLanguage = 'english' | 'castellano'

// Dónde se comprueba un dato: un libro de 5E o 2024 del catálogo («2024/PHB»), un libro de
// data/rol/books («dnd-add2/players-handbook») o un documento abierto de data/rol/licenses.
// quote solo en documentos abiertos: texto literal tal como aparece
export interface RulesReference {
  product?: string
  book?: string
  document?: string
  version?: string
  language: RulesLanguage
  // Impresión cuando el libro tiene varias con distinta paginación
  printing?: string
  pages?: string
  section?: string
  quote?: string
}

export type RulesTopicGroup =
  'character' | 'resolution' | 'combat' | 'magic' | 'adventure' | 'dungeon_master'

export interface RulesTopic {
  id: string
  // Título en forma de pregunta
  question: string
  group: RulesTopicGroup
  order: number
  intro: string
}

export type RulesLevel = 'low' | 'medium' | 'high'

export interface RulesAxis {
  id: string
  name: string
  description: string
  levels: { id: RulesLevel; name: string }[]
}

export interface RulesTermForm {
  term: string
  references: RulesReference[]
}

export interface RulesTerm {
  system: string
  // Término de su edición en castellano, si el sistema salió en castellano
  es?: RulesTermForm
  en: RulesTermForm
  // Lo que cambia en ese sistema respecto a la referencia, y sus páginas si no son las del término
  note?: string
  note_references?: RulesReference[]
}

export interface RulesConcept {
  id: string
  // Nombre en castellano (el del SRD 5.2.1 en castellano si está en él)
  name: string
  name_references: RulesReference[]
  name_en: string
  topics: string[]
  definition: {
    text?: string
    references?: RulesReference[]
    quote?: RulesReference
  }
  // Cómo funciona en cada bloque de la sección
  comparison?: Partial<Record<RulesBlock, RulesParagraph>>
  terms: RulesTerm[]
  related?: string[]
}

// Bloques de la sección: ediciones de D&D, otros juegos y OSR y NSR
export type RulesBlock = 'dnd' | 'other' | 'osr_nsr'

export interface RulesParagraph {
  text: string
  references: RulesReference[]
}

export interface RulesVariant {
  label: string
  text: string
  references: RulesReference[]
}

export interface RulesAnswer {
  // Respuesta corta para la matriz del tema
  summary: string
  text: string
  references: RulesReference[]
  // Sistema con la misma regla, verificado, cuando no se hereda
  same_as?: string
  variants?: RulesVariant[]
}

export interface RulesProfileAxis {
  axis: string
  level: RulesLevel
  // Temas que justifican el nivel
  topics: string[]
  note?: string
}

export interface RulesProfile {
  text: string
  axes: RulesProfileAxis[]
}

export interface RulesSystem {
  system: string
  answers: Record<string, RulesAnswer>
  profile?: RulesProfile
}

export interface RulesVocabularyEntry {
  wrong: string
  right: string
  references: RulesReference[]
}

// Índice de la sección (virtual:rules-index), calculado en el build

// Sistema del árbol, con lo que hace falta para la herencia y para enlazar a su ficha
// Recomendación «Si te gusta…, prueba…» de un sistema
export type { RulesRecommendation } from '@/utils/rulesRecommendations'
import type { RulesRecommendation } from '@/utils/rulesRecommendations'

export interface RulesSystemSummary {
  slug: string
  name: string
  date: string
  // Ficha del sistema: /ediciones/…, /rol/… o el catálogo oficial de 5E y 2024
  path: string
  derived_from?: { system: string; kind: string }[]
  // Tiene archivo de respuestas en data/reglas/sistemas
  hasRules: boolean
  // Edición oficial de D&D; los demás son otros juegos de la familia, que no son de Wizards
  dnd: boolean
  // Juegos del bloque «OSR y NSR» (RULES_OSR_NSR): su movimiento
  movement?: 'osr' | 'nsr'
  // Sistemas parecidos por perfil de estilo (src/utils/rulesRecommendations.ts)
  recommendations?: RulesRecommendation[]
}

export interface RulesConceptSummary {
  id: string
  name: string
  name_en: string
  topics: string[]
  related?: string[]
  // Términos de cada sistema, sin sus referencias
  terms: { system: string; es?: string; en: string }[]
}

// Título y enlace de un libro o documento citado, por la clave de referenceKey
export interface RulesSource {
  title: string
  // Ficha del libro en el catálogo o del documento abierto
  href: string
  // Solo en documentos abiertos: la licencia que cubre las citas en ese idioma y versión
  license?: { slug: string; name: string }
}

export interface RulesNoticeSet {
  attributions: { document: string; text: string }[]
  ogl?: { fullText: string; section15: string[] }
  orc: { document: string; text: string }[]
  documents: { slug: string; name: string }[]
}

export interface RulesIndex {
  topics: RulesTopic[]
  axes: RulesAxis[]
  systems: RulesSystemSummary[]
  concepts: RulesConceptSummary[]
  sources: Record<string, RulesSource>
  notices: RulesNoticeSet
}
