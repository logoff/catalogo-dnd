import { useSyncExternalStore } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import { DetailSection } from '@/components/ui/DetailSection'
import { headingClass } from '@/components/ui/styles'
import { AnswerKindBadge, RulesLoading, RulesPage } from '@/components/rules/RulesSection'
import { splitSystems } from '@/utils/rulesIndex'
import { useRulesIndex, useRulesSystems } from '@/hooks/useRulesData'
import { effectiveAnswer, rulesContext } from '@/utils/rules'
import { TOPIC_GROUPS, topicGroupNames } from '@/utils/rulesTranslations'
import { StyleProfile } from './RulesSystemPage'

const noSubscription = () => () => {}

const selectClass =
  'min-h-11 rounded-lg border border-line bg-surface px-3 text-sm text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-focus sm:min-h-10'

export default function RulesComparePage() {
  const index = useRulesIndex()
  const rules = useRulesSystems()
  const [params, setParams] = useSearchParams()
  // La elección de la URL se aplica tras hidratar: el HTML prerenderizado va sin elegir
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  )

  if (!index || !rules) return <RulesLoading what="el comparador" />

  const systems = index.systems.filter((s) => s.hasRules)
  const pick = (key: 'a' | 'b') => {
    const slug = hydrated ? params.get(key) : null
    return systems.find((s) => s.slug === slug)
  }
  const a = pick('a')
  const b = pick('b')
  const choose = (key: 'a' | 'b', value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const context = rulesContext(index.systems, rules)
  const systemName = (slug: string) => index.systems.find((s) => s.slug === slug)?.name ?? slug

  return (
    <>
      <MetaTags
        title="Comparar las reglas de dos ediciones de D&D"
        description="Elige dos ediciones o juegos y compara sus reglas tema a tema, con su perfil de estilo de partida."
        noindex
      />
      <RulesPage crumbs={[{ label: 'Comparar' }]}>
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Comparar dos sistemas
          </h1>
          <p className="text-muted">
            Elige dos sistemas para ver sus reglas tema a tema, cara a cara.
          </p>
          <div className="flex flex-wrap gap-3">
            {(['a', 'b'] as const).map((key, i) => (
              <label key={key} className="flex flex-col gap-1 text-sm text-muted">
                {i === 0 ? 'Primer sistema' : 'Segundo sistema'}
                <select
                  className={selectClass}
                  value={(key === 'a' ? a : b)?.slug ?? ''}
                  onChange={(event) => choose(key, event.target.value)}
                >
                  <option value="">Elige un sistema</option>
                  {[
                    { label: 'Ediciones de D&D', items: splitSystems(systems).dnd },
                    { label: 'Otros juegos', items: splitSystems(systems).others },
                    { label: 'OSR', items: splitSystems(systems).osr },
                    { label: 'NSR', items: splitSystems(systems).nsr },
                  ]
                    .filter(({ items }) => items.length > 0)
                    .map(({ label, items }) => (
                      <optgroup key={label} label={label}>
                        {items.map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {s.name} ({s.date.slice(0, 4)})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                </select>
              </label>
            ))}
          </div>
        </div>

        {a && b && (
          <div className="space-y-10">
            {[a, b].some((s) => rules.get(s.slug)?.profile) && (
              <DetailSection title="Estilo de partida">
                <div className="grid gap-8 lg:grid-cols-2">
                  {[a, b].map((s) => {
                    const profile = rules.get(s.slug)?.profile
                    return (
                      <div key={s.slug}>
                        <h3 className={headingClass('title', 'mb-3')}>{s.name}</h3>
                        {profile ? (
                          <StyleProfile profile={profile} index={index} />
                        ) : (
                          <p className="text-muted">Sin perfil todavía.</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </DetailSection>
            )}

            {TOPIC_GROUPS.map((group) => {
              const topics = index.topics.filter((t) => t.group === group)
              if (topics.length === 0) return null
              return (
                <DetailSection key={group} title={topicGroupNames[group]}>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[40rem] text-left text-sm">
                      <thead className="border-b border-line text-muted">
                        <tr>
                          <th scope="col" className="w-1/4 py-2 pr-4 font-medium">
                            Tema
                          </th>
                          <th scope="col" className="py-2 pr-4 font-medium">
                            {a.name}
                          </th>
                          <th scope="col" className="py-2 font-medium">
                            {b.name}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {topics.map((topic) => (
                          <tr key={topic.id} className="align-top">
                            <th scope="row" className="py-2 pr-4 font-medium">
                              <Link to={`/reglas/temas/${topic.id}`} className="hover:text-accent">
                                {topic.question}
                              </Link>
                            </th>
                            {[a, b].map((s) => {
                              const effective = effectiveAnswer(s.slug, topic.id, context)
                              return (
                                <td key={s.slug} className="py-2 pr-4">
                                  {effective ? (
                                    <span className="flex flex-wrap items-baseline gap-2">
                                      {effective.answer.summary}
                                      <AnswerKindBadge
                                        effective={effective}
                                        systemName={systemName}
                                      />
                                    </span>
                                  ) : (
                                    <span className="text-muted">Sin respuesta todavía</span>
                                  )}
                                </td>
                              )
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DetailSection>
              )
            })}
          </div>
        )}
      </RulesPage>
    </>
  )
}
