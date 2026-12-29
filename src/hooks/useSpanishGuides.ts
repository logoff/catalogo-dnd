import { useEffect, useState } from 'react'
import type { SpanishGuidesData } from '@/utils/spanishGuides'
import { getSpanishGuides, loadSpanishGuides } from '@/services/spanishGuidesLoader'

// Datos de las guías de compra en castellano, con el mismo criterio que useRpgIndex: tras el
// prerenderizado o la precarga ya están en la caché; navegando desde otra página se cargan y
// mientras tanto devuelve null
export function useSpanishGuides(): SpanishGuidesData | null {
  const [data, setData] = useState(getSpanishGuides)

  useEffect(() => {
    if (data) return
    let active = true
    loadSpanishGuides().then((loaded) => active && setData(loaded))
    return () => {
      active = false
    }
  }, [data])

  return data
}
