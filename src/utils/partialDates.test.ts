import { describe, expect, it } from 'vitest'
import {
  compareDates,
  formatPartialDate,
  formatShortPartialDate,
  isPast,
  periodEnd,
} from './partialDates'

describe('fechas incompletas', () => {
  it('calcula el final de cada periodo', () => {
    expect(periodEnd('2027')).toBe('2027-12-31')
    expect(periodEnd('2027-02')).toBe('2027-02-28')
    expect(periodEnd('2028-02')).toBe('2028-02-29')
    expect(periodEnd('2027-02-16')).toBe('2027-02-16')
  })

  it('da por publicada una fecha de año o mes solo cuando acaba su periodo', () => {
    expect(isPast('2027', '2027-06-10')).toBe(false)
    expect(isPast('2027', '2027-12-31')).toBe(false)
    expect(isPast('2027', '2028-01-01')).toBe(true)
    expect(isPast('2027-02', '2027-02-28')).toBe(false)
    expect(isPast('2027-02', '2027-03-01')).toBe(true)
  })

  it('da por publicada una fecha de día desde ese mismo día', () => {
    expect(isPast('2027-02-16', '2027-02-15')).toBe(false)
    expect(isPast('2027-02-16', '2027-02-16')).toBe(true)
    expect(isPast(undefined, '2027-02-16')).toBe(false)
  })

  it('ordena por el final del periodo, la más precisa primero y las vacías al final', () => {
    const dates = [undefined, '2027', '2027-02-16', '2026-12', '2027-12-31', '2027-02']
    expect([...dates].sort(compareDates)).toEqual([
      '2026-12',
      '2027-02-16',
      '2027-02',
      '2027-12-31',
      '2027',
      undefined,
    ])
  })

  it('muestra la fecha con la precisión que se conoce', () => {
    expect(formatPartialDate('2027')).toBe('2027')
    expect(formatPartialDate('2027-02')).toBe('febrero de 2027')
    expect(formatPartialDate('2027-02-16')).toBe('16 de febrero de 2027')
    expect(formatShortPartialDate('2027')).toBe('2027')
    expect(formatShortPartialDate('2027-02')).toBe('feb 2027')
    expect(formatShortPartialDate('2027-02-16')).toBe('16 feb 2027')
  })
})
