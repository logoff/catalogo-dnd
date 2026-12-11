import { useEffect, useState } from 'react'
import type { RulesConcept, RulesIndex, RulesSystem } from '@/types/rules'
import {
  getCachedConcept,
  getRulesIndex,
  getRulesSystems,
  loadConcept,
  loadRulesIndex,
  loadRulesSystems,
} from '@/services/rulesLoader'

// Índice de la sección de reglas. Tras el prerenderizado o la precarga de main.tsx ya está en la
// caché y se devuelve en el primer render; al llegar navegando se carga y mientras tanto es null.
export function useRulesIndex(): RulesIndex | null {
  const [index, setIndex] = useState(getRulesIndex)

  useEffect(() => {
    if (index) return
    let active = true
    loadRulesIndex().then((loaded) => active && setIndex(loaded))
    return () => {
      active = false
    }
  }, [index])

  return index
}

// Respuestas de todos los sistemas, con el mismo criterio
export function useRulesSystems(): Map<string, RulesSystem> | null {
  const [systems, setSystems] = useState(getRulesSystems)

  useEffect(() => {
    if (systems) return
    let active = true
    loadRulesSystems().then((loaded) => active && setSystems(loaded))
    return () => {
      active = false
    }
  }, [systems])

  return systems
}

export type RulesConceptState =
  { status: 'loading' } | { status: 'missing' } | { status: 'ready'; concept: RulesConcept }

// Ficha completa de un concepto
export function useRulesConcept(id: string): RulesConceptState {
  const [missing, setMissing] = useState<string | null>(null)
  // Fuerza un render cuando termina la carga
  const [, setLoaded] = useState<string | null>(null)
  const cached = getCachedConcept(id)

  useEffect(() => {
    if (cached) return
    let active = true
    loadConcept(id).then((concept) => {
      if (!active) return
      if (concept) setLoaded(id)
      else setMissing(id)
    })
    return () => {
      active = false
    }
  }, [id, cached])

  if (cached) return { status: 'ready', concept: cached }
  return missing === id ? { status: 'missing' } : { status: 'loading' }
}
