/// <reference types="vitest" />
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { globSync, readFileSync, readdirSync } from 'fs'
import { join, resolve } from 'path'
import { buildNovelIndex } from './src/utils/novels.ts'
import type { Novel, NovelSeries } from './src/types/novel.ts'
import { buildComicIndex, relatedComics } from './src/utils/comics.ts'
import type { Comic, ComicEdition } from './src/types/comic.ts'
import { buildRpgIndex, rolSection } from './src/utils/rpg.ts'
import type { License, RpgBook, RpgSystem } from './src/types/rpg.ts'
import { buildRulesIndex } from './src/utils/rulesIndex.ts'
import { buildSpanishGuides } from './src/utils/spanishGuides.ts'
import { buildRulesProfiles } from './src/utils/rulesRecommendations.ts'
import type { RulesAxis, RulesConcept, RulesSystem, RulesTopic } from './src/types/rules.ts'
import type { Product } from './src/types/index.ts'
import {
  announcedEntries,
  campaignEntries,
  releaseEntries,
  splitReleases,
} from './scripts/releases.mjs'
import { summarizeMonth, summaryMonths } from './scripts/monthly-summary.mjs'
import { isShallow, monthChanges } from './scripts/git-history.mjs'
import { umamiLoader } from './scripts/umami-loader.mjs'

// Inyecta el cargador de Umami (`scripts/umami-loader.mjs`) solo si están definidas las
// variables de entorno
function umami(url?: string, websiteId?: string): Plugin {
  return {
    name: 'umami',
    transformIndexHtml() {
      if (!url || !websiteId) return []
      return [{ tag: 'script', children: umamiLoader(url, websiteId), injectTo: 'head' }]
    },
  }
}

// Datos de novelas generados leyendo los JSON de data/novels:
// - virtual:novels-index, índice ligero del listado, en un trozo aparte que solo descargan las
//   páginas de novelas.
// - virtual:novels-latest, el total y las más recientes, para la portada del sitio.
const NOVELS_LATEST = 4

