import { Link, useParams } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import { DetailSection } from '@/components/ui/DetailSection'
import { headingClass } from '@/components/ui/styles'
import {
  AnswerBody,
  AnswerKindBadge,
  EnglishTerm,
  OtherGamesNotice,
  RulesLoading,
  RulesPage,
} from '@/components/rules/RulesSection'
import { useRulesIndex, useRulesSystems } from '@/hooks/useRulesData'
import { effectiveAnswer, rulesContext } from '@/utils/rules'
import { splitSystems } from '@/utils/rulesIndex'
import { topicGroupNames } from '@/utils/rulesTranslations'
import NotFoundPage from '../NotFoundPage'

export default function RulesTopicPage() {
  const { topic: topicId = '' } = useParams<{ topic: string }>()
  const index = useRulesIndex()
  const rules = useRulesSystems()
  if (!index || !rules) return <RulesLoading what="el tema" />

  const topic = index.topics.find((t) => t.id === topicId)
  if (!topic) return <NotFoundPage />

  const context = rulesContext(index.systems, rules)
  const systemName = (slug: string) => index.systems.find((s) => s.slug === slug)?.name ?? slug
  const rows = index.systems
    .filter((s) => s.hasRules)
    .map((system) => ({ system, effective: effectiveAnswer(system.slug, topic.id, context) }))
  const {
    dnd: dndRows,
    others: otherRows,
    osr: osrRows,
    nsr: nsrRows,
  } = splitSystems(
    rows.map((row) => ({ ...row, dnd: row.system.dnd, movement: row.system.movement }))
  )

  // Respuesta corta de cada sistema, con el detalle y las referencias a un clic
  const answerRows = (items: typeof rows) => (
    <ol className="divide-y divide-line border-y border-line">
      {items.map(({ system, effective }) => (
        <li key={system.slug}>
          <details className="group">
            <summary className="grid cursor-pointer list-none gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <span>
                <span className="font-mono text-sm text-muted">{system.date.slice(0, 4)}</span>{' '}
                <span className="font-semibold">{system.name}</span>
              </span>
              <span className="flex flex-wrap items-baseline gap-2">
                <span className="text-fg">
                  {effective ? effective.answer.summary : 'Sin respuesta todavía'}
                </span>
                {effective && <AnswerKindBadge effective={effective} systemName={systemName} />}
                <span className="text-sm text-muted group-open:hidden">Ver detalle</span>
              </span>
            </summary>
            {effective && (
              <div className="pb-4 sm:pl-[15rem]">
                <AnswerBody answer={effective.answer} index={index} />
                <p className="mt-3 text-sm">
                  <Link
                    to={`/reglas/sistemas/${system.slug}`}
                    className="text-muted underline underline-offset-2 hover:text-fg"
                  >
                    Todas las reglas de {system.name}
                  </Link>
                </p>
              </div>
            )}
          </details>
        </li>
      ))}
    </ol>
  )
  const concepts = index.concepts.filter((c) => c.topics.includes(topic.id))

  return (
    <>
      <MetaTags
        title={`${topic.question} Las reglas de cada edición de D&D y de otros juegos`}
        description={topic.intro}
      />
      <RulesPage crumbs={[{ label: topicGroupNames[topic.group] }, { label: topic.question }]}>
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{topic.question}</h1>
          {topic.intro.split('\n\n').map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-fg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-10">
          <DetailSection title="Edición a edición">{answerRows(dndRows)}</DetailSection>

          {otherRows.length > 0 && (
            <DetailSection title="Otros juegos">
              <OtherGamesNotice />
              {answerRows(otherRows)}
            </DetailSection>
          )}

          {osrRows.length + nsrRows.length > 0 && (
            <DetailSection title="OSR y NSR">
              <OtherGamesNotice />
              {[
                { label: 'OSR', items: osrRows },
                { label: 'NSR', items: nsrRows },
              ]
                .filter(({ items }) => items.length > 0)
                .map(({ label, items }) => (
                  <div key={label} className="mt-4 first:mt-0">
                    <h3 className={headingClass('group', 'mb-2')}>{label}</h3>
                    {answerRows(items)}
                  </div>
                ))}
            </DetailSection>
          )}

          {concepts.length > 0 && (
            <DetailSection title="Conceptos">
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {concepts.map((concept) => (
                  <li key={concept.id}>
                    <Link
                      to={`/reglas/${concept.id}`}
                      className="text-fg underline-offset-2 hover:text-accent hover:underline"
                    >
                      {concept.name}
                    </Link>{' '}
                    <span className="text-sm text-muted">
                      <EnglishTerm>{concept.name_en}</EnglishTerm>
                    </span>
                  </li>
                ))}
              </ul>
            </DetailSection>
          )}
        </div>
      </RulesPage>
    </>
  )
}
