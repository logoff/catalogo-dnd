import { writeFileSync, readFileSync, readdirSync, statSync } from 'fs'
import { join, basename } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { summaryMonths } from './monthly-summary.mjs'
import { isShallow } from './git-history.mjs'
import { rulesSitemapPaths } from './rules-sitemap.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const SITE_URL = 'https://catalogodnd.es'
const DATA_DIR = join(__dirname, '..', 'data')
const OUTPUT_DIR = join(__dirname, '..', 'dist')

function getProductFiles(dir) {
  const files = []

  function walk(currentDir) {
    const items = readdirSync(currentDir)
    for (const item of items) {
      const fullPath = join(currentDir, item)
      const stat = statSync(fullPath)
      if (stat.isDirectory()) {
        walk(fullPath)
      } else if (item.endsWith('.json')) {
        files.push(fullPath)
      }
    }
  }

  walk(dir)
  return files
}

function extractEditionFromPath(path) {
  return path.includes('/2024/') ? '2024' : '2014'
}

function extractCodeFromFile(filePath) {
  const content = JSON.parse(readFileSync(filePath, 'utf-8'))
  return content.code?.toLowerCase() || basename(filePath, '.json')
}

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0]

  const urls = [
    // Static pages
    { loc: '/', priority: 1.0, changefreq: 'weekly', lastmod: today },
    { loc: '/catalogo', priority: 0.9, changefreq: 'weekly', lastmod: today },
    { loc: '/2014', priority: 0.8, changefreq: 'weekly', lastmod: today },
    { loc: '/2024', priority: 0.8, changefreq: 'weekly', lastmod: today },
    { loc: '/novedades', priority: 0.8, changefreq: 'daily', lastmod: today },
    // Un resumen por mes completo (los mismos que publica virtual:monthly-summaries); sin historial
    // de git no hay resúmenes
    ...(isShallow(join(__dirname, '..'))
      ? []
      : summaryMonths(
          process.env.SUMMARY_TODAY ??
            new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date())
        ).map((month) => ({
          loc: `/novedades/${month}`,
          priority: 0.6,
          changefreq: 'yearly',
          lastmod: today,
        }))),
    { loc: '/guias', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/guias/por-donde-empezar', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/guias/regalos', priority: 0.9, changefreq: 'weekly', lastmod: today },
    { loc: '/guias/rol-en-castellano', priority: 0.9, changefreq: 'weekly', lastmod: today },
    {
      loc: '/guias/aventuras-5e-en-castellano',
      priority: 0.9,
      changefreq: 'weekly',
      lastmod: today,
    },
    {
      loc: '/guias/cajas-de-inicio-en-castellano',
      priority: 0.9,
      changefreq: 'weekly',
      lastmod: today,
    },
    { loc: '/guias/2014-vs-2024', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/guias/cronologia-castellano', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/guias/cronologia-ingles', priority: 0.8, changefreq: 'monthly', lastmod: today },
    {
      loc: '/guias/cuando-sale-en-castellano',
      priority: 0.9,
      changefreq: 'weekly',
      lastmod: today,
    },
    { loc: '/guias/edge-o-wizards', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/guias/orden-de-lectura-drizzt', priority: 0.8, changefreq: 'monthly', lastmod: today },
    {
      loc: '/guias/orden-de-lectura-dragonlance',
      priority: 0.8,
      changefreq: 'monthly',
      lastmod: today,
    },
    { loc: '/guias/novelas-en-castellano', priority: 0.8, changefreq: 'monthly', lastmod: today },
    { loc: '/aviso-legal', priority: 0.3, changefreq: 'yearly', lastmod: today },
  ]

  // Product pages (solo los libros: data/videogames tiene sus propias páginas)
  const productFiles = ['2014', '2024'].flatMap((edition) =>
    getProductFiles(join(DATA_DIR, edition))
  )
  for (const file of productFiles) {
    const edition = extractEditionFromPath(file)
    const code = extractCodeFromFile(file)
    urls.push({
      loc: `/producto/${edition}/${code}`,
      priority: 0.7,
      changefreq: 'monthly',
      lastmod: today,
    })
  }

  // Videogame pages
  urls.push({ loc: '/videojuegos', priority: 0.9, changefreq: 'weekly', lastmod: today })
  for (const file of getProductFiles(join(DATA_DIR, 'videogames', 'games'))) {
    const { slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push({ loc: `/videojuego/${slug}`, priority: 0.7, changefreq: 'monthly', lastmod: today })
  }

  // Merchandising pages
  urls.push({ loc: '/merchandising', priority: 0.8, changefreq: 'weekly', lastmod: today })
  for (const file of getProductFiles(join(DATA_DIR, 'merchandising', 'items'))) {
    const { slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push({
      loc: `/merchandising/${slug}`,
      priority: 0.6,
      changefreq: 'monthly',
      lastmod: today,
    })
  }

  // Novel pages (data/novels/<mundo>/<slug>.json; series.json está en la raíz y no es una novela)
  urls.push({ loc: '/novelas', priority: 0.8, changefreq: 'weekly', lastmod: today })
  const novelsDir = join(DATA_DIR, 'novels')
  for (const file of getProductFiles(novelsDir).filter((f) => dirname(f) !== novelsDir)) {
    const { slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push({ loc: `/novela/${slug}`, priority: 0.6, changefreq: 'monthly', lastmod: today })
  }

  // Cine y series (data/screen/<tipo>/<slug>.json; inventory.md está en la raíz)
  urls.push({ loc: '/cine-y-series', priority: 0.8, changefreq: 'weekly', lastmod: today })
  const screenDir = join(DATA_DIR, 'screen')
  for (const file of getProductFiles(screenDir).filter((f) => dirname(f) !== screenDir)) {
    const { slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push({
      loc: `/cine-y-series/${slug}`,
      priority: 0.6,
      changefreq: 'monthly',
      lastmod: today,
    })
  }

  // Comic pages (data/comics/<editorial>/<slug>.json; collections.json está en la raíz)
  urls.push({ loc: '/comics', priority: 0.8, changefreq: 'weekly', lastmod: today })
  const comicsDir = join(DATA_DIR, 'comics')
  for (const file of getProductFiles(comicsDir).filter((f) => dirname(f) !== comicsDir)) {
    const { slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push({ loc: `/comic/${slug}`, priority: 0.6, changefreq: 'monthly', lastmod: today })
  }

  // Guías por ambientación: una por cada mundo que tenga algún libro, novela o videojuego
  const worlds = new Set()
  for (const edition of ['2014', '2024']) {
    for (const file of getProductFiles(join(DATA_DIR, edition, 'products'))) {
      for (const w of JSON.parse(readFileSync(file, 'utf-8')).settings ?? []) worlds.add(w)
    }
  }
  for (const file of getProductFiles(join(DATA_DIR, 'rol', 'books'))) {
    for (const w of JSON.parse(readFileSync(file, 'utf-8')).settings ?? []) worlds.add(w)
  }
  for (const file of getProductFiles(join(DATA_DIR, 'novels'))) {
    const world = file.split('/').at(-2)
    if (world !== 'generic' && world !== 'novels') worlds.add(world)
  }
  for (const file of getProductFiles(join(DATA_DIR, 'videogames', 'games'))) {
    const { setting } = JSON.parse(readFileSync(file, 'utf-8'))
    if (setting) worlds.add(setting)
  }
  for (const world of [...worlds].sort()) {
    urls.push({
      loc: `/guias/ambientacion/${world.replace(/_/g, '-')}`,
      priority: 0.7,
      changefreq: 'monthly',
      lastmod: today,
    })
  }

  // Otros juegos de rol y ediciones anteriores de D&D: las secciones, las licencias, los sistemas
  // y los libros
  // (data/rol/books/<sistema>/<slug>.json)
  const rolDir = join(DATA_DIR, 'rol')
  const rolUrl = (loc, priority) => ({ loc, priority, changefreq: 'monthly', lastmod: today })
  urls.push({ loc: '/rol', priority: 0.8, changefreq: 'weekly', lastmod: today })
  urls.push(rolUrl('/rol/arbol', 0.7))
  urls.push(rolUrl('/licencias', 0.7))
  for (const file of getProductFiles(join(rolDir, 'licenses'))) {
    urls.push(rolUrl(`/licencia/${JSON.parse(readFileSync(file, 'utf-8')).slug}`, 0.6))
  }
  // Las ediciones anteriores de D&D (oficiales y sin catálogo propio en el sitio) y sus libros van
  // en /ediciones (el mismo criterio que isDndEdition en src/utils/rpg.ts)
  urls.push(rolUrl('/ediciones', 0.8))
  const sectionOf = new Map()
  for (const file of getProductFiles(join(rolDir, 'systems'))) {
    const system = JSON.parse(readFileSync(file, 'utf-8'))
    const section = system.official && !system.official_catalog ? 'ediciones' : 'rol'
    sectionOf.set(system.slug, section)
    urls.push(rolUrl(`/${section}/${system.slug}`, 0.7))
  }
  for (const file of getProductFiles(join(rolDir, 'books'))) {
    const { system, slug } = JSON.parse(readFileSync(file, 'utf-8'))
    urls.push(rolUrl(`/${sectionOf.get(system) ?? 'rol'}/${system}/${slug}`, 0.6))
  }

  // Reglas comparadas: portada, avisos, temas, conceptos y hojas de sistema (sin el comparador)
  const reglasDir = join(DATA_DIR, 'reglas')
  const fileIds = (dir) =>
    readdirSync(join(reglasDir, dir))
      .filter((file) => file.endsWith('.json'))
      .map((file) => basename(file, '.json'))
  const rulesTopics = JSON.parse(readFileSync(join(reglasDir, 'temas.json'), 'utf-8')).topics
  for (const loc of rulesSitemapPaths({
    topics: rulesTopics.map((t) => t.id),
    concepts: fileIds('conceptos'),
    systemsWithRules: fileIds('sistemas'),
  })) {
    urls.push({
      loc,
      priority: loc === '/reglas' ? 0.8 : 0.6,
      changefreq: 'monthly',
      lastmod: today,
    })
  }

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${SITE_URL}${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}
    ${url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : ''}
    ${url.priority !== undefined ? `<priority>${url.priority}</priority>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`

  writeFileSync(join(OUTPUT_DIR, 'sitemap.xml'), xml)
  console.log(`✓ Sitemap generated with ${urls.length} URLs`)
}

function generateRobots() {
  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
  writeFileSync(join(OUTPUT_DIR, 'robots.txt'), robots)
  console.log('✓ robots.txt generated')
}

generateSitemap()
generateRobots()
