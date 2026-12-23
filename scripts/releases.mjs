// Novedades: qué ediciones de cualquier sección del catálogo han salido o van a salir, en inglés o
// en castellano. Lógica pura, sin leer archivos: la usan el feed Atom (feed.mjs) y el módulo
// virtual:releases de la página /novedades (vite.config.ts), y la prueban los tests.

const LANGUAGES = { english: 'en inglés', castellano: 'en castellano', catalan: 'en catalán' }

// Días que una edición se queda en «Recién salido»
export const RECENT_DAYS = 90

// Fecha de un dato: solo las que tienen al menos mes; las que solo dan el año no se pueden ordenar
// con las demás. Las de mes se cuentan desde el día 1.
export function fullDate(date) {
  if (!date || !/^\d{4}-\d{2}/.test(date)) return null
  return date.length === 7 ? `${date}-01` : date
}

const yearOnly = (date) => (typeof date === 'string' && /^\d{4}$/.test(date) ? date : null)

// Ediciones de D&D sin catálogo oficial en el sitio: su sección es /ediciones y no /rol (el mismo
// criterio que isDndEdition en src/utils/rpg.ts)
export const isDndEdition = (system) => Boolean(system.official && !system.official_catalog)

const SCREEN_KINDS = {
  film: 'Película',
  series: 'Serie',
  documentary: 'Documental',
  episode: 'Episodio',
}
const SCREEN_MEDIA = {
  cinema: 'en cines',
  tv: 'en televisión',
  streaming: 'en streaming',
  home_video: 'en vídeo',
}
const SCREEN_COUNTRIES = { us: 'en EE. UU.', es: 'en España' }

const productPath = (product, folder) => `/producto/${folder}/${(product.code ?? '').toLowerCase()}`

