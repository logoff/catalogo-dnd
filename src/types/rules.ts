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
  note?: string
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
  terms: RulesTerm[]
  related?: string[]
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
