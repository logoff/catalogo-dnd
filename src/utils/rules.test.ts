import { describe, it, expect } from 'vitest'
import type { DerivationKind, RpgSystem } from '@/types/rpg'
import type { RulesAnswer, RulesSystem } from '@/types/rules'
import {
  answerKind,
  coverageGaps,
  coverageTargets,
  effectiveAnswer,
  inheritanceParent,
  type RulesContext,
} from './rules'

const system = (slug: string, parent?: string, kind: DerivationKind = 'revision'): RpgSystem => ({
  slug,
  name: slug,
  family: 'dungeons-and-dragons',
  publisher: 'Wizards of the Coast',
  date: '2000',
  description: '',
  features: [],
  licenses: [],
  links: [],
  ...(parent ? { derived_from: [{ system: parent, kind }] } : {}),
})

const answer = (summary: string, extra: Partial<RulesAnswer> = {}): RulesAnswer => ({
  summary,
  text: summary,
  references: [{ product: '2024/PHB', language: 'castellano', pages: '1' }],
  ...extra,
})

const rulesOf = (slug: string, answers: Record<string, RulesAnswer>): RulesSystem => ({
  system: slug,
  answers,
})

function context(systems: RpgSystem[], rules: RulesSystem[]): RulesContext {
  return {
    systems: new Map(systems.map((s) => [s.slug, s])),
    rules: new Map(rules.map((r) => [r.system, r])),
  }
}

const ctx = context(
  [
    system('dnd-add2'),
    system('dnd-3e', 'dnd-add2', 'major_rewrite'),
    system('dnd-3-5', 'dnd-3e', 'revision'),
    system('dnd-4e', 'dnd-3-5', 'major_rewrite'),
    system('pathfinder-1e', 'dnd-3-5', 'compatible'),
  ],
  [
    rulesOf('dnd-add2', { ataque: answer('GAC0') }),
    rulesOf('dnd-3e', { ataque: answer('d20 + ataque base'), muerte: answer('-10 PG') }),
    rulesOf('dnd-3-5', { muerte: answer('-10 PG', { same_as: 'dnd-3e' }) }),
    rulesOf('dnd-4e', { muerte: answer('Tiradas de salvación contra la muerte') }),
  ]
)

describe('Herencia de las respuestas', () => {
  it('D&D 3.5 hereda de 3.0 lo que no responde', () => {
    const effective = effectiveAnswer('dnd-3-5', 'ataque', ctx)
    expect(effective?.answer.summary).toBe('d20 + ataque base')
    expect(effective?.inheritedFrom).toBe('dnd-3e')
    expect(answerKind(effective!)).toBe('inherited')
  })

  it('hereda por varias derivaciones compatibles seguidas', () => {
    const effective = effectiveAnswer('pathfinder-1e', 'ataque', ctx)
    expect(effective?.inheritedFrom).toBe('dnd-3e')
  })

  it('no hereda nada tras una reescritura', () => {
    expect(effectiveAnswer('dnd-4e', 'ataque', ctx)).toBeUndefined()
    // Y 3.0 tampoco hereda de AD&D 2.ª, de la que es una reescritura
    expect(effectiveAnswer('dnd-3e', 'ataque', ctx)?.inheritedFrom).toBeUndefined()
    expect(inheritanceParent(ctx.systems.get('dnd-4e'))).toBeUndefined()
  })

  it('distingue la respuesta propia que cambia de la que declara same_as', () => {
    expect(answerKind(effectiveAnswer('dnd-4e', 'muerte', ctx)!)).toBe('change')
    const same = effectiveAnswer('dnd-3-5', 'muerte', ctx)!
    expect(answerKind(same)).toBe('same')
    expect(same.inheritedFrom).toBeUndefined()
  })

  it('no entra en un bucle si el árbol tiene un ciclo', () => {
    const cyclic = context(
      [system('a', 'b', 'revision'), system('b', 'a', 'revision')],
      [rulesOf('a', {}), rulesOf('b', {})]
    )
    expect(effectiveAnswer('a', 'ataque', cyclic)).toBeUndefined()
  })
})

describe('Cobertura', () => {
  it('nombra el sistema y el tema que faltan, contando la herencia', () => {
    expect(
      coverageGaps(['ataque', 'muerte'], ['dnd-3-5', 'dnd-4e'], ctx, { profiles: false })
    ).toEqual([{ system: 'dnd-4e', topic: 'ataque' }])
  })

  it('pide el perfil de estilo de cada sistema', () => {
    expect(coverageGaps([], ['dnd-3-5'], ctx)).toEqual([{ system: 'dnd-3-5' }])
  })

  it('exige siempre las ediciones de D&D y, mientras se cargan, los otros juegos con respuestas', () => {
    const targets = coverageTargets(new Set(['daggerheart']), false)
    expect(targets.filter((t) => t.system.startsWith('dnd-'))).toHaveLength(9)
    expect(targets.find((t) => t.system === 'dnd-4e')?.profile).toBe(true)
    expect(targets.find((t) => t.system === 'daggerheart')).toEqual({
      system: 'daggerheart',
      profile: false,
    })
    expect(targets.some((t) => t.system === 'shadowdark')).toBe(false)
  })

  it('en modo estricto exige los once otros juegos con perfil', () => {
    const others = coverageTargets(new Set(), true, false).filter(
      (t) => !t.system.startsWith('dnd-')
    )
    expect(others).toHaveLength(11)
    expect(others.every((t) => t.profile)).toBe(true)
  })

  it('los juegos OSR y NSR se exigen con perfil en modo estricto y solo con respuestas mientras se cargan', () => {
    const loading = coverageTargets(new Set(['mork-borg']), true, false)
    expect(loading.find((t) => t.system === 'mork-borg')).toEqual({
      system: 'mork-borg',
      profile: false,
    })
    expect(loading.some((t) => t.system === 'old-school-essentials')).toBe(false)
    const strict = coverageTargets(new Set(), true, true)
    expect(strict.find((t) => t.system === 'old-school-essentials')?.profile).toBe(true)
  })
})
