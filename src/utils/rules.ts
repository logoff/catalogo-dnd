import type { RulesAnswer, RulesSystem } from '@/types/rules'

// Lógica pura de la sección de reglas: herencia de las respuestas por el árbol de sistemas

// Solo se hereda a través de las derivaciones que conservan las reglas: tras una reescritura
// (major_rewrite) o una inspiración, cada sistema responde por sí mismo
const INHERITING_KINDS = new Set(['revision', 'compatible'])

// Lo que hace falta de un sistema para la herencia: sus derivaciones (RpgSystem o su resumen del
// índice de la sección)
export interface InheritingSystem {
  derived_from?: { system: string; kind: string }[]
}

// Sistema del que hereda las respuestas que no da: su primera derivación, si conserva las reglas
export function inheritanceParent(system: InheritingSystem | undefined): string | undefined {
  const first = system?.derived_from?.[0]
  return first && INHERITING_KINDS.has(first.kind) ? first.system : undefined
}

export interface EffectiveAnswer {
  answer: RulesAnswer
  // Sistema que da la respuesta
  owner: string
  // Si es heredada, el sistema del que procede (el mismo que owner)
  inheritedFrom?: string
}

export interface RulesContext {
  rules: Map<string, RulesSystem>
  systems: Map<string, InheritingSystem>
}

// Respuesta de un sistema a un tema: la propia o, si no la tiene, la del primer antecesor que la
// tenga por derivaciones de revisión o compatibles. undefined si ninguno la tiene
export function effectiveAnswer(
  system: string,
  topic: string,
  { rules, systems }: RulesContext
): EffectiveAnswer | undefined {
  const seen = new Set<string>()
  let current: string | undefined = system
  while (current && !seen.has(current)) {
    seen.add(current)
    const answer = rules.get(current)?.answers[topic]
    if (answer) {
      return current === system
        ? { answer, owner: current }
        : { answer, owner: current, inheritedFrom: current }
    }
    current = inheritanceParent(systems.get(current))
  }
  return undefined
}

// Cómo se muestra una respuesta en la evolución de un tema: «change» si es propia y cambia,
// «same» si es propia pero declara que coincide con la de otro sistema y «inherited» si la hereda
export type AnswerKind = 'change' | 'same' | 'inherited'

export function answerKind(effective: EffectiveAnswer): AnswerKind {
  if (effective.inheritedFrom) return 'inherited'
  return effective.answer.same_as ? 'same' : 'change'
}

// Las nueve ediciones oficiales de D&D (fase 1), en orden cronológico
export const RULES_DND_EDITIONS = [
  'dnd-original',
  'dnd-basic',
  'dnd-add1',
  'dnd-add2',
  'dnd-3e',
  'dnd-3-5',
  'dnd-4e',
  'dnd-5e-2014',
  'dnd-5e-2024',
]

// Otros juegos de la familia de D&D que cubre la fase 2 (add-rules-other-games)
export const RULES_OTHER_GAMES = [
  'pathfinder-1e',
  'pathfinder-2e',
  'starfinder-1e',
  'starfinder-2e',
  '13th-age',
  '13th-age-2e',
  'tales-of-the-valiant',
  'level-up-a5e',
  'daggerheart',
  'dungeon-crawl-classics',
  'shadowdark',
]

// Juegos OSR y NSR de «Otros juegos de rol» con su libro básico disponible (fase 3). Se añaden
// cuando llega su libro; los que faltan no se exigen
export const RULES_OSR_NSR: string[] = [
  'old-school-essentials',
  'basic-fantasy',
  'axis-mundi',
  'dolmenwood',
  'aventuras-en-la-marca-del-este',
  'la-marca-estelar',
  'leyendas-de-la-marca-del-este',
  'cronicas-de-la-marca-del-este',
  'castles-and-crusades',
  'swords-and-wizardry',
  'for-coin-and-blood',
  'vieja-escuela',
  'mork-borg',
  'runecairn',
  'labyrinth-lord',
  'osric',
  'hyperborea',
  'lamentations-of-the-flame-princess',
  'the-black-hack',
  'black-sword-hack',
  'estrellas-errantes',
  'into-the-odd',
  'electric-bastionland',
  'cairn',
  'cairn-2e',
  'knave-2e',
  'the-electrum-archive',
  'mausritter',
  'mythic-bastionland',
  'helveczia',
  'worlds-without-number',
  'cy-borg',
  'dungeon-hack',
  'trasgos-y-mazmorras',
]

// Todos los sistemas de la sección, con cobertura obligatoria
export const RULES_SYSTEMS = [...RULES_DND_EDITIONS, ...RULES_OTHER_GAMES, ...RULES_OSR_NSR]

// Mientras se cargan por lotes los juegos OSR y NSR, solo se exigen los que ya tienen alguna
// respuesta, y sin perfil hasta el final (tarea 6.1)
export const RULES_OSR_NSR_STRICT = true

// Mientras se cargan por lotes los otros juegos, solo se exigen los que ya tienen alguna
// respuesta, y sin perfil hasta el final; con strict, todos y con perfil (tarea 5.3)
export const RULES_OTHER_GAMES_STRICT = true

// Sistemas cuya cobertura se comprueba y si se les exige perfil
export function coverageTargets(
  withAnswers: Set<string>,
  strict: boolean = RULES_OTHER_GAMES_STRICT,
  strictOsr: boolean = RULES_OSR_NSR_STRICT
): { system: string; profile: boolean }[] {
  return [
    ...RULES_DND_EDITIONS.map((system) => ({ system, profile: true })),
    ...RULES_OTHER_GAMES.filter((system) => strict || withAnswers.has(system)).map((system) => ({
      system,
      profile: strict,
    })),
    ...RULES_OSR_NSR.filter((system) => strictOsr || withAnswers.has(system)).map((system) => ({
      system,
      profile: strictOsr,
    })),
  ]
}

export interface CoverageGap {
  system: string
  // Tema sin respuesta, propia ni heredada; sin tema si lo que falta es el perfil de estilo
  topic?: string
}

// Huecos de los sistemas dados: temas sin respuesta y, si se piden, perfiles que faltan
export function coverageGaps(
  topics: string[],
  systems: string[],
  context: RulesContext,
  { profiles = true }: { profiles?: boolean } = {}
): CoverageGap[] {
  const gaps: CoverageGap[] = []
  for (const system of systems) {
    for (const topic of topics) {
      if (!effectiveAnswer(system, topic, context)) gaps.push({ system, topic })
    }
    if (profiles && !context.rules.get(system)?.profile) gaps.push({ system })
  }
  return gaps
}

// Contexto de la herencia a partir del índice de la sección y las respuestas cargadas
export function rulesContext(
  systems: ({ slug: string } & InheritingSystem)[],
  rules: Map<string, RulesSystem>
): RulesContext {
  return { rules, systems: new Map(systems.map((s) => [s.slug, s])) }
}
