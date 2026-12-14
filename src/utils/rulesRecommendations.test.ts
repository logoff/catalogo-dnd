import { describe, it, expect } from 'vitest'
import type { RulesLevel, RulesProfile } from '@/types/rules'
import {
  areRelated,
  profileDistance,
  recommendSystems,
  sharedAxes,
  type RecommendableSystem,
} from './rulesRecommendations'

const AXES = ['letalidad', 'combate', 'exploracion', 'criterio', 'complejidad']

// Perfil de prueba a partir de cinco niveles en orden
function profile(...levels: RulesLevel[]): RulesProfile {
  return {
    text: 'Perfil de prueba',
    axes: levels.map((level, i) => ({ axis: AXES[i], level, topics: ['tema'] })),
  }
}

function system(
  slug: string,
  family: string,
  date: string,
  derived_from?: string[]
): RecommendableSystem {
  return {
    slug,
    name: slug.toUpperCase(),
    date,
    family,
    ...(derived_from ? { derived_from: derived_from.map((s) => ({ system: s })) } : {}),
  }
}

const recommend = (
  profiles: Record<string, RulesProfile>,
  systems: RecommendableSystem[],
  of: string
) =>
  recommendSystems(new Map(Object.entries(profiles)), systems)
    .get(of)!
    .map((r) => r.system)

describe('distancia y ejes coincidentes', () => {
  it('es la suma de las diferencias de nivel', () => {
    expect(
      profileDistance(
        profile('high', 'low', 'high', 'high', 'low'),
        profile('high', 'low', 'high', 'high', 'low')
      )
    ).toBe(0)
    expect(
      profileDistance(
        profile('high', 'low', 'high', 'high', 'low'),
        profile('low', 'low', 'medium', 'high', 'low')
      )
    ).toBe(3)
  })

  it('nombra los ejes en que coinciden, con su nivel', () => {
    expect(
      sharedAxes(
        profile('high', 'low', 'high', 'high', 'low'),
        profile('high', 'medium', 'high', 'low', 'low')
      )
    ).toEqual([
      { axis: 'letalidad', level: 'high' },
      { axis: 'exploracion', level: 'high' },
      { axis: 'complejidad', level: 'low' },
    ])
  })
})

describe('relación entre sistemas', () => {
  it('misma familia o derivación directa en cualquier sentido', () => {
    const a = system('a', 'f1', '2000')
    expect(areRelated(a, system('b', 'f1', '2001'))).toBe(true)
    expect(areRelated(a, system('c', 'f2', '2001', ['a']))).toBe(true)
    expect(areRelated(system('d', 'f3', '2001', ['a']), system('e', 'f4', '2002', ['d']))).toBe(
      true
    )
    expect(areRelated(a, system('f', 'f5', '2001'))).toBe(false)
  })
})

describe('recomendaciones', () => {
  const base = profile('high', 'low', 'high', 'high', 'low')

  it('no se recomienda a sí mismo y descarta los que están a más de 2', () => {
    const profiles = {
      a: base,
      b: profile('high', 'low', 'high', 'high', 'medium'),
      lejos: profile('low', 'low', 'high', 'high', 'medium'),
    }
    const systems = [
      system('a', 'f1', '2000'),
      system('b', 'f2', '2001'),
      system('lejos', 'f3', '2002'),
    ]
    expect(recommend(profiles, systems, 'a')).toEqual(['b'])
  })

  it('sin nadie cerca, no recomienda nada', () => {
    const profiles = { a: base, lejos: profile('low', 'high', 'low', 'low', 'high') }
    const systems = [system('a', 'f1', '2000'), system('lejos', 'f2', '2001')]
    expect(recommend(profiles, systems, 'a')).toEqual([])
  })

  it('los relacionados solo completan, aunque estén más cerca', () => {
    const profiles = {
      a: base,
      familia: base,
      derivado: base,
      otro1: profile('high', 'low', 'high', 'high', 'medium'),
      otro2: profile('high', 'medium', 'high', 'high', 'low'),
    }
    const systems = [
      system('a', 'f1', '2000'),
      system('familia', 'f1', '2010'),
      system('derivado', 'f9', '2010', ['a']),
      system('otro1', 'f2', '2001'),
      system('otro2', 'f3', '2002'),
    ]
    // Los dos relacionados empatan en distancia y fecha: entra DERIVADO por orden alfabético
    expect(recommend(profiles, systems, 'a')).toEqual(['otro2', 'otro1', 'derivado'])
  })

  it('uno por familia: de dos empatados de la misma familia, solo el más reciente', () => {
    const profiles = { a: base, viejo: base, nuevo: base, otro: base }
    const systems = [
      system('a', 'f1', '2000'),
      system('viejo', 'f2', '2010'),
      system('nuevo', 'f2', '2020'),
      system('otro', 'f3', '2015'),
    ]
    expect(recommend(profiles, systems, 'a')).toEqual(['nuevo', 'otro'])
  })

  it('orden estable: distancia, fecha y nombre', () => {
    const profiles = {
      a: base,
      cerca: base,
      lejos: profile('high', 'low', 'high', 'medium', 'medium'),
      beta: profile('high', 'low', 'high', 'high', 'medium'),
      alfa: profile('high', 'low', 'high', 'high', 'medium'),
    }
    const systems = [
      system('a', 'f1', '2000'),
      system('cerca', 'f2', '1990'),
      system('lejos', 'f3', '2025'),
      system('beta', 'f4', '2010'),
      system('alfa', 'f5', '2010'),
    ]
    expect(recommend(profiles, systems, 'a')).toEqual(['cerca', 'alfa', 'beta'])
  })

  it('cada recomendación lleva su distancia y los ejes en que coincide', () => {
    const profiles = { a: base, b: profile('high', 'low', 'high', 'high', 'medium') }
    const systems = [system('a', 'f1', '2000'), system('b', 'f2', '2001')]
    const [only] = recommendSystems(new Map(Object.entries(profiles)), systems).get('a')!
    expect(only).toMatchObject({ system: 'b', name: 'B', distance: 1 })
    expect(only.shared.map((s) => s.axis)).toEqual([
      'letalidad',
      'combate',
      'exploracion',
      'criterio',
    ])
  })
})
