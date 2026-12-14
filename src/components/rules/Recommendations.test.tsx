import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { RulesAxis } from '@/types/rules'
import { Recommendations, StyleSummary } from './Recommendations'
import { axisLabel, similarityText } from '@/utils/rulesRecommendations'

const axes: RulesAxis[] = [
  {
    id: 'letalidad',
    name: 'Letalidad',
    description: '',
    levels: [
      { id: 'low', name: 'Baja' },
      { id: 'medium', name: 'Media' },
      { id: 'high', name: 'Alta' },
    ],
  },
  {
    id: 'criterio-del-dungeon-master',
    name: 'Criterio del Dungeon Master',
    description: '',
    levels: [
      { id: 'low', name: 'Bajo' },
      { id: 'medium', name: 'Medio' },
      { id: 'high', name: 'Alto' },
    ],
  },
]

describe('texto de las recomendaciones', () => {
  it('pone el eje en texto corrido, sin bajar los nombres propios', () => {
    expect(axisLabel({ axis: 'letalidad', level: 'high' }, axes)).toBe('letalidad alta')
    expect(axisLabel({ axis: 'criterio-del-dungeon-master', level: 'low' }, axes)).toBe(
      'criterio del Dungeon Master bajo'
    )
  })

  it('explica el parecido por los ejes o por el mismo perfil', () => {
    const shared = [{ axis: 'letalidad', level: 'high' as const }]
    expect(similarityText({ system: 'b', name: 'B', distance: 1, shared }, axes)).toBe(
      'Coincide en letalidad alta'
    )
    expect(similarityText({ system: 'b', name: 'B', distance: 0, shared }, axes)).toBe(
      'Mismo perfil de estilo'
    )
  })
})

describe('bloque «Si te gusta…, prueba…»', () => {
  const renderIt = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

  it('enlaza cada juego a su hoja de reglas y se presenta como orientación', () => {
    renderIt(
      <Recommendations
        name="Cairn"
        axes={axes}
        recommendations={[
          { system: 'shadowdark', name: 'Shadowdark', distance: 0, shared: [] },
          {
            system: 'mausritter',
            name: 'Mausritter',
            distance: 1,
            shared: [{ axis: 'letalidad', level: 'high' }],
          },
        ]}
      />
    )
    expect(screen.getByRole('heading', { name: 'Si te gusta Cairn, prueba…' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Shadowdark' })).toHaveAttribute(
      'href',
      '/reglas/sistemas/shadowdark'
    )
    expect(screen.getByText('Coincide en letalidad alta')).toBeInTheDocument()
    expect(screen.getByText(/no una valoración de cuál es mejor/)).toBeInTheDocument()
  })

  it('sin recomendaciones no pinta nada', () => {
    const { container } = renderIt(<Recommendations name="X" axes={axes} recommendations={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('el resumen muestra el primer párrafo del perfil y el nivel de cada eje', () => {
    renderIt(
      <StyleSummary
        text={'Favorece la exploración.\n\nSegundo párrafo.'}
        values={[{ axis: 'letalidad', level: 'high' }]}
        axes={axes}
      />
    )
    expect(screen.getByText('Favorece la exploración.')).toBeInTheDocument()
    expect(screen.queryByText('Segundo párrafo.')).toBeNull()
    expect(screen.getByText('Valoración')).toBeInTheDocument()
    expect(screen.getByText('Alta')).toBeInTheDocument()
  })
})
