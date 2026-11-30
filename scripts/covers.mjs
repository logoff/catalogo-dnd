// Cobertura de portadas: qué fichas deberían tener portada (o cartel, o imagen) y cuáles no la
// tienen. Lógica pura con tests (covers.test.mjs); la usa covers-coverage.mjs. Las revisadas que no
// tienen portada disponible van con su motivo en data/cover-exceptions.json
// ({ "<sección>": { "<id>": "motivo" } }).
import { globSync, readFileSync } from 'fs'
import { join } from 'path'

// Clave de una edición sin ISBN, la misma que usa download-novel-covers.mjs
export function editionKey(edition) {
  if (edition.isbn13) return String(edition.isbn13)
  return [
    edition.language,
    edition.date?.slice(0, 4) ?? 'sin-fecha',
    edition.format ?? 'sin-formato',
  ].join('-')
}

const hasImages = (images) => Array.isArray(images) && images.length > 0

// Devuelve [{ section, id, has }] con cada elemento que debería tener portada
export function coverChecks({
  products = [],
  novels = [],
  series = [],
  anthologies = [],
  comics = [],
  comicCollections = [],
  rpgBooks = [],
  screen = [],
  videogames = [],
  merchandise = [],
}) {
  const entries = []
  const add = (section, id, has) => entries.push({ section, id, has: Boolean(has) })

  for (const { folder, product } of products)
    for (const pub of product.publications)
      add(
        'productos',
        `${folder}/${product.code} ${pub.language} ${pub.isbn13 ?? pub.title}`,
        hasImages(pub.images)
      )

  for (const novel of novels)
    for (const edition of novel.editions)
      add('novelas', `${novel.slug} ${editionKey(edition)}`, edition.cover)
  for (const s of series)
    for (const collection of s.collections ?? [])
      add('recopilatorios', `${s.id} ${editionKey(collection)}`, collection.cover)
  for (const anthology of anthologies)
    for (const edition of anthology.editions)
      add('antologías', `${anthology.id} ${editionKey(edition)}`, edition.cover)

  for (const comic of comics) {
    for (const issue of comic.issues ?? [])
      add('cómics', `${comic.slug} #${issue.number}`, issue.cover)
    let tomo = 0
    for (const edition of comic.editions ?? []) {
      if (edition.format === 'issue') {
        for (const issue of edition.issues ?? [])
          add('cómics', `${comic.slug} ${edition.language}-${issue.number}`, issue.cover)
      } else {
        tomo += 1
        add('cómics', `${comic.slug} ${edition.isbn13 ?? `tomo-${tomo}`}`, edition.cover)
      }
    }
  }
  for (const collection of comicCollections) add('cómics', collection.id, collection.cover)

  for (const book of rpgBooks)
    for (const edition of book.editions)
      add('rol', `${book.slug} ${edition.language} ${edition.publisher}`, edition.cover)

  for (const work of screen) add('cine y series', work.slug, hasImages(work.posters))
  for (const game of videogames) add('videojuegos', game.slug, hasImages(game.images))
  for (const item of merchandise) add('merchandising', item.slug, hasImages(item.images))

  return entries
}

// Por sección: total, con portada, excepciones, sin portada ni excepción y excepciones que sobran
export function coverReport(entries, exceptions = {}) {
  const sections = [...new Set(entries.map((e) => e.section))]
  return sections.map((section) => {
    const own = entries.filter((e) => e.section === section)
    const known = exceptions[section] ?? {}
    const missing = own.filter((e) => !e.has && !(e.id in known)).map((e) => e.id)
    // Una excepción sobra si su ficha ya tiene portada o ya no existe
    const stale = Object.keys(known).filter((id) => !own.some((e) => e.id === id && !e.has))
    return {
      section,
      total: own.length,
      covered: own.filter((e) => e.has).length,
      excepted: Object.keys(known).length,
      missing: [...new Set(missing)],
      stale,
    }
  })
}

// Lee todos los datos del catálogo que tienen portada
export function loadCoverData(root) {
  const read = (file) => JSON.parse(readFileSync(join(root, file), 'utf-8'))
  const all = (pattern) =>
    globSync(pattern, { cwd: root })
      .sort()
      .map((file) => [file, read(file)])
  return {
    products: all('data/{2014,2024}/products/**/*.json').map(([file, product]) => ({
      folder: file.split('/')[1],
      product,
    })),
    novels: all('data/novels/*/*.json').map(([, n]) => n),
    series: read('data/novels/series.json'),
    anthologies: read('data/novels/anthologies.json'),
    comics: all('data/comics/*/*.json').map(([, c]) => c),
    comicCollections: read('data/comics/collections.json'),
    rpgBooks: all('data/rol/books/*/*.json').map(([, b]) => b),
    screen: all('data/screen/*/*.json').map(([, w]) => w),
    videogames: all('data/videogames/games/*/*.json').map(([, g]) => g),
    merchandise: all('data/merchandising/items/*/*.json').map(([, m]) => m),
  }
}
