import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Badge from '@/components/ui/Badge'
import { headingClass } from '@/components/ui/styles'
import type { RulesAnswer, RulesIndex, RulesReference } from '@/types/rules'
import { parseEmphasis } from '@/utils/emphasis'
import { referenceKey } from '@/utils/rulesIndex'
import { RULES_CRUMB, referenceDetail } from '@/utils/rulesTranslations'
import type { EffectiveAnswer } from '@/utils/rules'

// Contenedor de las páginas de la sección, con las migas de pan. En la portada, sin enlace
export function RulesPage({
  crumbs,
  children,
}: {
  crumbs: { label: string; to?: string }[]
  children: ReactNode
}) {
  const items =
    crumbs.length > 0
      ? [{ label: RULES_CRUMB, to: '/reglas' }, ...crumbs]
      : [{ label: RULES_CRUMB }]
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={items} />
      {children}
    </div>
  )
}

export function RulesLoading({ what }: { what: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <p className="py-12 text-center text-muted">Cargando {what}…</p>
    </div>
  )
}

// Aviso de los otros juegos: no son D&D oficial, para que nadie los confunda con las ediciones
export function OtherGamesNotice({ movement }: { movement?: 'osr' | 'nsr' }) {
  return (
    <p className="mb-4 rounded-lg border border-line bg-well px-3 py-2 text-sm text-muted">
      {movement
        ? `Juego ${movement.toUpperCase()} de la familia de D&D: no es un producto oficial de Dungeons & Dragons ni de Wizards of the Coast.`
        : 'Otros juegos de la familia de D&D: no son productos oficiales de Dungeons & Dragons ni de Wizards of the Coast.'}
    </p>
  )
}

// Término en inglés: en cursiva y marcado como inglés para lectores de pantalla y buscadores
export function EnglishTerm({ children }: { children: ReactNode }) {
  return <i lang="en">{children}</i>
}

// Párrafo de una comparación, con los conceptos clave (**así** en los datos) en negrita para
// que se pueda leer de un vistazo. En el tema oscuro el texto claro parece más grueso y la
// negrita apenas se distingue: allí el párrafo va algo más apagado (prose) y la negrita en bold
export function EmphasizedParagraph({ text }: { text: string }) {
  return (
    <p className="leading-relaxed text-prose">
      {parseEmphasis(text).map((segment, i) =>
        segment.strong ? (
          <strong key={i} className="font-semibold text-fg dark:font-bold">
            {segment.text}
          </strong>
        ) : (
          segment.text
        )
      )}
    </p>
  )
}

// Término de un sistema: el de su edición en castellano, si la tuvo, y el original en inglés
export function TermForms({ es, en }: { es?: string; en: string }) {
  if (!es) return <EnglishTerm>{en}</EnglishTerm>
  return (
    <>
      {es}{' '}
      <span className="text-muted">
        (<EnglishTerm>{en}</EnglishTerm>)
      </span>
    </>
  )
}

// Una referencia: título del libro enlazado a su ficha y el resto en texto
export function ReferenceLabel({
  reference,
  index,
}: {
  reference: RulesReference
  index: RulesIndex
}) {
  const source = index.sources[referenceKey(reference)]
  return (
    <>
      {source ? (
        <Link to={source.href} className="underline underline-offset-2 hover:text-accent">
          {source.title}
        </Link>
      ) : (
        (reference.product ?? reference.book ?? reference.document)
      )}{' '}
      {referenceDetail(reference)}
    </>
  )
}

// Lista de referencias de un dato, sin las citas literales, que se muestran aparte
export function References({
  references,
  index,
  label = 'Fuentes',
}: {
  references: RulesReference[]
  index: RulesIndex
  label?: string
}) {
  const plain = references.filter((r) => !r.quote)
  if (plain.length === 0) return null
  return (
    <p className="text-sm text-muted">
      {label}:{' '}
      {plain.map((reference, i) => (
        <span key={referenceKey(reference) + (reference.pages ?? reference.section ?? '')}>
          {i > 0 && '; '}
          <ReferenceLabel reference={reference} index={index} />
        </span>
      ))}
    </p>
  )
}

// Cita literal de un documento abierto, separada del texto propio, con su documento, su licencia
// y, si es OGL, la indicación de que es Open Game Content
export function Quote({ reference, index }: { reference: RulesReference; index: RulesIndex }) {
  const source = index.sources[referenceKey(reference)]
  return (
    <figure className="max-w-3xl border-l-2 border-line pl-4">
      <blockquote className="text-fg">«{reference.quote}»</blockquote>
      <figcaption className="mt-2 text-sm text-muted">
        <ReferenceLabel reference={reference} index={index} />
        {source?.license && (
          <>
            {' · '}
            <Link
              to={`/licencia/${source.license.slug}`}
              className="underline underline-offset-2 hover:text-fg"
            >
              {source.license.name}
            </Link>
          </>
        )}
        {source?.license?.slug === 'ogl-1-0a' && ' · Open Game Content'}
        {' · '}
        <Link to="/reglas/avisos" className="underline underline-offset-2 hover:text-fg">
          Avisos de licencia
        </Link>
      </figcaption>
    </figure>
  )
}

// Explicación completa de una respuesta: texto, citas, variantes y fuentes
export function AnswerBody({ answer, index }: { answer: RulesAnswer; index: RulesIndex }) {
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      {answer.text.split('\n\n').map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-fg">
          {paragraph}
        </p>
      ))}
      {answer.references
        .filter((r) => r.quote)
        .map((reference) => (
          <Quote key={reference.quote} reference={reference} index={index} />
        ))}
      {(answer.variants ?? []).map((variant) => (
        <div key={variant.label} className="rounded-lg border border-line bg-well px-3 py-2">
          <h4 className={headingClass('item')}>{variant.label}</h4>
          <p className="mt-1 text-fg">{variant.text}</p>
          <References references={variant.references} index={index} />
        </div>
      ))}
      <References references={answer.references} index={index} />
    </div>
  )
}

// Marca de una respuesta que coincide con la de otro sistema, heredada o declarada con same_as,
// enlazada a la hoja de ese sistema
export function AnswerKindBadge({
  effective,
  systemName,
}: {
  effective: EffectiveAnswer
  systemName: (slug: string) => string
}) {
  const other = effective.inheritedFrom ?? effective.answer.same_as
  if (!other) return null
  return (
    <Badge variant="outline">
      Igual que{' '}
      <Link to={`/reglas/sistemas/${other}`} className="underline underline-offset-2 hover:text-fg">
        {systemName(other)}
      </Link>
    </Badge>
  )
}
