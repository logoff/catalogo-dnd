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

// Las nueve ediciones oficiales de D&D que cubre la fase 1, en orden cronológico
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
