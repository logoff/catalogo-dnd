import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { loadRpgIndex } from '@/services/rpgLoader'
import RpgSystemPage from './RpgSystemPage'

// La ficha de una edición enlaza a su hoja de reglas cuando la tiene. Aquí AD&D 2.ª la tiene y
// D&D 3.5 no (y en otros juegos, Daggerheart), sean cuales sean los datos reales
vi.mock('@/services/rulesLoader', async (original) => ({
  ...(await original<typeof import('@/services/rulesLoader')>()),
  hasRulesSheet: (system: string) => system === 'dnd-add2' || system === 'daggerheart',
}))

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/ediciones/:system" element={<RpgSystemPage section="ediciones" />} />
        <Route path="/rol/:system" element={<RpgSystemPage section="rol" />} />
      </Routes>
    </MemoryRouter>
  )

describe('enlace de la ficha de edición a su hoja de reglas', () => {
  beforeAll(async () => {
    await loadRpgIndex()
  })

  it('AD&D 2.ª edición enlaza a /reglas/sistemas/dnd-add2', () => {
    renderAt('/ediciones/dnd-add2')
    expect(screen.getByRole('link', { name: /Sus reglas, tema a tema/ })).toHaveAttribute(
      'href',
      '/reglas/sistemas/dnd-add2'
    )
  })

  it('una edición sin hoja de reglas no enlaza', () => {
    renderAt('/ediciones/dnd-3-5')
    expect(screen.queryByRole('link', { name: /Sus reglas, tema a tema/ })).toBeNull()
  })
})

// Sección «Estilo de partida» de la ficha, a partir de su encabezado
const styleSection = () =>
  screen.getByRole('heading', { name: 'Estilo de partida' }).closest('section') as HTMLElement

describe('estilo de partida y recomendaciones en la ficha', () => {
  beforeAll(async () => {
    await loadRpgIndex()
  })

  it('una edición con hoja muestra su perfil y los juegos parecidos', () => {
    renderAt('/ediciones/dnd-add2')
    const style = styleSection()
    expect(within(style).getByText('Valoración')).toBeInTheDocument()
    expect(
      within(style).getByRole('heading', { name: 'Si te gusta AD&D 2.ª edición, prueba…' })
    ).toBeInTheDocument()
    expect(
      within(style)
        .getAllByRole('link')
        .every((link) => link.getAttribute('href')?.startsWith('/reglas/sistemas/'))
    ).toBe(true)
  })

  it('un juego de otros juegos de rol con hoja, también', () => {
    renderAt('/rol/daggerheart')
    const style = styleSection()
    expect(
      within(style).getByRole('heading', { name: 'Si te gusta Daggerheart, prueba…' })
    ).toBeInTheDocument()
  })

  it('sin hoja de reglas no hay perfil ni recomendaciones', () => {
    renderAt('/ediciones/dnd-3-5')
    expect(screen.queryByRole('heading', { name: 'Estilo de partida' })).toBeNull()
    expect(screen.queryByText(/Si te gusta/)).toBeNull()
  })
})

describe('reglas en breve en la ficha', () => {
  beforeAll(async () => {
    await loadRpgIndex()
  })

  it('una ficha con hoja resume los temas básicos y enlaza a cada tema y a la hoja', () => {
    renderAt('/rol/daggerheart')
    const brief = screen
      .getByRole('heading', { name: 'Reglas en breve' })
      .closest('section') as HTMLElement
    expect(
      within(brief).getByRole('link', { name: '¿Cómo se resuelve un ataque?' })
    ).toHaveAttribute('href', '/reglas/temas/como-se-resuelve-un-ataque')
    expect(
      within(brief).getByRole('link', { name: 'Ver los 22 temas en su hoja de reglas' })
    ).toHaveAttribute('href', '/reglas/sistemas/daggerheart')
  })

  it('una ficha sin hoja no lo muestra', () => {
    renderAt('/ediciones/dnd-3-5')
    expect(screen.queryByRole('heading', { name: 'Reglas en breve' })).toBeNull()
  })
})