// Recorre todas las ediciones del catálogo. Cada una lleva su fecha tal cual (`raw`), el nombre que
// se muestra en la página, la frase y el resumen del feed, la ruta de su ficha, una clave estable,
// la sección y el idioma (los videojuegos y algunos artículos no tienen idioma). `announceable`
// marca las secciones en las que una edición sin fecha es un anuncio y no un dato que falta.
function editions({
  products,
  videogames,
  merchandise,
  novels,
  comics = [],
  rpgBooks,
  rpgSystems = [],
  screenWorks = [],
}) {
  const dndEditions = new Set(rpgSystems.filter(isDndEdition).map((system) => system.slug))
  const systemNames = new Map(rpgSystems.map((system) => [system.slug, system.name]))
  const all = []

  for (const { product, folder } of products) {
    // Anuncio oficial de la edición en castellano, aún sin título: sale con el título original. No
    // es una publicación, así que nunca cuenta como salida (ni en «Recién salido» ni en el feed)
    const announcement = product.spanish_announcement
    if (announcement) {
      const english = product.publications.find((pub) => pub.language === 'english')
      const name = `${english?.title ?? product.code} (edición en castellano)`
      all.push({
        raw: announcement.date,
        announceable: true,
        announcement: true,
        name,
        title: `${name} sale en castellano`,
        summary: 'Edición en castellano anunciada por Wizards of the Coast, aún sin título.',
        path: productPath(product, folder),
        key: 'castellano-anuncio',
        section: 'libros',
        language: 'castellano',
      })
    }
    for (const pub of product.publications) {
      all.push({
        raw: pub.date,
        announceable: true,
        name: pub.title,
        title: `${pub.title} sale ${LANGUAGES[pub.language] ?? ''}`.trim(),
        summary: `Libro oficial de D&D${pub.publisher ? ` (${pub.publisher})` : ''}.`,
        path: productPath(product, folder),
        key: `${pub.language}-${pub.isbn13 ?? pub.title}`,
        section: 'libros',
        language: pub.language,
      })
    }
  }
  for (const game of videogames) {
    for (const release of game.releases) {
      const name = `${game.title_es ?? game.title}${release.edition ? ` (${release.edition})` : ''}`
      all.push({
        raw: release.date,
        announceable: game.status === 'announced',
        name,
        title: `${name} sale`,
        summary: 'Videojuego oficial de D&D.',
        path: `/videojuego/${game.slug}`,
        key: `${release.platform}-${release.edition ?? ''}`,
        section: 'videojuegos',
      })
    }
  }
  for (const item of merchandise) {
    // Si ninguna edición tiene fecha propia, cuenta la del artículo, una sola vez
    const dated = item.editions.some((edition) => edition.date)
    for (const edition of dated ? item.editions : item.editions.slice(0, 1)) {
      const name = edition.title ?? item.title_es ?? item.title
      all.push({
        raw: dated ? edition.date : item.date,
        name,
        title: `${name} sale${edition.language ? ` ${LANGUAGES[edition.language]}` : ''}`,
        summary: `Merchandising oficial de D&D (${edition.publisher ?? item.manufacturer}).`,
        path: `/merchandising/${item.slug}`,
        key: `${edition.language ?? 'sin-idioma'}`,
        section: 'merchandising',
        language: edition.language,
      })
    }
  }
  for (const novel of novels) {
    for (const edition of novel.editions) {
      const name = edition.title ?? novel.title
      all.push({
        raw: edition.date,
        name,
        title: `${name} sale ${LANGUAGES[edition.language]}`,
        summary: `Novela de D&D (${edition.publisher}).`,
        path: `/novela/${novel.slug}`,
        key: `${edition.language}-${edition.isbn13 ?? edition.publisher}-${edition.format ?? ''}`,
        section: 'novelas',
        language: edition.language,
      })
    }
  }
  for (const comic of comics) {
    // Cada número de la serie (en inglés) y cada edición: los tomos con su fecha y, en las grapas
    // en castellano, cada número
    for (const issue of comic.issues) {
      const name = `${comic.title} #${issue.number}`
      all.push({
        raw: issue.date,
        announceable: Boolean(comic.announced),
        name,
        title: `${name} sale ${LANGUAGES[comic.language ?? 'english']}`,
        summary: `Cómic de D&D (${comic.publisher}).`,
        path: `/comic/${comic.slug}`,
        key: `${comic.language ?? 'english'}-${issue.number}`,
        section: 'comics',
        language: comic.language ?? 'english',
      })
    }
    for (const edition of comic.editions ?? []) {
      const base = edition.title ?? comic.title
      const items =
        edition.format === 'issue'
          ? (edition.issues ?? []).map((issue) => ({
              raw: issue.date,
              name: `${base} #${issue.number}`,
              key: `${edition.language}-${edition.publisher}-${issue.number}`,
            }))
          : [
              {
                raw: edition.date,
                name: base,
                key: `${edition.language}-${edition.isbn13 ?? edition.publisher}-${edition.format}`,
              },
            ]
      for (const item of items) {
        all.push({
          ...item,
          title: `${item.name} sale ${LANGUAGES[edition.language]}`,
          summary: `Cómic de D&D (${edition.publisher}).`,
          path: `/comic/${comic.slug}`,
          section: 'comics',
          language: edition.language,
        })
      }
    }
  }
  for (const work of screenWorks) {
    // Cada estreno (cines, televisión, streaming o vídeo) en cada país
    for (const release of work.releases ?? []) {
      const name = work.title_es ?? work.title
      const where = [SCREEN_MEDIA[release.medium], SCREEN_COUNTRIES[release.country]]
      all.push({
        raw: release.date,
        name,
        title: `${name} se estrena ${where.filter(Boolean).join(' ')}`,
        summary: `${SCREEN_KINDS[work.kind]} ${work.official ? 'oficial' : 'no oficial'} de D&D.`,
        path: `/cine-y-series/${work.slug}`,
        key: `${release.country}-${release.medium}`,
        section: 'cine',
        ...(release.country === 'es' ? { language: 'castellano' } : {}),
      })
    }
  }
  for (const book of rpgBooks) {
    const dnd = dndEditions.has(book.system)
    for (const edition of book.editions) {
      const name = edition.title ?? book.title
      all.push({
        raw: edition.date,
        name,
        title: `${name} sale ${LANGUAGES[edition.language]}`,
        summary: `${dnd ? 'Ediciones anteriores de D&D' : 'Otros juegos de rol'} (${edition.publisher}).`,
        path: `/${dnd ? 'ediciones' : 'rol'}/${book.system}/${book.slug}`,
        key: `${edition.language}-${edition.isbn13 ?? edition.publisher}`,
        section: dnd ? 'ediciones' : 'rol',
        // El juego al que pertenece, porque los títulos de los libros no siempre lo dicen
        ...(systemNames.get(book.system) ? { context: systemNames.get(book.system) } : {}),
        language: edition.language,
      })
    }
  }
  return all
}

