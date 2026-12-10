import { useState } from 'react'
import { Link } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Prose from '@/components/common/Prose'
import LazyImage from '@/components/common/LazyImage'
import PurchaseButton from '@/components/common/PurchaseButton'
import PurchaseLinks from '@/components/common/PurchaseLinks'
import Badge, { SpanishMark } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import SegmentedControl from '@/components/ui/SegmentedControl'
import { headingClass } from '@/components/ui/styles'
import {
  GIFT_BUDGETS,
  GIFT_GROUPS,
  GIFT_GUIDE_CHECKED,
  type GiftBudget,
  type GiftItem,
} from './giftGuideData'

const TITLE = 'Regalos de Dungeons & Dragons para Navidad y Reyes'
const DESCRIPTION =
  'Ideas de regalo de D&D por presupuesto y por perfil: cajas de inicio, libros en castellano, juegos de mesa, dados, figuras, libros ilustrados y novelas, todo con existencias en tienda.'

type BudgetFilter = 'todos' | GiftBudget

const budgetLabel = Object.fromEntries(GIFT_BUDGETS.map((b) => [b.value, b.label])) as Record<
  GiftBudget,
  string
>

// Dato de la ficha en el evento de compra, con la misma clave que en cada sección
const TRACKING_KEY: Record<GiftItem['section'], string> = {
  libros: 'producto',
  merchandising: 'merchandising',
  novelas: 'novela',
}

const checkedDate = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(GIFT_GUIDE_CHECKED))

export default function GiftGuide() {
  const [budget, setBudget] = useState<BudgetFilter>('todos')
  const groups = GIFT_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => budget === 'todos' || item.budget === budget),
  })).filter((group) => group.items.length > 0)

  return (
    <>
      <MetaTags title={TITLE} description={DESCRIPTION} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: 'Guías', to: '/guias' }, { label: 'Regalos de D&D' }]} />

        <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">{TITLE}</h1>
        <p className="mb-6 max-w-3xl text-lg text-muted">{DESCRIPTION}</p>

        <Prose>
          <p>
            Ideas para acertar con alguien que juega a D&D, que quiere empezar o que simplemente es
            fan, ordenadas por perfil. Todo estaba en stock en la tienda enlazada el {checkedDate};
            los precios cambian, así que el presupuesto de cada regalo es orientativo. Si dudas por
            dónde empezar, lee también <Link to="/guias/por-donde-empezar">Por dónde empezar</Link>.
          </p>
        </Prose>

        <div className="mt-6 mb-2">
          <SegmentedControl<BudgetFilter>
            label="Presupuesto"
            value={budget}
            onChange={setBudget}
            options={[{ value: 'todos', label: 'Todos' }, ...GIFT_BUDGETS]}
          />
        </div>

        <PurchaseLinks className="mt-4">
          {groups.map((group) => (
            <section key={group.id} id={group.id} className="mt-10">
              <h2 className={headingClass('section', 'mb-2')}>{group.title}</h2>
              <p className="mb-5 max-w-3xl text-muted">{group.intro}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {group.items.map((item) => (
                  <GiftCard key={item.item} item={item} />
                ))}
              </div>
            </section>
          ))}
        </PurchaseLinks>
      </div>
    </>
  )
}

function GiftCard({ item }: { item: GiftItem }) {
  return (
    <Card className="flex-row gap-4 p-4" data-gift={item.item}>
      <Link to={item.href} className="w-24 shrink-0" tabIndex={-1} aria-hidden="true">
        <LazyImage
          src={item.image}
          alt=""
          containerClassName="rounded"
          className="aspect-[3/4] w-full object-contain"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className={headingClass('item')}>
          <Link to={item.href} className="hover:underline underline-offset-2">
            {item.original ?? item.title}
          </Link>
        </h3>
        {item.noLanguage ? null : item.english ? (
          <SpanishMark active={false}>Solo en inglés</SpanishMark>
        ) : (
          <SpanishMark>{item.original ? item.title : 'En castellano'}</SpanishMark>
        )}
        <div>
          <Badge mono>{budgetLabel[item.budget]}</Badge>
        </div>
        <p className="text-sm text-muted">{item.text}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {item.links.map((link) => (
            <PurchaseButton
              key={link.url}
              store={link.store}
              url={link.url}
              section={item.section}
              item={item.item}
              tracking={{
                [TRACKING_KEY[item.section]]: item.item,
                ...(item.noLanguage ? {} : { idioma: item.english ? 'english' : 'castellano' }),
                guia: 'regalos',
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  )
}
