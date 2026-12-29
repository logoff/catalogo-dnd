import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes'
import { ROUTER_BASENAME } from './utils/constants'
import type { Novel, NovelAnthology, NovelSeries } from './types/novel'
import { cacheNovel, loadNovelIndex, setAnthologies, setSeries } from './services/novelLoader'
import type { Comic, ComicEdition } from './types/comic'
import {
  cacheComic,
  loadComicIndex,
  setCollections,
  setContinuations,
} from './services/comicLoader'
import type { RpgBook } from './types/rpg'
import { cacheBook, loadRpgIndex } from './services/rpgLoader'
import type { RulesConcept } from './types/rules'
import { cacheConcept, loadRulesIndex, loadRulesSystems } from './services/rulesLoader'
import { loadSpanishGuides } from './services/spanishGuidesLoader'

// En el navegador los datos de novelas se cargan por trozos; aquí se cargan todos antes de pintar
await loadNovelIndex()
const series = import.meta.glob<NovelSeries[]>('/data/novels/series.json', {
  eager: true,
  import: 'default',
})
setSeries(Object.values(series)[0] ?? [])
const anthologies = import.meta.glob<NovelAnthology[]>('/data/novels/anthologies.json', {
  eager: true,
  import: 'default',
})
setAnthologies(Object.values(anthologies)[0] ?? [])
const novels = import.meta.glob<Novel>('/data/novels/*/*.json', { eager: true, import: 'default' })
Object.values(novels).forEach(cacheNovel)

// Lo mismo con los cómics: el índice, los tomos de varias series y todas las series
const comicIndex = await loadComicIndex()
setContinuations(
  new Map(comicIndex.flatMap((c) => (c.continuedBy ? [[c.slug, c.continuedBy] as const] : [])))
)
const collections = import.meta.glob<ComicEdition[]>('/data/comics/collections.json', {
  eager: true,
  import: 'default',
})
setCollections(Object.values(collections)[0] ?? [])
const comics = import.meta.glob<Comic>('/data/comics/*/*.json', { eager: true, import: 'default' })
Object.values(comics).forEach(cacheComic)

// Lo mismo con otros juegos de rol: el índice y todos los libros
await loadRpgIndex()
const rpgBooks = import.meta.glob<RpgBook>('/data/rol/books/*/*.json', {
  eager: true,
  import: 'default',
})
Object.values(rpgBooks).forEach(cacheBook)

// Y la sección de reglas: el índice, las respuestas de todos los sistemas y todos los conceptos
await Promise.all([loadRulesIndex(), loadRulesSystems()])
const rulesConcepts = import.meta.glob<RulesConcept>('/data/reglas/conceptos/*.json', {
  eager: true,
  import: 'default',
})
Object.values(rulesConcepts).forEach(cacheConcept)

// Y los libros de rol a la venta en castellano de las guías de compra
await loadSpanishGuides()

// Punto de entrada del prerenderizado (scripts/prerender.mjs): genera el HTML de una ruta
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={ROUTER_BASENAME}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  )
}
