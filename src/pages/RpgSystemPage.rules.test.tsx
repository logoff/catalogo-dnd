import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { loadRpgIndex } from '@/services/rpgLoader'
import RpgSystemPage from './RpgSystemPage'

// La ficha de una edición enlaza a su hoja de reglas cuando la tiene. Aquí AD&D 2.ª la tiene y
// D&D 3.5 no, sean cuales sean los datos reales
vi.mock('@/services/rulesLoader', async (original) => ({
  ...(await original<typeof import('@/services/rulesLoader')>()),
  hasRulesSheet: (system: string) => system === 'dnd-add2',
}))

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/ediciones/:system" element={<RpgSystemPage section="ediciones" />} />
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
