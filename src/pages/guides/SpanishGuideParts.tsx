import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Prose from '@/components/common/Prose'
import LazyImage from '@/components/common/LazyImage'
import PurchaseButton from '@/components/common/PurchaseButton'
import PurchaseLinks from '@/components/common/PurchaseLinks'
import { SpanishMark } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { headingClass } from '@/components/ui/styles'
import { PLACEHOLDER_IMAGE, SITE_URL } from '@/utils/constants'
import { SPANISH_GUIDES, type GuideEntry, type SpanishGuideSlug } from './spanishGuideEntries'

// Piezas comunes de las guías de compra en castellano (rol, aventuras de 5E y cajas de inicio)

interface SpanishGuideLayoutProps {
  slug: SpanishGuideSlug
  title: string
  description: string
  intro: ReactNode
  // Fichas enlazadas, para el JSON-LD ItemList
  entries: GuideEntry[]
  children: ReactNode
}

export function SpanishGuideLayout({
  slug,
  title,
  description,
  intro,
  entries,
  children,
}: SpanishGuideLayoutProps) {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.titleEs,
      url: `${SITE_URL}${entry.href}`,
    })),
  }

  return (
    <>
      <MetaTags title={title} description={description} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, '\\u003c') }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: 'Guías', to: '/guias' }, { label: title }]} />

        <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mb-6 max-w-3xl text-lg text-muted">{description}</p>

        <Prose>
          {intro}
          <p>
            Solo salen las ediciones en castellano con enlace de compra. Los enlaces se ponen cuando
            el libro está a la venta y se revisan cada mes, pero las existencias cambian: confirma
            en la tienda antes de comprar.
          </p>
        </Prose>

        <PurchaseLinks className="mt-6">{children}</PurchaseLinks>

        <RelatedGuides current={slug} />
      </div>
    </>
  )
}

export function GuideSection({
  id,
  title,
  intro,
  children,
}: {
  id: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="mt-10">
      <h2 className={headingClass('section', 'mb-2')}>{title}</h2>
      {intro && <p className="mb-5 max-w-3xl text-muted">{intro}</p>}
      {children}
    </section>
  )
}

export function GuideGrid({ entries, guide }: { entries: GuideEntry[]; guide: SpanishGuideSlug }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {entries.map((entry) => (
        <GuideCard key={entry.key} entry={entry} guide={guide} />
      ))}
    </div>
  )
}

export function GuideCard({
  entry,
  guide,
  children,
}: {
  entry: GuideEntry
  guide: SpanishGuideSlug
  children?: ReactNode
}) {
  return (
    <Card className="flex-row gap-4 p-4" data-guide-entry={entry.key}>
      <Link to={entry.href} className="w-20 shrink-0" tabIndex={-1} aria-hidden="true">
        <LazyImage
          src={entry.thumbnail ?? PLACEHOLDER_IMAGE}
          alt=""
          containerClassName="rounded"
          className="aspect-[3/4] w-full object-contain"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className={headingClass('item')}>
          <Link to={entry.href} className="hover:underline underline-offset-2">
            {entry.title}
          </Link>
        </h3>
        <SpanishMark>{entry.titleEs !== entry.title ? entry.titleEs : 'En castellano'}</SpanishMark>
        <p className="text-sm text-muted">{entry.context}</p>
        {children}
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {entry.links.map((link) => (
            <PurchaseButton
              key={link.url}
              store={link.store}
              url={link.url}
              variant={link.variant}
              section={entry.section}
              item={entry.key}
              tracking={{
                [entry.section === 'rol' ? 'rol' : 'producto']: entry.key,
                idioma: 'castellano',
                guia: guide,
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  )
}

export function RelatedGuides({ current }: { current: SpanishGuideSlug }) {
  return (
    <nav
      aria-label="Otras guías de compra en castellano"
      className="mt-12 border-t border-line pt-6"
    >
      <h2 className={headingClass('title', 'mb-3')}>Más guías para comprar en castellano</h2>
      <ul className="flex flex-col gap-2">
        {SPANISH_GUIDES.filter((g) => g.slug !== current).map((g) => (
          <li key={g.slug}>
            <Link to={`/guias/${g.slug}`} className="underline underline-offset-2 hover:text-fg">
              {g.title}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="/guias/por-donde-empezar"
            className="underline underline-offset-2 hover:text-fg"
          >
            Por dónde empezar con D&D
          </Link>
        </li>
      </ul>
    </nav>
  )
}
