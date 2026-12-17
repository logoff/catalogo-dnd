// Marca mínima de énfasis en los textos propios de los datos: **así** destaca un concepto
// clave. Nada de HTML en los JSON: este módulo la parte en trozos para pintarla y la valida

export interface EmphasisSegment {
  text: string
  strong: boolean
}

const MARK = '**'

// Trozos alternos de texto normal y destacado. Si la marca no está bien cerrada, el texto se
// devuelve tal cual (la validación lo señala)
export function parseEmphasis(text: string): EmphasisSegment[] {
  const parts = text.split(MARK)
  if (parts.length % 2 === 0) return [{ text, strong: false }]
  return parts
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((segment) => segment.text !== '')
}

// El texto sin marcas, para descripciones, búsqueda y datos estructurados
export function stripEmphasis(text: string): string {
  return text.split(MARK).join('')
}

// Problemas de un párrafo: marcas sin cerrar, destacados vacíos o con espacios en los bordes
// y más destacados de los permitidos (si todo destaca, nada destaca)
export function emphasisProblems(paragraph: string, max: number): string[] {
  const parts = paragraph.split(MARK)
  if (parts.length % 2 === 0) return ['marca ** sin cerrar']
  const strong = parts.filter((_, i) => i % 2 === 1)
  const problems: string[] = []
  if (strong.some((s) => s.trim() === '' || s !== s.trim())) {
    problems.push('destacado vacío o con espacios en los bordes')
  }
  if (strong.length > max) problems.push(`${strong.length} destacados (máximo ${max})`)
  return problems
}
