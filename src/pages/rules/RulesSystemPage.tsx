import { Link, useParams } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import Badge from '@/components/ui/Badge'
import { DetailSection } from '@/components/ui/DetailSection'
import { headingClass } from '@/components/ui/styles'
import {
  AnswerBody,
  AnswerKindBadge,
  OtherGamesNotice,
  RulesLoading,
  RulesPage,
} from '@/components/rules/RulesSection'
import { Recommendations } from '@/components/rules/Recommendations'
import { useRulesIndex, useRulesSystems } from '@/hooks/useRulesData'
import type { RulesIndex, RulesProfile } from '@/types/rules'
import { effectiveAnswer, rulesContext } from '@/utils/rules'
import { TOPIC_GROUPS, topicGroupNames } from '@/utils/rulesTranslations'
import NotFoundPage from '../NotFoundPage'

// Perfil de estilo: valoración propia con el nivel de cada eje y los temas que lo justifican
export function StyleProfile({ profile, index }: { profile: RulesProfile; index: RulesIndex }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <span>
        <Badge>Valoración</Badge>
      </span>
      {profile.text.split('\n\n').map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-fg">
          {paragraph}
        </p>
      ))}
      <dl className="grid gap-3 sm:grid-cols-[12rem_1fr]">
        {profile.axes.map((value) => {
          const axis = index.axes.find((a) => a.id === value.axis)
          const level = axis?.levels.find((l) => l.id === value.level)
          return (
            <div key={value.axis} className="contents">
              <dt className="text-muted">{axis?.name ?? value.axis}</dt>
              <dd>
                <span className="font-semibold">{level?.name ?? value.level}</span>
                {value.note && <span className="text-fg">. {value.note}</span>}
                <span className="block text-sm text-muted">
                  Por{' '}
                  {value.topics.map((id, i) => {
                    const topic = index.topics.find((t) => t.id === id)
                    return (
                      <span key={id}>
                        {i > 0 && ', '}
                        <Link
                          to={`/reglas/temas/${id}`}
                          className="underline underline-offset-2 hover:text-fg"
                        >
                          {topic?.question ?? id}
                        </Link>
                      </span>
                    )
                  })}
                </span>
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

export default function RulesSystemPage() {
  const { system: slug = '' } = useParams<{ system: string }>()
  const index = useRulesIndex()
  const rules = useRulesSystems()
  if (!index || !rules) return <RulesLoading what="las reglas del sistema" />

  const system = index.systems.find((s) => s.slug === slug && s.hasRules)
  if (!system) return <NotFoundPage />

  const context = rulesContext(index.systems, rules)
  const profile = rules.get(system.slug)?.profile
  const systemName = (id: string) => index.systems.find((s) => s.slug === id)?.name ?? id

  return (
    <>
      <MetaTags
        title={`Las reglas de ${system.name}, tema a tema`}
        description={
          profile?.text.split('\n\n')[0] ??
          `Cómo resuelve ${system.name} cada tema de las reglas, con la página del libro donde está cada regla.`
        }
      />
      <RulesPage crumbs={[{ label: system.name }]}>
        {!system.dnd && <OtherGamesNotice movement={system.movement} />}
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Las reglas de {system.name}
          </h1>
          <p className="text-muted">
            <Link
              to={system.path}
              className="text-fg underline underline-offset-2 hover:text-accent"
            >
              Ficha de {system.name}
            </Link>
            {system.slug === 'dnd-5e-2024' && (
              <>
                {' · '}
                <Link
                  to="/guias/2014-vs-2024"
                  className="text-fg underline underline-offset-2 hover:text-accent"
                >
                  Qué cambia respecto a 2014
                </Link>
              </>
            )}
            {' · '}
            <Link
              to={`/reglas/comparar?a=${system.slug}`}
              className="text-fg underline underline-offset-2 hover:text-accent"
            >
              Comparar con otro sistema
            </Link>
          </p>
        </div>

        <div className="space-y-10">
          {profile && (
            <DetailSection title="Estilo de partida">
              <div className="flex flex-col gap-8">
                <StyleProfile profile={profile} index={index} />
                <Recommendations
                  name={system.name}
                  recommendations={system.recommendations ?? []}
                  axes={index.axes}
                />
              </div>
            </DetailSection>
          )}

          {TOPIC_GROUPS.map((group) => {
            const topics = index.topics.filter((t) => t.group === group)
            if (topics.length === 0) return null
            return (
              <DetailSection key={group} title={topicGroupNames[group]}>
                <div className="space-y-8">
                  {topics.map((topic) => {
                    const effective = effectiveAnswer(system.slug, topic.id, context)
                    return (
                      <section key={topic.id} aria-labelledby={`tema-${topic.id}`}>
                        <h3 id={`tema-${topic.id}`} className={headingClass('title', 'mb-2')}>
                          <Link to={`/reglas/temas/${topic.id}`} className="hover:text-accent">
                            {topic.question}
                          </Link>
                        </h3>
                        {effective ? (
                          <div className="flex flex-col gap-3">
                            <p className="flex flex-wrap items-baseline gap-2 font-medium">
                              {effective.answer.summary}
                              <AnswerKindBadge effective={effective} systemName={systemName} />
                            </p>
                            <AnswerBody answer={effective.answer} index={index} />
                          </div>
                        ) : (
                          <p className="text-muted">Sin respuesta todavía.</p>
                        )}
                      </section>
                    )
                  })}
                </div>
              </DetailSection>
            )
          })}
        </div>
      </RulesPage>
    </>
  )
}
