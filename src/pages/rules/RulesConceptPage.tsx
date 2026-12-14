import { Link, useParams } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import { DetailSection } from '@/components/ui/DetailSection'
import { headingClass } from '@/components/ui/styles'
import type { RulesBlock } from '@/types/rules'
import {
  EnglishTerm,
  OtherGamesNotice,
  Quote,
  ReferenceLabel,
  References,
  RulesLoading,
  RulesPage,
  TermForms,
} from '@/components/rules/RulesSection'
import { useRulesConcept, useRulesIndex } from '@/hooks/useRulesData'
import { conceptReferences } from '@/utils/rulesIndex'
import { definedTermJsonLd } from '@/utils/rulesStructuredData'
import NotFoundPage from '../NotFoundPage'

// Bloques de la comparación, en el orden de la sección
const BLOCKS: { id: RulesBlock; title: string }[] = [
  { id: 'dnd', title: 'Ediciones de D&D' },
  { id: 'other', title: 'Otros juegos' },
  { id: 'osr_nsr', title: 'OSR y NSR' },
]

const linkClass = 'text-fg underline-offset-2 hover:text-accent hover:underline'

export default function RulesConceptPage() {
  const { concept: conceptId = '' } = useParams<{ concept: string }>()
  const index = useRulesIndex()
  const state = useRulesConcept(conceptId)
  if (state.status === 'missing') return <NotFoundPage />
  if (!index || state.status === 'loading') return <RulesLoading what="el concepto" />

  const { concept } = state
  const order = new Map(index.systems.map((s, i) => [s.slug, i]))
  const terms = [...concept.terms].sort(
    (a, b) => (order.get(a.system) ?? 0) - (order.get(b.system) ?? 0)
  )
  const systemName = (slug: string) => index.systems.find((s) => s.slug === slug)?.name ?? slug
  // Ficha del sistema en /ediciones, /rol o el catálogo oficial
  const systemPath = (slug: string) => index.systems.find((s) => s.slug === slug)?.path
  const topics = index.topics.filter((t) => concept.topics.includes(t.id))
  const related = index.concepts.filter((c) => concept.related?.includes(c.id))
  // Documentos abiertos en los que aparece: los citados en cualquiera de sus referencias
  const documents = [
    ...new Map(
      conceptReferences(concept)
        .filter((r) => r.document)
        .map((r) => [`${r.document}|${r.version}|${r.language}`, r])
    ).values(),
  ]
  const description =
    concept.definition.text ??
    concept.definition.quote?.quote ??
    `${concept.name} (${concept.name_en})`

  return (
    <>
      <MetaTags
        title={`${concept.name} (${concept.name_en}) en D&D y otros juegos`}
        description={description}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermJsonLd(concept)) }}
      />
      <RulesPage crumbs={[{ label: 'Glosario', to: '/reglas#glosario' }, { label: concept.name }]}>
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight first-letter:uppercase sm:text-4xl">
            {concept.name}
          </h1>
          <p className="text-lg text-muted">
            En inglés, <EnglishTerm>{concept.name_en}</EnglishTerm>
          </p>
          <References references={concept.name_references} index={index} label="Nombre" />
        </div>

        <div className="space-y-10">
          <DetailSection title="Definición">
            <div className="flex max-w-3xl flex-col gap-3">
              {concept.definition.quote && (
                <Quote reference={concept.definition.quote} index={index} />
              )}
              {concept.definition.text?.split('\n\n').map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-fg">
                  {paragraph}
                </p>
              ))}
              {concept.definition.references && (
                <References references={concept.definition.references} index={index} />
              )}
            </div>
          </DetailSection>

          {concept.comparison && (
            <DetailSection title="Cómo funciona en cada juego">
              <div className="flex max-w-3xl flex-col gap-8">
                {BLOCKS.filter(({ id }) => concept.comparison?.[id]).map(({ id, title }) => {
                  const paragraph = concept.comparison![id]!
                  return (
                    <section
                      key={id}
                      aria-labelledby={`bloque-${id}`}
                      className="flex flex-col gap-3"
                    >
                      <h3 id={`bloque-${id}`} className={headingClass('title')}>
                        {title}
                      </h3>
                      {id !== 'dnd' && <OtherGamesNotice />}
                      {paragraph.text.split('\n\n').map((text) => (
                        <p key={text} className="leading-relaxed text-fg">
                          {text}
                        </p>
                      ))}
                      <References references={paragraph.references} index={index} />
                    </section>
                  )
                })}
              </div>
            </DetailSection>
          )}

          <DetailSection title="En cada sistema">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="border-b border-line text-muted">
                  <tr>
                    <th scope="col" className="py-2 pr-4 font-medium">
                      Sistema
                    </th>
                    <th scope="col" className="py-2 pr-4 font-medium">
                      Término oficial
                    </th>
                    <th scope="col" className="py-2 font-medium">
                      Dónde
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {terms.map((term) => (
                    <tr key={term.system} className="align-top">
                      <th scope="row" className="py-2 pr-4 font-medium">
                        <Link to={`/reglas/sistemas/${term.system}`} className={linkClass}>
                          {systemName(term.system)}
                        </Link>
                        {systemPath(term.system) && (
                          <Link
                            to={systemPath(term.system)!}
                            className="mt-1 block text-sm font-normal text-muted underline underline-offset-2 hover:text-fg"
                            aria-label={`Ficha de ${systemName(term.system)}`}
                          >
                            Ficha
                          </Link>
                        )}
                      </th>
                      <td className="py-2 pr-4">
                        <TermForms es={term.es?.term} en={term.en.term} />
                        {term.note && <p className="mt-1 text-muted">{term.note}</p>}
                      </td>
                      <td className="py-2 text-muted">
                        {[
                          ...(term.es?.references ?? []),
                          ...term.en.references,
                          ...(term.note_references ?? []),
                        ].map((reference, i) => (
                          <span
                            key={`${reference.language}${reference.pages}${i}`}
                            className="block"
                          >
                            <ReferenceLabel reference={reference} index={index} />
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DetailSection>

          {documents.length > 0 && (
            <DetailSection title="En documentos abiertos">
              <ul className="space-y-1 text-sm">
                {documents.map((reference) => (
                  <li key={`${reference.document}${reference.version}${reference.language}`}>
                    <ReferenceLabel reference={reference} index={index} />
                  </li>
                ))}
              </ul>
            </DetailSection>
          )}

          <DetailSection title="Temas">
            <ul className="space-y-2">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <Link to={`/reglas/temas/${topic.id}`} className={linkClass}>
                    {topic.question}
                  </Link>
                </li>
              ))}
            </ul>
          </DetailSection>

          {related.length > 0 && (
            <DetailSection title="Relacionados">
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((c) => (
                  <li key={c.id}>
                    <Link to={`/reglas/${c.id}`} className={linkClass}>
                      {c.name}
                    </Link>{' '}
                    <span className="text-sm text-muted">
                      <EnglishTerm>{c.name_en}</EnglishTerm>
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
