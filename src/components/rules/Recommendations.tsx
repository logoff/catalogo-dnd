import { Link } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import { headingClass } from '@/components/ui/styles'
import type { RulesAxis } from '@/types/rules'
import {
  similarityText,
  type RulesBriefAnswer,
  type RulesRecommendation,
  type SharedAxis,
} from '@/utils/rulesRecommendations'

const linkClass = 'text-fg underline underline-offset-2 hover:text-accent'

// «Si te gusta X, prueba…»: hasta tres sistemas parecidos por perfil, enlazados a su hoja de
// reglas. Es una orientación, nunca una valoración de cuál es mejor
export function Recommendations({
  name,
  recommendations,
  axes,
}: {
  name: string
  recommendations: RulesRecommendation[]
  axes: RulesAxis[]
}) {
  if (recommendations.length === 0) return null
  return (
    <section aria-labelledby="recomendaciones" className="flex max-w-3xl flex-col gap-3">
      <h3 id="recomendaciones" className={headingClass('title')}>
        Si te gusta {name}, prueba…
      </h3>
      <ul className="flex flex-col gap-2">
        {recommendations.map((r) => (
          <li key={r.system}>
            <Link to={`/reglas/sistemas/${r.system}`} className={linkClass}>
              {r.name}
            </Link>
            <span className="block text-sm text-muted">{similarityText(r, axes)}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">
        Juegos con un perfil de estilo parecido, preferiblemente de otras familias y de otros
        linajes de reglas. Es una orientación, no una valoración de cuál es mejor.
      </p>
    </section>
  )
}

// Resumen del perfil de estilo para las fichas: el texto y el nivel de cada eje, sin justificar
export function StyleSummary({
  text,
  values,
  axes,
}: {
  text: string
  values: SharedAxis[]
  axes: RulesAxis[]
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      <span>
        <Badge>Valoración</Badge>
      </span>
      <p className="leading-relaxed text-fg">{text.split('\n\n')[0]}</p>
      <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[14rem_1fr]">
        {values.map((value) => {
          const axis = axes.find((a) => a.id === value.axis)
          const level = axis?.levels.find((l) => l.id === value.level)
          return (
            <div key={value.axis} className="contents">
              <dt className="text-muted">{axis?.name ?? value.axis}</dt>
              <dd className="font-semibold text-fg">{level?.name ?? value.level}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

// «Reglas en breve» de las fichas: el resumen de unos pocos temas básicos, cada uno enlazado a su
// comparación entre sistemas, y el enlace a la hoja completa
export function RulesBrief({
  system,
  answers,
  topics,
}: {
  system: string
  answers: RulesBriefAnswer[]
  topics: { id: string; question: string }[]
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <dl className="flex flex-col gap-3">
        {answers.map((answer) => {
          const topic = topics.find((t) => t.id === answer.topic)
          return (
            <div key={answer.topic}>
              <dt>
                <Link to={`/reglas/temas/${answer.topic}`} className={`${linkClass} font-semibold`}>
                  {topic?.question ?? answer.topic}
                </Link>
              </dt>
              <dd className="leading-relaxed text-fg">{answer.summary}</dd>
            </div>
          )
        })}
      </dl>
      <p>
        <Link to={`/reglas/sistemas/${system}`} className={linkClass}>
          Ver los 22 temas en su hoja de reglas
        </Link>
      </p>
    </div>
  )
}
