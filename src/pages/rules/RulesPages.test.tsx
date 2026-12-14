import { describe, it, expect, beforeAll } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { fixtureConcept, loadRulesFixtures } from '@/test/rulesFixtures'
import { cacheConcept } from '@/services/rulesLoader'
import RulesHomePage from './RulesHomePage'
import RulesTopicPage from './RulesTopicPage'
import RulesConceptPage from './RulesConceptPage'
import RulesSystemPage from './RulesSystemPage'
import RulesComparePage from './RulesComparePage'
import RulesNoticesPage from './RulesNoticesPage'

function Location() {
  const { pathname, search } = useLocation()
  return <output data-testid="location">{pathname + search}</output>
}

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/reglas" element={<RulesHomePage />} />
        <Route path="/reglas/temas/:topic" element={<RulesTopicPage />} />
        <Route path="/reglas/sistemas/:system" element={<RulesSystemPage />} />
        <Route path="/reglas/comparar" element={<RulesComparePage />} />
        <Route path="/reglas/avisos" element={<RulesNoticesPage />} />
        <Route path="/reglas/:concept" element={<RulesConceptPage />} />
      </Routes>
      <Location />
    </MemoryRouter>
  )

const section = (name: string) => screen.getByRole('heading', { level: 2, name }).parentElement!

