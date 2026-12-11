import type { RulesLanguage, RulesReference, RulesTopicGroup } from '@/types/rules'

// Textos de la sección de reglas

// Nombre de la sección en la cabecera y en la portada; las migas empiezan por RULES_CRUMB
export const RULES_NAME = 'Reglas comparadas'
export const RULES_CRUMB = 'Reglas'

// Grupos de temas en el orden en que se muestran
export const topicGroupNames: Record<RulesTopicGroup, string> = {
  character: 'Personaje',
  resolution: 'Resolución',
  combat: 'Combate',
  magic: 'Magia',
  adventure: 'Aventura y campaña',
  dungeon_master: 'El Dungeon Master',
}

export const TOPIC_GROUPS = Object.keys(topicGroupNames) as RulesTopicGroup[]

export const languageNames: Record<RulesLanguage, string> = {
  english: 'inglés',
  castellano: 'castellano',
}

// «p. 27», «pp. 27-29» o «pp. 27, 31»
export function formatPages(pages: string): string {
  return /[-,]/.test(pages) ? `pp. ${pages}` : `p. ${pages}`
}

// Lo que sigue al título del libro en una referencia: idioma, impresión, versión, sección y página
export function referenceDetail(ref: RulesReference): string {
  const qualifiers = [
    ref.version && `versión ${ref.version}`,
    languageNames[ref.language],
    ref.printing,
  ].filter(Boolean)
  const place = [ref.section && `«${ref.section}»`, ref.pages && formatPages(ref.pages)].filter(
    Boolean
  )
  return [`(${qualifiers.join(', ')})`, ...place].join(', ')
}