// Sin los campos internos del recorrido; `language` solo si lo hay
function entry(edition, extra) {
  const rest = { ...edition }
  delete rest.raw
  delete rest.announceable
  delete rest.language
  return { ...rest, ...(edition.language ? { language: edition.language } : {}), ...extra }
}

// Todas las ediciones con fecha de mes o de día, pasadas y futuras. Una sola entrada por ficha,
// fecha y título (los formatos de una misma edición salen el mismo día). De la más reciente a la
// más antigua; a igual fecha, por título para que el orden sea estable
export function releaseEntries(data) {
  const dated = editions(data).flatMap((edition) => {
    const date = fullDate(edition.raw)
    // Las de mes sin día se marcan, para no mostrar un día que el dato no da
    return date
      ? [entry(edition, { date, ...(edition.raw.length === 7 ? { monthOnly: true } : {}) })]
      : []
  })
  const unique = [...new Map(dated.map((e) => [`${e.path}|${e.date}|${e.title}`, e])).values()]
  return unique.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}

// Anunciados sin fecha concreta: los libros oficiales y los videojuegos anunciados sin fecha, y
// cualquier edición con solo un año posterior al actual (que se muestra como su fecha). Una sola
// entrada por ficha, nombre e idioma; por año (los que no tienen, al final) y por nombre
export function announcedEntries(data, today) {
  const year = today.slice(0, 4)
  const announced = editions(data).flatMap((edition) => {
    const onlyYear = yearOnly(edition.raw)
    // Con solo un año: los posteriores al actual y, si la sección anuncia (libros oficiales,
    // videojuegos anunciados), también el del año en curso, que aún no se puede dar por salido
    if (onlyYear && (onlyYear > year || (onlyYear === year && edition.announceable))) {
      return [entry(edition, { year: onlyYear })]
    }
    if (!edition.raw && edition.announceable) return [entry(edition)]
    return []
  })
  const unique = [
    ...new Map(announced.map((e) => [`${e.path}|${e.name}|${e.language ?? ''}`, e])).values(),
  ]
  return unique.sort(
    (a, b) => (a.year ?? '9999').localeCompare(b.year ?? '9999') || a.name.localeCompare(b.name)
  )
}

const PLATFORMS = {
  verkami: 'Verkami',
  kickstarter: 'Kickstarter',
  gamefound: 'Gamefound',
  backerkit: 'BackerKit',
  lanzanos: 'Lánzanos',
  ulule: 'Ulule',
  editorial: 'mecenazgo de la editorial',
}

// Ediciones de libros de rol en campaña de micromecenazgo abierta (cierra hoy o después), con la
// fecha de cierre como `date` y la plataforma en el contexto; de la que cierra antes a la que
// cierra después
export function campaignEntries({ rpgBooks = [], rpgSystems = [] }, today) {
  const dndEditions = new Set(rpgSystems.filter(isDndEdition).map((system) => system.slug))
  const systemNames = new Map(rpgSystems.map((system) => [system.slug, system.name]))
  const open = rpgBooks.flatMap((book) => {
    const dnd = dndEditions.has(book.system)
    return book.editions
      .filter((edition) => edition.crowdfunding && edition.crowdfunding.end >= today)
      .map((edition) => ({
        name: edition.title ?? book.title,
        path: `/${dnd ? 'ediciones' : 'rol'}/${book.system}/${book.slug}`,
        section: dnd ? 'ediciones' : 'rol',
        context: [systemNames.get(book.system), PLATFORMS[edition.crowdfunding.platform]]
          .filter(Boolean)
          .join(' · '),
        key: `campaña-${edition.language}-${edition.crowdfunding.url}`,
        language: edition.language,
        date: edition.crowdfunding.end,
      }))
  })
  return open.sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name))
}