function novelsIndex(): Plugin {
  const MODULES = ['virtual:novels-index', 'virtual:novels-latest']
  const dataDir = resolve(import.meta.dirname, 'data/novels')
  const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf-8'))

  return {
    name: 'novels-index',
    resolveId: (id) => (MODULES.includes(id) ? '\0' + id : undefined),
    load(id) {
      if (!MODULES.includes(id.slice(1))) return
      const novels = readdirSync(dataDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .flatMap((dir) =>
          readdirSync(join(dataDir, dir.name))
            .filter((file) => file.endsWith('.json'))
            .map((file) => join(dataDir, dir.name, file))
        )
      // Para que el servidor de desarrollo regenere los módulos al cambiar cualquier JSON
      for (const file of novels) this.addWatchFile(file)
      this.addWatchFile(join(dataDir, 'series.json'))
      const index = buildNovelIndex(
        novels.map((file) => readJson<Novel>(file)),
        readJson<NovelSeries[]>(join(dataDir, 'series.json'))
      )
      const data =
        id === '\0virtual:novels-latest'
          ? (() => {
              const latest = index.novels.slice(0, NOVELS_LATEST)
              // Solo las series de esas novelas, para el nombre en sus tarjetas
              const series = index.series.filter((s) => latest.some((n) => n.series?.id === s.id))
              return { total: index.novels.length, latest, series }
            })()
          : index
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// Datos de cómics generados leyendo los JSON de data/comics, como los de novelas:
// - virtual:comics-index, índice ligero del listado, en un trozo aparte.
// - virtual:comics-stats, cuántas series hay, para la portada del sitio.
function comicsIndex(): Plugin {
  const MODULES = ['virtual:comics-index', 'virtual:comics-stats', 'virtual:comics-related']
  const dataDir = resolve(import.meta.dirname, 'data/comics')
  const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf-8'))

  return {
    name: 'comics-index',
    resolveId: (id) => (MODULES.includes(id) ? '\0' + id : undefined),
    load(id) {
      if (!MODULES.includes(id.slice(1))) return
      const comics = readdirSync(dataDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .flatMap((dir) =>
          readdirSync(join(dataDir, dir.name))
            .filter((file) => file.endsWith('.json'))
            .map((file) => join(dataDir, dir.name, file))
        )
      const collectionsFile = join(dataDir, 'collections.json')
      for (const file of [...comics, collectionsFile]) this.addWatchFile(file)
      const all = comics.map((file) => readJson<Comic>(file))
      if (id === '\0virtual:comics-related') {
        return `export default ${JSON.stringify(relatedComics(all))}`
      }
      const index = buildComicIndex(all, readJson<ComicEdition[]>(collectionsFile))
      const data = id === '\0virtual:comics-stats' ? { total: index.length } : index
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// Datos de la sección de otros juegos de rol generados leyendo los JSON de data/rol:
// - virtual:rpg-index, licencias, sistemas y resumen de los libros, en un trozo aparte que solo
//   descargan las páginas de la sección.
// - virtual:rpg-stats, cuántos sistemas y libros hay en la sección (sin las ediciones anteriores
//   de D&D), para la portada del sitio.
function rpgIndex(): Plugin {
  const MODULES = ['virtual:rpg-index', 'virtual:rpg-stats']
  const dataDir = resolve(import.meta.dirname, 'data/rol')
  const jsonIn = (dir: string): string[] =>
    readdirSync(dir)
      .filter((file) => file.endsWith('.json'))
      .map((file) => join(dir, file))

  return {
    name: 'rpg-index',
    resolveId: (id) => (MODULES.includes(id) ? '\0' + id : undefined),
    load(id) {
      if (!MODULES.includes(id.slice(1))) return
      const booksDir = join(dataDir, 'books')
      const files = {
        licenses: jsonIn(join(dataDir, 'licenses')),
        systems: jsonIn(join(dataDir, 'systems')),
        books: readdirSync(booksDir, { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .flatMap((dir) => jsonIn(join(booksDir, dir.name))),
      }
      // Para que el servidor de desarrollo regenere los módulos al cambiar cualquier JSON
      for (const file of Object.values(files).flat()) this.addWatchFile(file)
      const read = <T>(paths: string[]): T[] =>
        paths.map((path) => JSON.parse(readFileSync(path, 'utf-8')) as T)
      const index = buildRpgIndex(
        read<License>(files.licenses),
        read<RpgSystem>(files.systems),
        read<RpgBook>(files.books)
      )
      const rol = rolSection(index.systems, index.books)
      const data =
        id === '\0virtual:rpg-stats'
          ? { systems: rol.systems.length, books: rol.books.length }
          : index
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// Libros de rol a la venta en castellano para las guías de compra (virtual:spanish-guides), en un
// trozo aparte que solo descargan esas guías: el índice de rol no lleva enlaces de compra
function spanishGuides(): Plugin {
  const MODULE = 'virtual:spanish-guides'
  const root = import.meta.dirname

  return {
    name: 'spanish-guides',
    resolveId: (id) => (id === MODULE ? '\0' + MODULE : undefined),
    load(id) {
      if (id !== '\0' + MODULE) return
      const systemFiles = globSync('data/rol/systems/*.json', { cwd: root })
      const bookFiles = globSync('data/rol/books/*/*.json', { cwd: root })
      const read = <T>(file: string): T => {
        const path = resolve(root, file)
        this.addWatchFile(path)
        return JSON.parse(readFileSync(path, 'utf-8')) as T
      }
      const data = buildSpanishGuides(
        systemFiles.map((f) => read<RpgSystem>(f)),
        bookFiles.map((f) => read<RpgBook>(f))
      )
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// Índice de la sección de reglas comparadas (virtual:rules-index), en un trozo aparte que solo
// descargan sus páginas y el buscador: temas, ejes, sistemas, resumen de los conceptos, el título y
// el enlace de cada libro citado y los avisos de licencia. Las respuestas de cada sistema y las
// fichas de los conceptos se cargan aparte (src/services/rulesLoader.ts)
function rulesIndex(): Plugin {
  const MODULE = 'virtual:rules-index'
  const root = import.meta.dirname
  const jsonIn = (dir: string): string[] =>
    readdirSync(resolve(root, dir))
      .filter((file) => file.endsWith('.json'))
      .map((file) => resolve(root, dir, file))

  return {
    name: 'rules-index',
    resolveId: (id) => (id === MODULE ? '\0' + MODULE : undefined),
    load(id) {
      if (id !== '\0' + MODULE) return
      const productFiles = globSync('data/{2014,2024}/products/**/*.json', { cwd: root }).map(
        (file) => resolve(root, file)
      )
      const bookFiles = globSync('data/rol/books/*/*.json', { cwd: root }).map((file) =>
        resolve(root, file)
      )
      const files = {
        topics: resolve(root, 'data/reglas/temas.json'),
        axes: resolve(root, 'data/reglas/ejes.json'),
        concepts: jsonIn('data/reglas/conceptos'),
        rules: jsonIn('data/reglas/sistemas'),
        systems: jsonIn('data/rol/systems'),
        licenses: jsonIn('data/rol/licenses'),
      }
      for (const file of [...Object.values(files).flat(), ...productFiles, ...bookFiles]) {
        this.addWatchFile(file)
      }
      const read = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf-8')) as T
      const index = buildRulesIndex({
        topics: read<{ topics: RulesTopic[] }>(files.topics).topics,
        axes: read<{ axes: RulesAxis[] }>(files.axes).axes,
        concepts: files.concepts.map((f) => read<RulesConcept>(f)),
        rules: files.rules.map((f) => read<RulesSystem>(f)),
        systems: files.systems.map((f) => read<RpgSystem>(f)),
        licenses: files.licenses.map((f) => read<License>(f)),
        products: productFiles.map((f) => ({
          edition: f.includes('/data/2014/') ? ('2014' as const) : ('2024' as const),
          product: read<Product>(f),
        })),
        books: bookFiles.map((f) => read<RpgBook>(f)),
      })
      return `export default ${JSON.stringify(index)}`
    },
  }
}

// Perfil de estilo y recomendaciones de cada sistema con respuestas (virtual:rules-profiles), para
// las fichas de /rol y /ediciones: un módulo pequeño que no arrastra el índice de reglas
function rulesProfiles(): Plugin {
  const MODULE = 'virtual:rules-profiles'
  const root = import.meta.dirname
  const jsonIn = (dir: string): string[] =>
    readdirSync(resolve(root, dir))
      .filter((file) => file.endsWith('.json'))
      .map((file) => resolve(root, dir, file))

  return {
    name: 'rules-profiles',
    resolveId: (id) => (id === MODULE ? '\0' + MODULE : undefined),
    load(id) {
      if (id !== '\0' + MODULE) return
      const axesFile = resolve(root, 'data/reglas/ejes.json')
      const topicsFile = resolve(root, 'data/reglas/temas.json')
      const rulesFiles = jsonIn('data/reglas/sistemas')
      const systemFiles = jsonIn('data/rol/systems')
      for (const file of [axesFile, topicsFile, ...rulesFiles, ...systemFiles])
        this.addWatchFile(file)
      const read = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf-8')) as T
      const profiles = buildRulesProfiles(
        rulesFiles.map((f) => read<RulesSystem>(f)),
        systemFiles.map((f) => read<RpgSystem>(f)),
        read<{ axes: RulesAxis[] }>(axesFile).axes,
        read<{ topics: RulesTopic[] }>(topicsFile).topics
      )
      return `export default ${JSON.stringify(profiles)}`
    },
  }
}

// Día del build en hora de Madrid: el «hoy» de las novedades y de las campañas de micromecenazgo,
// el mismo en el servidor y en el navegador (el sitio se despliega cada día)
function madridToday(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date())
}

// virtual:build-date, solo la fecha, para las páginas que la necesitan sin cargar las novedades
function buildDate(): Plugin {
  const MODULE = 'virtual:build-date'
  return {
    name: 'build-date',
    resolveId: (id) => (id === MODULE ? '\0' + id : undefined),
    load: (id) =>
      id === '\0' + MODULE ? `export default ${JSON.stringify(madridToday())}` : undefined,
  }
}

// Novedades para /novedades y la portada (virtual:releases), con la lógica de scripts/releases.mjs:
// lo salido en los últimos 90 días, lo que tiene fecha futura y lo anunciado sin fecha. «Hoy» es el
// día del build en hora de Madrid, el mismo en el servidor y en el navegador; el sitio se despliega
// cada día para que avance solo. Solo lleva los campos que pinta la página, no las fichas.
function releasesIndex(): Plugin {
  const MODULE = 'virtual:releases'
  const root = import.meta.dirname
  const files = (pattern: string) => globSync(pattern, { cwd: root }).sort()
  const read = (file: string) => JSON.parse(readFileSync(join(root, file), 'utf-8'))
  const pick = ({
    name,
    path,
    section,
    context,
    language,
    date,
    year,
    key,
    monthOnly,
  }: Record<string, string>) => ({
    name,
    path,
    section,
    key,
    ...(context ? { context } : {}),
    ...(language ? { language } : {}),
    ...(date ? { date } : {}),
    ...(year ? { year } : {}),
    ...(monthOnly ? { monthOnly } : {}),
  })

  return {
    name: 'releases-index',
    resolveId: (id) => (id === MODULE ? '\0' + id : undefined),
    load(id) {
      if (id !== '\0' + MODULE) return
      const groups = {
        products: ['2014', '2024'].flatMap((folder) =>
          files(`data/${folder}/products/**/*.json`).map((file) => ({ file, folder }))
        ),
        videogames: files('data/videogames/games/*/*.json'),
        merchandise: files('data/merchandising/items/*/*.json'),
        novels: files('data/novels/*/*.json'),
        comics: files('data/comics/*/*.json'),
        rpgBooks: files('data/rol/books/*/*.json'),
        rpgSystems: files('data/rol/systems/*.json'),
        screenWorks: files('data/screen/*/*.json'),
      }
      // Para que el servidor de desarrollo regenere el módulo al cambiar cualquier JSON
      for (const file of Object.values(groups).flat()) {
        this.addWatchFile(join(root, typeof file === 'string' ? file : file.file))
      }
      const data = {
        products: groups.products.map(({ file, folder }) => ({ product: read(file), folder })),
        videogames: groups.videogames.map(read),
        merchandise: groups.merchandise.map(read),
        novels: groups.novels.map(read),
        comics: groups.comics.map(read),
        rpgBooks: groups.rpgBooks.map(read),
        rpgSystems: groups.rpgSystems.map(read),
        screenWorks: groups.screenWorks.map(read),
      }
      const today = madridToday()
      const { recent, upcoming } = splitReleases(releaseEntries(data), today)
      return `export default ${JSON.stringify({
        today,
        upcoming: upcoming.map(pick),
        recent: recent.map(pick),
        announced: announcedEntries(data, today).map(pick),
        campaigns: campaignEntries(data, today).map(pick),
      })}`
    },
  }
}

// Resumen mensual de cambios del catálogo (virtual:monthly-summaries): por cada mes completo desde
// noviembre de 2026, qué cambió en data/ según el historial de git (scripts/monthly-summary.mjs y
// git-history.mjs). Necesita el historial completo: en un clon superficial avisa y no exporta
// meses, y en el build de producción falla para no publicar resúmenes vacíos.
function monthlySummaries(mode: string): Plugin {
  const MODULE = 'virtual:monthly-summaries'
  const root = import.meta.dirname
  let cached: string | undefined

  return {
    name: 'monthly-summaries',
    resolveId: (id) => (id === MODULE ? '\0' + id : undefined),
    load(id) {
      if (id !== '\0' + MODULE) return
      if (cached) return cached
      // SUMMARY_TODAY=AAAA-MM-DD permite probar en local cómo quedará un mes antes de que acabe
      const today =
        process.env.SUMMARY_TODAY ??
        new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date())
      let months: unknown[] = []
      if (isShallow(root)) {
        const message =
          'El clon de git es superficial: el resumen mensual necesita el historial completo (fetch-depth: 0)'
        if (mode === 'production') throw new Error(message)
        this.warn(message)
      } else {
        months = summaryMonths(today).map((month) => {
          // Los sistemas de rol y los medios, como estaban al acabar el mes
          const { changes, extra } = monthChanges(root, month, ['data/review-outlets.json'])
          const rpgSystems = changes
            .filter((change) => change.file.startsWith('data/rol/systems/') && change.after)
            .map((change) => change.after)
          const current = globSync('data/rol/systems/*.json', { cwd: root }).map((file) =>
            JSON.parse(readFileSync(join(root, file), 'utf-8'))
          )
          return {
            month,
            ...summarizeMonth(changes, {
              rpgSystems: [...rpgSystems, ...current],
              outlets: extra[0] ?? [],
            }),
          }
        })
      }
      cached = `export default ${JSON.stringify({ months })}`
      return cached
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_UMAMI_')

  return {
    plugins: [
      react(),
      tailwindcss(),
      umami(env.VITE_UMAMI_URL, env.VITE_UMAMI_WEBSITE_ID),
      novelsIndex(),
      comicsIndex(),
      rpgIndex(),
      rulesIndex(),
      spanishGuides(),
      rulesProfiles(),
      releasesIndex(),
      buildDate(),
      monthlySummaries(mode),
    ],
    resolve: {
      alias: {
        '@': resolve(import.meta.dirname, './src'),
      },
    },
    build: {
      outDir: 'dist',
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor',
                test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/,
              },
              {
                name: 'ui',
                test: /node_modules[\\/](@heroicons[\\/]react|zustand)[\\/]/,
              },
            ],
          },
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      // El test de contraste lee los colores de globals.css (?raw); sin esto llega vacío
      css: { include: [/globals\.css/] },
      // Los worktrees de .claude/ son copias del repositorio con sus propias dependencias
      exclude: ['**/node_modules/**', '**/dist/**', '.claude/**'],
      // La caché de módulos no detecta los JSON nuevos que recoge import.meta.glob en data/
      fsModuleCache: false,
      // Los tests no deben depender de los IDs de afiliado que haya en el .env local
      env: {
        VITE_AFFILIATE_AMAZON_TAG: '',
        VITE_AFFILIATE_ADTRACTION_CHANNEL: '',
        VITE_AFFILIATE_GENERACION_X_PROGRAM: '',
        VITE_AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM: '',
        VITE_AFFILIATE_GOG_PROGRAM: '',
        VITE_AFFILIATE_INSTANT_GAMING_REFERRAL: '',
        VITE_AFFILIATE_AWIN_PUBLISHER: '',
        VITE_AFFILIATE_FANATICAL_PROGRAM: '',
        VITE_AFFILIATE_CASA_DEL_LIBRO_PROGRAM: '',
        VITE_AFFILIATE_NEXTORY_PROGRAM: '',
        VITE_AFFILIATE_NOSOLOROL_PROGRAM: '',
      },
    },
  }
})
