import { describe, it, expect, beforeEach } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { License, RpgBook, RpgSystem } from '@/types/rpg'
import { buildRpgIndex } from '@/utils/rpg'
import { setRpgIndex } from '@/services/rpgLoader'
import RpgSectionPage from './RpgSectionPage'

const license = (slug: string, short_name: string): License => ({
  slug,
  name: short_name,
  short_name,
  kind: 'license',
  holder: 'Titular',
  date: '2000',
  description: 'Qué es.\n\nQué permite.',
  links: [{ label: 'Texto', url: `https://example.com/${slug}` }],
})
const system = (slug: string, name: string, family: string, licenses: string[]): RpgSystem => ({
  slug,
  name,
  family,
  publisher: 'Editorial',
  date: '2010',
  description: 'Qué es.\n\nCómo se juega.',
  features: ['d20'],
  licenses: licenses.map((l) => ({ license: l })),
  links: [{ label: 'Web', url: 'https://example.com' }],
})
const book = (
  slug: string,
  title: string,
  sys: string,
  date: string,
  extra: Partial<RpgBook> = {}
): RpgBook => ({
  slug,
  system: sys,
  title,
  kind: 'core',
  core: true,
  description: 'Qué trae.\n\nPara quién es.',
  source: 'https://example.com',
  editions: [{ language: 'english', publisher: 'Editorial', date }],
  ...extra,
})

const spanish = {
  language: 'castellano' as const,
  title: 'Guía del jugador',
  publisher: 'Nosolorol',
  date: '2026',
}

const titles = () =>
  within(screen.getByRole('region', { name: 'Libros' }))
    .queryAllByRole('heading', { level: 3 })
    .map((h) => h.textContent)