describe('Páginas de la sección de reglas', () => {
  beforeAll(() => {
    loadRulesFixtures()
  })

  it('portada: temas por grupo, sistemas con respuestas, glosario y avisos', () => {
    renderAt('/reglas')
    expect(screen.getByRole('heading', { level: 1, name: 'Reglas comparadas' })).toBeInTheDocument()
    expect(
      within(section('Temas')).getByRole('link', { name: '¿Cómo se prueba?' })
    ).toHaveAttribute('href', '/reglas/temas/tema-de-prueba')
    expect(within(section('Temas')).getByText('Combate')).toBeInTheDocument()
    const systems = within(section('Sistemas'))
    expect(systems.getByRole('link', { name: 'D&D 3.5' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/dnd-3-5'
    )
    // D&D 4.ª edición no tiene respuestas: no sale
    expect(systems.queryByRole('link', { name: 'D&D 4.ª edición' })).toBeNull()
    expect(
      within(section('Glosario')).getByRole('link', { name: 'concepto de prueba' })
    ).toHaveAttribute('href', '/reglas/concepto-de-prueba')
    expect(screen.getByRole('link', { name: 'avisos de licencia' })).toHaveAttribute(
      'href',
      '/reglas/avisos'
    )
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent('Reglas')
  })

  it('tema: respuesta de cada sistema en orden, con detalle, fuentes y la herencia marcada', () => {
    renderAt('/reglas/temas/tema-de-prueba')
    expect(screen.getByRole('heading', { level: 1, name: '¿Cómo se prueba?' })).toBeInTheDocument()
    const rows = within(section('Edición a edición')).getAllByRole('listitem')
    expect(rows.map((r) => r.querySelector('.font-semibold')?.textContent)).toEqual([
      'AD&D 2.ª edición',
      'D&D 3.ª edición',
      'D&D 3.5',
    ])
    expect(within(rows[0]).getByText('Respuesta de AD&D')).toBeInTheDocument()
    expect(within(rows[0]).getByText('Explicación de AD&D.')).toBeInTheDocument()
    expect(within(rows[0]).getByRole('link', { name: 'Manual de prueba' })).toHaveAttribute(
      'href',
      '/ediciones/dnd-add2/manual-de-prueba'
    )
    expect(rows[0]).toHaveTextContent('(castellano), p. 20')
    // D&D 3.5 hereda de 3.0, que es una reescritura de AD&D y no hereda de ella
    expect(within(rows[2]).getByText('Respuesta de 3.0')).toBeInTheDocument()
    expect(within(rows[2]).getByRole('link', { name: 'D&D 3.ª edición' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/dnd-3e'
    )
    expect(within(rows[1]).queryByText(/Igual que/)).toBeNull()
    expect(
      within(section('Conceptos')).getByRole('link', { name: 'concepto de prueba' })
    ).toBeInTheDocument()
  })

  it('concepto: nombres, definición citada, término de cada sistema con fuentes y temas', () => {
    renderAt('/reglas/concepto-de-prueba')
    expect(
      screen.getByRole('heading', { level: 1, name: 'concepto de prueba' })
    ).toBeInTheDocument()
    const english = screen.getAllByText('Test Concept')[0]
    expect(english.tagName).toBe('I')
    expect(english).toHaveAttribute('lang', 'en')
    expect(
      within(section('Definición')).getByText('«Definición literal de prueba.»')
    ).toBeInTheDocument()
    const row = within(section('En cada sistema')).getByRole('row', { name: /AD&D 2.ª edición/ })
    expect(row).toHaveTextContent('término de prueba')
    expect(within(row).getByText('test term')).toHaveAttribute('lang', 'en')
    expect(row).toHaveTextContent('(castellano), p. 10')
    expect(row).toHaveTextContent('(inglés), p. 12')
    expect(within(row).getByRole('link', { name: 'Ficha de AD&D 2.ª edición' })).toHaveAttribute(
      'href',
      '/ediciones/dnd-add2'
    )
    const pathfinder = within(section('En cada sistema')).getByRole('row', {
      name: /Pathfinder 2E/,
    })
    expect(within(pathfinder).getByRole('link', { name: 'Pathfinder 2E' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/pathfinder-2e'
    )
    expect(
      within(pathfinder).getByRole('link', { name: 'Ficha de Pathfinder 2E' })
    ).toHaveAttribute('href', '/rol/pathfinder-2e')
    expect(
      within(section('En documentos abiertos')).getByRole('link', { name: 'SRD 5.2' })
    ).toHaveAttribute('href', '/licencia/srd-5-2')
    expect(
      within(section('Temas')).getByRole('link', { name: '¿Cómo se prueba?' })
    ).toBeInTheDocument()
  })

  it('concepto: cómo funciona en cada bloque, en orden, con sus fuentes', () => {
    renderAt('/reglas/concepto-de-prueba')
    const comparison = section('Cómo funciona en cada juego')
    const headings = within(comparison)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(headings).toEqual(['Ediciones de D&D', 'Otros juegos'])
    expect(within(comparison).getByText('Comparación de otros juegos.')).toBeInTheDocument()
    expect(within(comparison).getByText(/no son productos oficiales/)).toBeInTheDocument()
    expect(comparison).toHaveTextContent('(castellano), p. 11')
    const row = within(section('En cada sistema')).getByRole('row', { name: /Pathfinder 2E/ })
    expect(row).toHaveTextContent('Nota de Pathfinder.')
    expect(row).toHaveTextContent('(inglés), p. 33')
  })

  it('concepto de un solo bloque: solo muestra ese bloque', () => {
    cacheConcept({
      ...fixtureConcept,
      id: 'concepto-de-un-bloque',
      comparison: { other: fixtureConcept.comparison!.other! },
      terms: [fixtureConcept.terms[1]],
    })
    renderAt('/reglas/concepto-de-un-bloque')
    const headings = within(section('Cómo funciona en cada juego'))
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(headings).toEqual(['Otros juegos'])
  })

  it('concepto: título con su nombre en castellano y en inglés, y descripción propia', () => {
    renderAt('/reglas/concepto-de-prueba')
    expect(document.title).toBe(
      'concepto de prueba (Test Concept) en D&D y otros juegos | Catálogo D&D'
    )
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Definición literal de prueba.'
    )
  })

  it('comparador: no se indexa', () => {
    renderAt('/reglas/comparar')
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })

  it('concepto y portada: datos estructurados del glosario', () => {
    const { unmount } = renderAt('/reglas/concepto-de-prueba')
    const ld = (type: string) =>
      [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map((s) => JSON.parse(s.textContent ?? '{}'))
        .find((json) => json['@type'] === type)
    expect(ld('DefinedTerm')?.alternateName).toContain('Test Concept')
    unmount()
    renderAt('/reglas')
    expect(ld('DefinedTermSet')?.hasDefinedTerm).toHaveLength(1)
  })

  it('concepto con cita: la cita enlaza a su licencia y a la página de avisos', () => {
    renderAt('/reglas/concepto-de-prueba')
    const definition = within(section('Definición'))
    expect(definition.getByRole('link', { name: 'CC BY 4.0' })).toHaveAttribute(
      'href',
      '/licencia/cc-by-4-0'
    )
    expect(definition.getByRole('link', { name: 'Avisos de licencia' })).toHaveAttribute(
      'href',
      '/reglas/avisos'
    )
  })

  it('hoja de sistema: perfil como valoración, respuestas por grupo y enlace a la ficha', () => {
    renderAt('/reglas/sistemas/dnd-add2')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Las reglas de AD&D 2.ª edición' })
    ).toBeInTheDocument()
    const profile = within(section('Estilo de partida'))
    expect(profile.getByText('Valoración')).toBeInTheDocument()
    expect(profile.getByText('Alta')).toBeInTheDocument()
    expect(profile.getByRole('link', { name: '¿Cómo se prueba?' })).toHaveAttribute(
      'href',
      '/reglas/temas/tema-de-prueba'
    )
    expect(within(section('Combate')).getByText('Respuesta de AD&D')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ficha de AD&D 2.ª edición' })).toHaveAttribute(
      'href',
      '/ediciones/dnd-add2'
    )
  })

  it('hoja de sistema: recomienda juegos de perfil parecido enlazados a su hoja', () => {
    renderAt('/reglas/sistemas/dnd-add2')
    const profile = within(section('Estilo de partida'))
    expect(
      profile.getByRole('heading', { name: 'Si te gusta AD&D 2.ª edición, prueba…' })
    ).toBeInTheDocument()
    expect(profile.getByRole('link', { name: 'Pathfinder 2E' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/pathfinder-2e'
    )
    expect(profile.getByText('Mismo perfil de estilo')).toBeInTheDocument()
  })

  it('comparador: dos sistemas cara a cara, elegidos en la URL', () => {
    renderAt('/reglas/comparar?a=dnd-add2')
    expect(screen.queryByRole('heading', { level: 2, name: 'Combate' })).toBeNull()
    fireEvent.change(screen.getByLabelText('Segundo sistema'), { target: { value: 'dnd-3-5' } })
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/reglas/comparar?a=dnd-add2&b=dnd-3-5'
    )
    const table = within(section('Combate'))
    expect(table.getByRole('columnheader', { name: 'AD&D 2.ª edición' })).toBeInTheDocument()
    expect(table.getByRole('columnheader', { name: 'D&D 3.5' })).toBeInTheDocument()
    expect(table.getByText('Respuesta de AD&D')).toBeInTheDocument()
    expect(table.getByText('Respuesta de 3.0')).toBeInTheDocument()
  })

  it('avisos: atribución de los documentos citados', () => {
    renderAt('/reglas/avisos')
    expect(screen.getByText('Atribución de prueba del SRD 5.2.1.')).toBeInTheDocument()
    expect(
      within(section('Documentos citados')).getByRole('link', {
        name: 'System Reference Document 5.2',
      })
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Open Game License 1.0a' })).toBeNull()
  })

  it('página de no encontrado para temas, conceptos y sistemas inexistentes o sin respuestas', async () => {
    for (const path of [
      '/reglas/temas/no-existe',
      '/reglas/sistemas/dnd-4e',
      '/reglas/sistemas/no-existe',
    ]) {
      const { unmount } = renderAt(path)
      expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
      unmount()
    }
    renderAt('/reglas/no-existe')
    expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
  })

  it('separa las ediciones de D&D de los otros juegos, marcados como no oficiales', () => {
    renderAt('/reglas')
    const systems = within(section('Sistemas'))
    expect(systems.getByRole('heading', { level: 3, name: 'Ediciones de D&D' })).toBeInTheDocument()
    const others = systems.getByRole('heading', { level: 3, name: 'Otros juegos' }).parentElement!
    expect(within(others).getByRole('link', { name: 'Pathfinder 2E' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/pathfinder-2e'
    )
    expect(within(others).getByText(/no son productos oficiales/)).toBeInTheDocument()
    expect(within(others).queryByRole('link', { name: 'D&D 3.5' })).toBeNull()
  })

  it('tema: las respuestas de los otros juegos van aparte, después de las de D&D', () => {
    renderAt('/reglas/temas/tema-de-prueba')
    const dnd = within(section('Edición a edición'))
    expect(dnd.getByText('Respuesta de AD&D')).toBeInTheDocument()
    expect(dnd.queryByText('Respuesta de Pathfinder')).toBeNull()
    const others = within(section('Otros juegos'))
    expect(others.getByText('Respuesta de Pathfinder')).toBeInTheDocument()
    expect(others.getByText(/no son productos oficiales/)).toBeInTheDocument()
  })

  it('hoja de un juego que no es D&D: aviso y enlace a su ficha en /rol', () => {
    renderAt('/reglas/sistemas/pathfinder-2e')
    expect(screen.getByText(/no son productos oficiales/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ficha de Pathfinder 2E' })).toHaveAttribute(
      'href',
      '/rol/pathfinder-2e'
    )
  })

  it('comparador: los sistemas se eligen en dos grupos', () => {
    renderAt('/reglas/comparar')
    const select = screen.getAllByRole('combobox')[0]
    const groups = [...select.querySelectorAll('optgroup')].map((g) => g.label)
    expect(groups).toEqual(['Ediciones de D&D', 'Otros juegos', 'OSR'])
  })

  it('portada: los juegos OSR van en su propio grupo, después de los otros juegos', () => {
    renderAt('/reglas')
    const systems = within(section('Sistemas'))
    const osr = systems.getByRole('heading', { level: 3, name: 'OSR' }).parentElement!
    expect(within(osr).getByRole('link', { name: 'Old-School Essentials' })).toBeInTheDocument()
    expect(within(osr).getByText(/no son productos oficiales/)).toBeInTheDocument()
    const others = systems.getByRole('heading', { level: 3, name: 'Otros juegos' }).parentElement!
    expect(within(others).queryByRole('link', { name: 'Old-School Essentials' })).toBeNull()
  })

  it('tema: las respuestas OSR y NSR van al final, agrupadas por movimiento', () => {
    renderAt('/reglas/temas/tema-de-prueba')
    const osr = within(section('OSR y NSR'))
    expect(osr.getByRole('heading', { level: 3, name: 'OSR' })).toBeInTheDocument()
    expect(osr.getByText('Respuesta de OSE')).toBeInTheDocument()
    expect(within(section('Otros juegos')).queryByText('Respuesta de OSE')).toBeNull()
  })

  it('hoja de un juego OSR: nombra su movimiento y que no es D&D oficial', () => {
    renderAt('/reglas/sistemas/old-school-essentials')
    expect(
      screen.getByText(/Juego OSR de la familia de D&D: no es un producto oficial/)
    ).toBeInTheDocument()
  })
})
