import { Link } from 'react-router-dom'
import { useSpanishGuides } from '@/hooks/useSpanishGuides'
import { getAllProducts } from '@/services/dataLoader'
import PurchaseButton from '@/components/common/PurchaseButton'
import { Card } from '@/components/ui/Card'
import { SpanishMark } from '@/components/ui/Badge'
import { headingClass } from '@/components/ui/styles'
import type { GuideGame } from '@/utils/spanishGuides'
import { officialOnSale } from '@/utils/spanishGuides'
import type { PublicationSubtype } from '@/types'
import { GuideSection, SpanishGuideLayout } from './SpanishGuideParts'
import { rpgEntry, type GuideEntry } from './spanishGuideEntries'

const TITLE = 'Juegos de rol en castellano a la venta'
const DESCRIPTION =
  'Qué juegos de rol se pueden comprar hoy en castellano, cuántos libros tiene cada uno y por cuál empezar.'
const GUIDE = 'rol-en-castellano'

// Todo lo oficial de D&D: libros, cajas y accesorios
const ALL_SUBTYPES: PublicationSubtype[] = [
  'core_rules',
  'supplemental_rules',
  'setting',
  'adventure',
  'rules_expansion',
  'player_expansion',
  'dungeon_master_expansion',
  'adventure_anthology',
  'gameplay_expansion',
  'adventure_expansion',
  'setting_expansion',
  'starter_set',
  'rules',
  'adventure_setting',
  'others',
]

const books = (n: number) => (n === 1 ? '1 libro' : `${n} libros`)

export default function SpanishRpgGuide() {
  const data = useSpanishGuides()
  const official = officialOnSale(getAllProducts(), ALL_SUBTYPES)
  const games = data?.games ?? []
  const dndThirdParty = games.find((g) => g.family === 'dungeons-and-dragons')
  const dndFamily = games.filter((g) => g.dndFamily && g.family !== 'dungeons-and-dragons')
  const otherFamilies = games.filter((g) => !g.dndFamily)
  const entries: GuideEntry[] = games.filter((g) => g.start).map((g) => rpgEntry(g.start!))

  return (
    <SpanishGuideLayout
      slug={GUIDE}
      title={TITLE}
      description={DESCRIPTION}
      entries={entries}
      intro={
        <p>
          Además de Dungeons & Dragons, en castellano se publican decenas de juegos de rol: de
          fantasía, de terror, de ciencia ficción y de vampiros. Aquí están los que hoy tienen
          libros a la venta en castellano, de los que más tienen a los que menos, con el libro por
          el que conviene empezar: su caja de inicio o, si no la tiene, su libro básico. Si buscas
          la primera partida, mira también las{' '}
          <Link to="/guias/cajas-de-inicio-en-castellano">cajas de inicio en castellano</Link>.
        </p>
      }
    >
      <GuideSection id="dungeons-and-dragons" title="Dungeons & Dragons">
        <Card className="gap-2 p-4">
          <p>
            <strong>{books(official.length)} oficiales</strong> de Wizards of the Coast a la venta
            en castellano, entre libros, cajas y accesorios: el catálogo de{' '}
            <Link to="/2024" className="underline underline-offset-2">
              5.5E (2024)
            </Link>{' '}
            y el de{' '}
            <Link to="/2014" className="underline underline-offset-2">
              5E (2014)
            </Link>
            .
          </p>
          {dndThirdParty && (
            <p className="text-muted">
              Y {books(dndThirdParty.count)} de otras editoriales para 5E:{' '}
              {dndThirdParty.systems.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && ', '}
                  <Link to={s.path} className="underline underline-offset-2">
                    {s.name}
                  </Link>{' '}
                  ({s.count})
                </span>
              ))}
              .
            </p>
          )}
          <p className="text-muted">
            Para empezar, lee <Link to="/guias/por-donde-empezar">Por dónde empezar</Link>.
          </p>
        </Card>
      </GuideSection>

      {data ? (
        <>
          <GuideSection
            id="familia-de-dnd"
            title="Juegos de la familia de D&D"
            intro="Juegos que derivan de D&D o usan sus licencias abiertas, como Pathfinder o los juegos OSR. No son productos de Wizards of the Coast."
          >
            <GameGrid games={dndFamily} />
          </GuideSection>
          <GuideSection
            id="otras-familias"
            title="Otras familias"
            intro="Juegos sin relación con D&D, como La llamada de Cthulhu, Vampiro o El Anillo Único."
          >
            <GameGrid games={otherFamilies} />
          </GuideSection>
        </>
      ) : (
        <p className="mt-10 text-muted">Cargando…</p>
      )}
    </SpanishGuideLayout>
  )
}

function GameGrid({ games }: { games: GuideGame[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {games.map((game) => (
        <GameCard key={game.family} game={game} />
      ))}
    </div>
  )
}

function GameCard({ game }: { game: GuideGame }) {
  const [main, ...rest] = game.systems
  const start = game.start ? rpgEntry(game.start, false) : null
  return (
    <Card className="gap-2 p-4" data-guide-game={game.family}>
      <h3 className={headingClass('title')}>
        <Link to={main.path} className="hover:underline underline-offset-2">
          {main.name}
        </Link>
      </h3>
      <p className="text-sm text-muted">
        {books(game.count)} a la venta en castellano
        {rest.length > 0 && (
          <>
            {' '}
            (también{' '}
            {rest.map((s, i) => (
              <span key={s.slug}>
                {i > 0 && ', '}
                <Link to={s.path} className="underline underline-offset-2 hover:text-fg">
                  {s.name}
                </Link>
              </span>
            ))}
            )
          </>
        )}
      </p>
      {start && (
        <div className="mt-1 border-t border-line pt-3">
          <p className={headingClass('group', 'mb-1')}>
            {game.start!.kind === 'starter'
              ? 'Para empezar: caja de inicio'
              : 'Para empezar: básico'}
          </p>
          <p className="text-[15px] font-semibold tracking-tight">
            <Link to={start.href} className="hover:underline underline-offset-2">
              {start.title}
            </Link>
          </p>
          {start.titleEs !== start.title && <SpanishMark>{start.titleEs}</SpanishMark>}
          <p className="text-sm text-muted">{start.context}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {start.links.map((link) => (
              <PurchaseButton
                key={link.url}
                store={link.store}
                url={link.url}
                variant={link.variant}
                section="rol"
                item={start.key}
                tracking={{ rol: start.key, idioma: 'castellano', guia: GUIDE }}
              />
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