describe('página de otros juegos de rol', () => {
  beforeEach(() =>
    setRpgIndex(
      buildRpgIndex(
        [license('ogl', 'OGL'), license('orc', 'ORC')],
        [
          system('pathfinder-1e', 'Pathfinder 1E', 'pathfinder', ['ogl']),
          system('pathfinder-2e', 'Pathfinder 2E', 'pathfinder', ['orc']),
          system('tov', 'Tales of the Valiant', 'tov', ['orc']),
        ],
        [
          book('core', 'Core Rulebook', 'pathfinder-1e', '2009'),
          book('player-core', 'Player Core', 'pathfinder-2e', '2023'),
          book('players-guide', "Player's Guide", 'tov', '2024', {
            editions: [{ language: 'english', publisher: 'Kobold Press', date: '2024' }, spanish],
          }),
          book('compatible', 'Libro Compatible', 'pathfinder-1e', '2015', { license: 'orc' }),
        ]
      )
    )
  )

  const renderPage = () =>
    render(
      <MemoryRouter>
        <RpgSectionPage />
      </MemoryRouter>
    )

  it('presenta los sistemas por familia con su número de libros y enlaza a las licencias', () => {
    renderPage()
    expect(screen.getByRole('link', { name: 'Pathfinder 1E' })).toHaveAttribute(
      'href',
      '/rol/pathfinder-1e'
    )
    expect(screen.getByRole('link', { name: 'Pathfinder 1E' }).closest('li')).toHaveTextContent(
      '2 libros'
    )
    expect(screen.getByRole('link', { name: 'Licencias abiertas' })).toHaveAttribute(
      'href',
      '/licencias'
    )
  })

  it('separa la familia de D&D de otras familias y lista los libros de los dos bloques', () => {
    setRpgIndex(
      buildRpgIndex(
        [license('ogl', 'OGL')],
        [
          system('pathfinder-1e', 'Pathfinder 1E', 'pathfinder', ['ogl']),
          { ...system('aquelarre-3', 'Aquelarre 3.ª edición', 'aquelarre', []), dnd_family: false },
        ],
        [
          book('core', 'Core Rulebook', 'pathfinder-1e', '2009'),
          book('aquelarre', 'Aquelarre', 'aquelarre-3', '2011'),
        ]
      )
    )
    renderPage()
    const dnd = screen.getByRole('region', { name: 'Familia de D&D' })
    const others = screen.getByRole('region', { name: 'Otras familias' })
    expect(within(dnd).getByRole('link', { name: 'Pathfinder 1E' })).toBeInTheDocument()
    expect(within(dnd).queryByRole('link', { name: 'Aquelarre 3.ª edición' })).toBeNull()
    expect(within(others).getByRole('link', { name: 'Aquelarre 3.ª edición' })).toHaveAttribute(
      'href',
      '/rol/aquelarre-3'
    )
    expect(titles()).toEqual(['Aquelarre', 'Core Rulebook'])
    const options = within(screen.getByLabelText('Sistema')).getAllByRole('option')
    expect(options.map((o) => o.textContent)).toEqual(
      expect.arrayContaining(['Pathfinder 1E', 'Aquelarre 3.ª edición'])
    )
    fireEvent.change(screen.getByLabelText('Sistema'), { target: { value: 'aquelarre-3' } })
    expect(titles()).toEqual(['Aquelarre'])
  })

  it('sin otros juegos de rol no muestra su bloque', () => {
    renderPage()
    expect(screen.getByRole('region', { name: 'Familia de D&D' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Otras familias' })).toBeNull()
  })

  it('no muestra las ediciones anteriores de D&D ni sus libros', () => {
    const index = buildRpgIndex(
      [license('ogl', 'OGL')],
      [
        system('pathfinder-1e', 'Pathfinder 1E', 'pathfinder', ['ogl']),
        { ...system('dnd-3-5', 'D&D 3.5', 'dungeons-and-dragons', ['ogl']), official: true },
      ],
      [
        book('core', 'Core Rulebook', 'pathfinder-1e', '2009'),
        book('phb', "Player's Handbook", 'dnd-3-5', '2003'),
      ]
    )
    setRpgIndex(index)
    renderPage()
    expect(screen.queryByRole('link', { name: 'D&D 3.5' })).toBeNull()
    expect(titles()).toEqual(['Core Rulebook'])
    expect(
      within(screen.getByLabelText('Sistema')).queryByRole('option', { name: 'D&D 3.5' })
    ).toBeNull()
  })

  it('ordena por defecto del más reciente al más antiguo y permite ordenar por título', () => {
    renderPage()
    expect(titles()).toEqual(["Player's Guide", 'Player Core', 'Libro Compatible', 'Core Rulebook'])
    // El título original va siempre delante y el de castellano, si lo hay, debajo
    expect(screen.getByText('Guía del jugador')).toHaveAttribute('lang', 'es')
    // Cada título lleva su año: el del original (2024) y el de la edición en castellano (2026)
    const card = screen.getByRole('link', { name: /Player's Guide/ })
    expect(within(card).getByText(/2024/)).toBeInTheDocument()
    expect(within(card).getByText('· 2026')).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Orden'), { target: { value: 'title' } })
    expect(titles()).toEqual(['Core Rulebook', 'Libro Compatible', 'Player Core', "Player's Guide"])
  })

  it('filtra por licencia, heredada del sistema o propia del libro', () => {
    renderPage()
    fireEvent.change(screen.getByLabelText('Licencia'), { target: { value: 'orc' } })
    expect(titles()).toEqual(["Player's Guide", 'Player Core', 'Libro Compatible'])
  })

  it('combina sistema y castellano, y avisa cuando no hay resultados', () => {
    renderPage()
    fireEvent.click(screen.getByLabelText('En castellano'))
    expect(titles()).toEqual(["Player's Guide"])
    fireEvent.change(screen.getByLabelText('Sistema'), { target: { value: 'pathfinder-2e' } })
    expect(titles()).toEqual([])
    expect(screen.getByText('Ningún libro coincide con los filtros.')).toBeInTheDocument()
  })

  it('busca por título y editorial sin distinguir tildes', () => {
    renderPage()
    fireEvent.change(screen.getByLabelText('Buscar libros'), { target: { value: 'guia' } })
    expect(titles()).toEqual(["Player's Guide"])
    fireEvent.change(screen.getByLabelText('Buscar libros'), { target: { value: 'kobold' } })
    expect(titles()).toEqual(["Player's Guide"])
  })

  it('agrupa aparte los sistemas OSR y NSR, con su etiqueta y la explicación', () => {
    const dnd = { ...system('dnd-basic', 'D&D básico', 'dungeons-and-dragons', []), official: true }
    const ose: RpgSystem = {
      ...system('ose', 'Old-School Essentials', 'ose', ['ogl']),
      movement: 'osr',
      derived_from: [{ system: 'dnd-basic', kind: 'compatible' }],
    }
    const mork: RpgSystem = {
      ...system('mork-borg', 'Mörk Borg', 'mork-borg', []),
      movement: 'nsr',
      derived_from: [{ system: 'dnd-basic', kind: 'inspiration', note: 'Nota' }],
    }
    setRpgIndex(
      buildRpgIndex(
        [license('ogl', 'OGL')],
        [system('pathfinder-1e', 'Pathfinder 1E', 'pathfinder', ['ogl']), dnd, ose, mork],
        [
          book('core', 'Core Rulebook', 'pathfinder-1e', '2009'),
          book('ose-core', 'Classic Fantasy', 'ose', '2019', {
            editions: [
              { language: 'english', publisher: 'Editorial', date: '2019', format: 'hardcover' },
              { ...spanish, title: 'Fantasía clásica', format: 'hardcover' },
            ],
          }),
          book('mork-core', 'Mörk Borg', 'mork-borg', '2020', {
            editions: [
              { language: 'english', publisher: 'Editorial', date: '2020', format: 'hardcover' },
            ],
          }),
        ]
      )
    )
    renderPage()
    const note = screen.getByRole('heading', { name: 'OSR y NSR' })
    expect(note).toHaveAttribute('id', 'osr-y-nsr')
    expect(
      screen.getByText('Ninguno de los dos términos tiene una definición precisa.')
    ).toBeInTheDocument()
    const oseItem = screen.getByRole('link', { name: 'Old-School Essentials' }).closest('li')!
    expect(within(oseItem).getByRole('link', { name: 'OSR' })).toHaveAttribute(
      'href',
      '/rol#osr-y-nsr'
    )
    // El grupo OSR y NSR va después de la explicación; el resto de familias, antes
    const pathfinder = screen.getByRole('link', { name: 'Pathfinder 1E' })
    expect(pathfinder.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(note.compareDocumentPosition(oseItem) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    fireEvent.change(screen.getByLabelText('Movimiento'), { target: { value: 'nsr' } })
    expect(titles()).toEqual(['Mörk Borg'])
    fireEvent.change(screen.getByLabelText('Movimiento'), { target: { value: 'osr' } })
    fireEvent.click(screen.getByLabelText('En castellano'))
    expect(titles()).toEqual(['Classic Fantasy'])
  })
})
