import { Link } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import { DetailSection } from '@/components/ui/DetailSection'
import { headingClass } from '@/components/ui/styles'
import {
  EnglishTerm,
  OtherGamesNotice,
  RulesLoading,
  RulesPage,
} from '@/components/rules/RulesSection'
import { splitSystems } from '@/utils/rulesIndex'
import { useRulesIndex } from '@/hooks/useRulesData'
import { RULES_NAME, TOPIC_GROUPS, topicGroupNames } from '@/utils/rulesTranslations'
import { definedTermSetJsonLd } from '@/utils/rulesStructuredData'

const linkClass = 'text-fg underline-offset-2 hover:text-accent hover:underline'

export default function RulesHomePage() {
  const index = useRulesIndex()
  if (!index) return <RulesLoading what="las reglas" />

  const systems = index.systems.filter((s) => s.hasRules)
  const { dnd: dndSystems, others: otherSystems, osr, nsr } = splitSystems(systems)
  const groups = TOPIC_GROUPS.map((group) => ({
    group,
    topics: index.topics.filter((t) => t.group === group),
  })).filter((g) => g.topics.length > 0)

  return (
    <>
      <MetaTags
        title="Reglas de D&D comparadas, edición a edición y con otros juegos"
        description="Cómo cambian las reglas de Dungeons & Dragons de 1974 a hoy y cómo las resuelven Pathfinder, Daggerheart y otros juegos de la familia: cada tema comparado, un glosario con los términos oficiales en castellano y en inglés, y la página del libro donde está cada regla."
      />
      {index.concepts.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetJsonLd(index.concepts)) }}
        />
      )}
      <RulesPage crumbs={[]}>
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{RULES_NAME}</h1>
          <p className="text-base leading-relaxed text-fg">
            Cómo resuelve cada edición de Dungeons & Dragons las mismas preguntas: cómo se ataca,
            cómo se cura, cómo se gana experiencia… Cada respuesta dice en qué libro y en qué página
            está la regla, con los términos oficiales de cada edición en castellano y en inglés.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Se puede leer de cuatro formas: el perfil de cada sistema, que resume qué tipo de
            partida favorece; cada tema comparado entre sistemas; el detalle de cada respuesta con
            sus fuentes; y el glosario, con una página por concepto.
          </p>
          <p className="text-base leading-relaxed text-muted">
            El vocabulario de referencia es el del SRD 5.2.1 en castellano. Cuando una edición
            antigua usa otro término, se recoge tal como se imprimió, y si es una errata o una
            traducción dudosa, se explica.
          </p>
        </div>

        <div className="space-y-10">
          <DetailSection title="Temas">
            {groups.length === 0 ? (
              <p className="text-muted">Todavía no hay temas publicados.</p>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {groups.map(({ group, topics }) => (
                  <div key={group}>
                    <h3 className={headingClass('group', 'mb-3')}>{topicGroupNames[group]}</h3>
                    <ul className="space-y-2">
                      {topics.map((topic) => (
                        <li key={topic.id}>
                          <Link to={`/reglas/temas/${topic.id}`} className={linkClass}>
                            {topic.question}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </DetailSection>

          <DetailSection title="Sistemas">
            {systems.length === 0 ? (
              <p className="text-muted">Todavía no hay sistemas con sus reglas publicadas.</p>
            ) : (
              <div className="space-y-6">
                {[
                  { title: 'Ediciones de D&D', items: dndSystems },
                  { title: 'Otros juegos', items: otherSystems },
                  { title: 'OSR', items: osr },
                  { title: 'NSR', items: nsr },
                ]
                  .filter(({ items }) => items.length > 0)
                  .map(({ title, items }) => (
                    <div key={title}>
                      <h3 className={headingClass('group', 'mb-3')}>{title}</h3>
                      {items !== dndSystems && (items !== nsr || osr.length === 0) && (
                        <OtherGamesNotice />
                      )}
                      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((system) => (
                          <li key={system.slug}>
                            <Link to={`/reglas/sistemas/${system.slug}`} className={linkClass}>
                              {system.name}
                            </Link>{' '}
                            <span className="font-mono text-sm text-muted">
                              {system.date.slice(0, 4)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            )}
            <p className="mt-4 text-sm text-muted">
              ¿Dos sistemas cara a cara?{' '}
              <Link
                to="/reglas/comparar"
                className="text-fg underline underline-offset-2 hover:text-accent"
              >
                Compáralos tema a tema
              </Link>
              .
            </p>
          </DetailSection>

          <DetailSection title="Glosario">
            {index.concepts.length === 0 ? (
              <p className="text-muted">Todavía no hay conceptos publicados.</p>
            ) : (
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {index.concepts.map((concept) => (
                  <li key={concept.id}>
                    <Link to={`/reglas/${concept.id}`} className={linkClass}>
                      {concept.name}
                    </Link>{' '}
                    <span className="text-sm text-muted">
                      <EnglishTerm>{concept.name_en}</EnglishTerm>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </DetailSection>

          <p className="border-t border-line pt-6 text-sm text-muted">
            Las citas literales de documentos con licencia abierta llevan sus{' '}
            <Link to="/reglas/avisos" className="underline underline-offset-2 hover:text-fg">
              avisos de licencia
            </Link>
            . El resto de los textos de la sección son propios.
          </p>
        </div>
      </RulesPage>
    </>
  )
}
