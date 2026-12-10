import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { getProductByCodeAndEdition } from '@/services/dataLoader'
import type { Merchandise } from '@/types/merchandise'
import type { Novel } from '@/types/novel'
import GiftGuide from './GiftGuide'
import { GIFT_GROUPS, type GiftItem } from './giftGuideData'

const merchandise = Object.values(
  import.meta.glob<Merchandise>('/data/merchandising/items/**/*.json', {
    eager: true,
    import: 'default',
  })
)
const novels = Object.values(
  import.meta.glob<Novel>('/data/novels/*/*.json', { eager: true, import: 'default' })
)

// Solo las rutas: los módulos no se cargan
const images = new Set(
  Object.keys(import.meta.glob('/public/images/{products,merchandising,novels}/**/*')).map((path) =>
    path.replace(/^\/public/, '')
  )
)

const items = GIFT_GROUPS.flatMap((group) => group.items)

// Enlaces de compra de la ficha de un regalo, y su ruta
function fichaOf(item: GiftItem): { href: string; urls: string[] } | undefined {
  if (item.section === 'libros') {
    const [edition, code] = item.item.split('/')
    const product = getProductByCodeAndEdition(code, edition === '2014' ? '5e' : '2024')
    if (!product) return undefined
    return {
      href: `/producto/${edition}/${code}`,
      urls: product.publications.flatMap((p) => (p.purchase_links ?? []).map((l) => l.url)),
    }
  }
  if (item.section === 'merchandising') {
    const found = merchandise.find((m) => m.slug === item.item)
    if (!found) return undefined
    return {
      href: `/merchandising/${found.slug}`,
      urls: found.editions.flatMap((e) => (e.purchase_links ?? []).map((l) => l.url)),
    }
  }
  const novel = novels.find((n) => n.slug === item.item)
  if (!novel) return undefined
  return {
    href: `/novela/${novel.slug}`,
    urls: novel.editions.flatMap((e) => (e.purchase_links ?? []).map((l) => l.url)),
  }
}

describe('Guía de regalos', () => {
  it.each(items.map((item) => [item.item, item] as const))(
    '%s enlaza a su ficha y a tiendas de la ficha',
    (_, item) => {
      const ficha = fichaOf(item)
      expect(ficha, item.item).toBeDefined()
      expect(item.href.toLowerCase()).toBe(ficha!.href.toLowerCase())
      expect(item.links.length).toBeGreaterThan(0)
      for (const link of item.links) expect(ficha!.urls).toContain(link.url)
      expect(images.has(item.image), item.image).toBe(true)
    }
  )

  it('no repite regalos', () => {
    expect(new Set(items.map((item) => item.item)).size).toBe(items.length)
  })

  it('filtra por presupuesto', () => {
    render(
      <MemoryRouter>
        <GiftGuide />
      </MemoryRouter>
    )
    const cards = () => document.querySelectorAll('[data-gift]')
    expect(cards()).toHaveLength(items.length)

    fireEvent.click(screen.getByRole('radio', { name: 'Más de 50 €' }))
    const expensive = items.filter((item) => item.budget === 'mas-50')
    expect(cards()).toHaveLength(expensive.length)
    for (const card of cards()) expect(within(card as HTMLElement).getByText('Más de 50 €'))
  })
})
