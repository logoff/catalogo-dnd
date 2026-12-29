import { Link } from 'react-router-dom'
import { useSpanishGuides } from '@/hooks/useSpanishGuides'
import { getAllProducts } from '@/services/dataLoader'
import { OFFICIAL_STARTER_SUBTYPES, officialOnSale } from '@/utils/spanishGuides'
import { GuideGrid, GuideSection, SpanishGuideLayout } from './SpanishGuideParts'
import { officialEntry, rpgEntry } from './spanishGuideEntries'

const TITLE = 'Cajas de inicio de rol en castellano'
const DESCRIPTION =
  'Las cajas de inicio de D&D y de otros juegos de rol que se pueden comprar en castellano, para la primera partida.'

export default function SpanishStartersGuide() {
  const data = useSpanishGuides()
  const official = officialOnSale(getAllProducts(), OFFICIAL_STARTER_SUBTYPES).map(officialEntry)
  const others = data ? data.starters.map((b) => rpgEntry(b)) : []

  return (
    <SpanishGuideLayout
      slug="cajas-de-inicio-en-castellano"
      title={TITLE}
      description={DESCRIPTION}
      entries={[...official, ...others]}
      intro={
        <p>
          Una caja de inicio trae lo justo para la primera partida: reglas resumidas, personajes ya
          hechos, dados y una aventura pensada para aprender a jugar y a dirigir. Es la forma más
          barata de probar un juego antes de comprar sus libros. Si es tu primera vez con D&D, lee
          también <Link to="/guias/por-donde-empezar">Por dónde empezar</Link>.
        </p>
      }
    >
      <GuideSection id="dungeons-and-dragons" title="Dungeons & Dragons">
        <GuideGrid entries={official} guide="cajas-de-inicio-en-castellano" />
      </GuideSection>

      <GuideSection
        id="otros-juegos"
        title="Otros juegos de rol"
        intro="Cajas de inicio de otros juegos publicadas en castellano, de la más reciente a la más antigua. No son productos de Wizards of the Coast."
      >
        {others.length > 0 ? (
          <GuideGrid entries={others} guide="cajas-de-inicio-en-castellano" />
        ) : (
          <p className="text-muted">Cargando…</p>
        )}
      </GuideSection>
    </SpanishGuideLayout>
  )
}
