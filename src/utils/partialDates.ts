import { format, lastDayOfMonth, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import { formatDate } from './formatters.ts'

// Fechas con la precisión que se conozca: año («2027»), mes («2027-02») o día («2027-02-16»).
// Comparar el texto no sirve: «2027» <= «2027-06-10» es verdad, aunque el año no haya acabado

const YEAR = /^\d{4}$/
const MONTH = /^\d{4}-\d{2}$/

export const isPartialDate = (date: string): boolean => YEAR.test(date) || MONTH.test(date)

// Último día del periodo: el 31 de diciembre de un año, el último día de un mes o el mismo día
export function periodEnd(date: string): string {
  if (YEAR.test(date)) return `${date}-12-31`
  if (MONTH.test(date)) return format(lastDayOfMonth(parseISO(`${date}-01`)), 'yyyy-MM-dd')
  return date
}

// Publicada: una fecha de día, desde ese mismo día; una de año o de mes, cuando su periodo ha
// terminado. `today` es AAAA-MM-DD
export function isPast(date: string | null | undefined, today: string): boolean {
  if (!date) return false
  return isPartialDate(date) ? periodEnd(date) < today : date <= today
}

// Orden ascendente: por el final del periodo y, a igual final, la más precisa primero; las vacías,
// al final
export function compareDates(a: string | null | undefined, b: string | null | undefined): number {
  if (!a || !b) return a ? -1 : b ? 1 : 0
  return periodEnd(a).localeCompare(periodEnd(b)) || b.length - a.length
}

// «2027», «febrero de 2027» o «16 de febrero de 2027»
export function formatPartialDate(date: string): string {
  if (YEAR.test(date)) return date
  if (MONTH.test(date)) return format(parseISO(`${date}-01`), "MMMM 'de' yyyy", { locale: es })
  return formatDate(date)
}

// Para tablas: «2027», «feb 2027» o «16 feb 2027»
export function formatShortPartialDate(date: string): string {
  if (YEAR.test(date)) return date
  const pattern = MONTH.test(date) ? 'MMM yyyy' : 'd MMM yyyy'
  return format(parseISO(MONTH.test(date) ? `${date}-01` : date), pattern, { locale: es })
}
