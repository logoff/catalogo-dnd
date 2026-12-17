import { describe, expect, it } from 'vitest'
import { emphasisProblems, parseEmphasis, stripEmphasis } from './emphasis'

describe('parseEmphasis', () => {
  it('parte el texto en trozos normales y destacados', () => {
    expect(parseEmphasis('La **3.ª edición** la da la vuelta')).toEqual([
      { text: 'La ', strong: false },
      { text: '3.ª edición', strong: true },
      { text: ' la da la vuelta', strong: false },
    ])
  })

  it('devuelve el texto tal cual sin marcas o con una sin cerrar', () => {
    expect(parseEmphasis('Sin marcas')).toEqual([{ text: 'Sin marcas', strong: false }])
    expect(parseEmphasis('Una **sin cerrar')).toEqual([{ text: 'Una **sin cerrar', strong: false }])
  })
})

describe('stripEmphasis', () => {
  it('quita las marcas', () => {
    expect(stripEmphasis('La **CA** es **descendente**')).toBe('La CA es descendente')
  })
})

describe('emphasisProblems', () => {
  it('acepta hasta el máximo de destacados bien cerrados', () => {
    expect(emphasisProblems('**a** b **c** d **e**', 3)).toEqual([])
  })

  it('señala marcas sin cerrar, destacados vacíos y exceso', () => {
    expect(emphasisProblems('**a** b **c', 3)).toEqual(['marca ** sin cerrar'])
    expect(emphasisProblems('a **** b', 3)).toEqual([
      'destacado vacío o con espacios en los bordes',
    ])
    expect(emphasisProblems('a ** b** c', 3)).toEqual([
      'destacado vacío o con espacios en los bordes',
    ])
    expect(emphasisProblems('**a** **b** **c** **d**', 3)).toEqual(['4 destacados (máximo 3)'])
  })
})
