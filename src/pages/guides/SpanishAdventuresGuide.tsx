import { Link } from 'react-router-dom'
import { useSpanishGuides } from '@/hooks/useSpanishGuides'
import { getAllProducts } from '@/services/dataLoader'
import { OFFICIAL_ADVENTURE_SUBTYPES, officialOnSale } from '@/utils/spanishGuides'
import { GuideGrid, GuideSection, SpanishGuideLayout } from './SpanishGuideParts'
import { officialEntry, rpgEntry } from './spanishGuideEntries'

const TITLE = 'Aventuras de 5E en castellano'
const DESCRIPTION =
  'Las aventuras de D&D 5E y 5.5E que se pueden comprar en castellano: las oficiales de Wizards y las de otras editoriales.'

export default function SpanishAdventuresGuide() {
  const data = useSpanishGuides()
  const official = officialOnSale(getAllProducts(), OFFICIAL_ADVENTURE_SUBTYPES).map(officialEntry)
  const others = data ? data.adventures.map((b) => rpgEntry(b)) : []

  return (
    <SpanishGuideLayout
      slug="aventuras-5e-en-castellano"
      title={TITLE}
      description={DESCRIPTION}
      entries={[...official, ...others]}
      intro={
        <p>
          Una aventura publicada trae la historia, los mapas, los enemigos y los tesoros ya
          preparados, así que es la forma más cómoda de dirigir sin escribir una campaña desde cero.
          Aquí están todas las de la quinta edición que hoy se venden en castellano, de la más
          reciente a la más antigua. Las de 2014 sirven también con las reglas de 2024 (mira{' '}
          <Link to="/guias/2014-vs-2024">2014 frente a 2024</Link>).
        </p>
      }
    >
      <GuideSection
        id="oficiales"
        title="Aventuras oficiales de Wizards of the Coast"
        intro="Las campañas y antologías de Wizards traducidas al castellano, primero por Edge y después por la propia Wizards."
      >
        <GuideGrid entries={official} guide="aventuras-5e-en-castellano" />
      </GuideSection>

      <GuideSection
        id="otras-editoriales"
        title="Aventuras de otras editoriales"
        intro="No son productos oficiales de Wizards of the Coast: son aventuras para 5E, 5.5E y Tales of the Valiant de otras editoriales, publicadas en castellano."
      >
        {others.length > 0 ? (
          <GuideGrid entries={others} guide="aventuras-5e-en-castellano" />
        ) : (
          <p className="text-muted">Cargando…</p>
        )}
      </GuideSection>
    </SpanishGuideLayout>
  )
}
