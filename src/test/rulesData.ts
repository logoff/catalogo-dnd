import topicsFile from '../../data/reglas/temas.json'
import axesFile from '../../data/reglas/ejes.json'
import vocabularyFile from '../../data/reglas/vocabulario-vigilado.json'
import printingsFile from '../../data/reglas/impresiones.json'
import inventory from '/data/reglas/inventory.md?raw'
import type { Product } from '@/types'
import type { License, RpgBook, RpgSystem } from '@/types/rpg'
import type { RulesConcept, RulesLanguage, RulesSystem } from '@/types/rules'
import type { RulesCatalog, RulesData } from '@/utils/rulesValidation'
import { unreleasedSpanishBooks } from '@/utils/rulesValidation'

// Datos reales de data/reglas/ y del catálogo al que remiten, cargados de golpe para los tests
// (la web los carga por trozos)
const fileName = (path: string) =>
  path
    .split('/')
    .pop()!
    .replace(/\.json$/, '')
export const conceptFiles = Object.entries(
  import.meta.glob<RulesConcept>('/data/reglas/conceptos/*.json', {
    eager: true,
    import: 'default',
  })
)
export const systemFiles = Object.entries(
  import.meta.glob<RulesSystem>('/data/reglas/sistemas/*.json', { eager: true, import: 'default' })
)

export const rulesData: RulesData = {
  topics: topicsFile.topics as RulesData['topics'],
  axes: axesFile.axes as RulesData['axes'],
  concepts: conceptFiles.map(([path, concept]) => ({ file: fileName(path), concept })),
  systems: systemFiles.map(([path, rules]) => ({ file: fileName(path), rules })),
  vocabulary: vocabularyFile.entries as RulesData['vocabulary'],
  printings: printingsFile.books as RulesData['printings'],
  inventory,
}

export const products = new Map<string, Set<RulesLanguage>>()
for (const [path, product] of Object.entries(
  import.meta.glob<Product>('/data/{2014,2024}/products/**/*.json', {
    eager: true,
    import: 'default',
  })
)) {
  const edition = path.split('/')[2]
  products.set(
    `${edition}/${product.code}`,
    new Set(product.publications.map((p) => p.language as RulesLanguage))
  )
}
export const books = new Map<string, Set<RulesLanguage>>()
export const coreBooks = new Set<string>()
const bookEditions = new Map<string, RpgBook['editions']>()
for (const [path, book] of Object.entries(
  import.meta.glob<RpgBook>('/data/rol/books/*/*.json', { eager: true, import: 'default' })
)) {
  const key = `${path.split('/')[4]}/${fileName(path)}`
  // Las reglas solo citan ediciones en inglés y en castellano
  books.set(
    key,
    new Set(book.editions.map((e) => e.language).filter((l): l is RulesLanguage => l !== 'catalan'))
  )
  bookEditions.set(key, book.editions)
  if (book.kind === 'core') coreBooks.add(key)
}
// Ediciones en castellano solo anunciadas, con la fecha de hoy (en el sitio, la del build)
const unreleasedSpanish = unreleasedSpanishBooks(
  bookEditions,
  new Date().toISOString().slice(0, 10)
)

export const rulesCatalog: RulesCatalog = {
  systems: Object.values(
    import.meta.glob<RpgSystem>('/data/rol/systems/*.json', { eager: true, import: 'default' })
  ),
  licenses: Object.values(
    import.meta.glob<License>('/data/rol/licenses/*.json', { eager: true, import: 'default' })
  ),
  products,
  books,
  coreBooks,
  unreleasedSpanish,
}