// Fecha ISO de hace `days` días
function daysBefore(today, days) {
  const date = new Date(`${today}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() - days)
  return date.toISOString().slice(0, 10)
}

// Lo de la página: lo salido en los últimos RECENT_DAYS días (hoy incluido), de lo más reciente a
// lo más antiguo, y lo que tiene fecha posterior a hoy, de lo más próximo a lo más lejano
export function splitReleases(entries, today) {
  const since = daysBefore(today, RECENT_DAYS)
  return {
    recent: entries.filter((e) => !e.announcement && e.date <= today && e.date >= since),
    upcoming: entries.filter((e) => e.date > today).reverse(),
  }
}

// Qué es un archivo de data/ según su ruta: el tipo de ficha y, en los libros oficiales, la carpeta
// de la edición. Los demás archivos (esquemas, inventarios, series…) no son fichas
export function fichaKind(file) {
  const parts = file.split('/')
  if (parts[0] !== 'data' || !file.endsWith('.json')) return null
  if ((parts[1] === '2014' || parts[1] === '2024') && parts[2] === 'products') {
    return { kind: 'product', folder: parts[1] }
  }
  if (parts[1] === 'videogames' && parts[2] === 'games' && parts.length === 5) {
    return { kind: 'videogame' }
  }
  if (parts[1] === 'merchandising' && parts[2] === 'items' && parts.length === 5) {
    return { kind: 'merchandise' }
  }
  if (parts[1] === 'novels' && parts.length === 4) return { kind: 'novel' }
  if (parts[1] === 'comics' && parts.length === 4) return { kind: 'comic' }
  if (parts[1] === 'screen' && parts.length === 4) return { kind: 'screenWork' }
  if (parts[1] === 'rol' && parts[2] === 'books' && parts.length === 5) return { kind: 'rpgBook' }
  if (parts[1] === 'rol' && parts[2] === 'systems' && parts.length === 4)
    return { kind: 'rpgSystem' }
  return null
}

// La ficha de un archivo: sección, ruta, nombre y su fecha más reciente (completa o solo el año),
// con las mismas reglas que las novedades. null si el archivo no es una ficha
export function describeFicha(file, json, rpgSystems = []) {
  const type = fichaKind(file)
  if (!type) return null
  if (type.kind === 'rpgSystem') {
    const edition = isDndEdition(json)
    // Los sistemas de D&D con catálogo oficial no tienen sección propia en el sitio
    if (json.official && json.official_catalog) return null
    return {
      section: edition ? 'ediciones' : 'rol',
      path: `/${edition ? 'ediciones' : 'rol'}/${json.slug}`,
      name: json.name,
      date: json.date ?? null,
    }
  }
  const empty = {
    products: [],
    videogames: [],
    merchandise: [],
    novels: [],
    comics: [],
    rpgBooks: [],
    rpgSystems,
    screenWorks: [],
  }
  const data = {
    product: () => ({ ...empty, products: [{ product: json, folder: type.folder }] }),
    videogame: () => ({ ...empty, videogames: [json] }),
    merchandise: () => ({ ...empty, merchandise: [json] }),
    novel: () => ({ ...empty, novels: [json] }),
    comic: () => ({ ...empty, comics: [json] }),
    rpgBook: () => ({ ...empty, rpgBooks: [json] }),
    screenWork: () => ({ ...empty, screenWorks: [json] }),
  }[type.kind]()
  const all = editions(data)
  if (all.length === 0) return null
  const name = {
    product: () => json.publications[0]?.title ?? json.code,
    videogame: () => json.title_es ?? json.title,
    merchandise: () => json.title_es ?? json.title,
    novel: () => json.title,
    comic: () => json.title,
    rpgBook: () => json.title,
    screenWork: () => json.title_es ?? json.title,
  }[type.kind]()
  // La fecha más reciente, tal como viene en los datos (día, mes o solo año); para ordenar, las de
  // mes cuentan desde el día 1
  const dated = all
    .map((e) => ({ raw: e.raw, sort: fullDate(e.raw) ?? yearOnly(e.raw) }))
    .filter((d) => d.sort)
    .sort((a, b) => b.sort.localeCompare(a.sort))
  const date = dated[0]?.raw ?? null
  const { section, path, context } = all[0]
  return { section, path, name, date, ...(context ? { context } : {}) }
}
